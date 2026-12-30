/**
 * Zero-dependency Node 20+ example:
 * 1. Calls Realdetector's free zero-auth MCP sandbox tool (`try_sandbox_demo`)
 * 2. Fetches Realdetector's public Ed25519 JWKS (`/.well-known/jwks.json`)
 * 3. Verifies the Ed25519 JWS receipt signature offline in ~1ms using Web Crypto!
 */

const MCP_URL = 'https://mcp.realdetector.ai';
const JWKS_URL = 'https://api.realdetector.ai/.well-known/jwks.json';

function b64urlToBytes(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  return Uint8Array.from(Buffer.from((str + pad).replace(/-/g, '+').replace(/_/g, '/'), 'base64'));
}

const rpcRes = await fetch(MCP_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/call',
    params: { name: 'try_sandbox_demo', arguments: { scenario: 'commerce_receipt' } },
  }),
}).then((r) => r.json());

const result = rpcRes.result.structuredContent;
console.log('Decision:', result.decision, '| Risk:', result.riskScore, '| Receipt:', result.attestation.verifyUrl);

// Offline Ed25519 signature verification via public JWKS
const { keys } = await fetch(JWKS_URL).then((r) => r.json());
const [headerB64, payloadB64, sigB64] = result.attestation.jws.split('.');
const header = JSON.parse(Buffer.from(b64urlToBytes(headerB64)).toString('utf8'));
const jwk = keys.find((k) => k.kid === header.kid);
if (!jwk) throw new Error(`Unknown kid: ${header.kid}`);

const pubKey = await crypto.subtle.importKey('jwk', jwk, { name: 'Ed25519' }, false, ['verify']);
const valid = await crypto.subtle.verify(
  { name: 'Ed25519' },
  pubKey,
  b64urlToBytes(sigB64),
  new TextEncoder().encode(`${headerB64}.${payloadB64}`),
);
console.log('Offline Ed25519 Signature Valid:', valid);
