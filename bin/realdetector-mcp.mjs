#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP MCP bridge for Realdetector (https://mcp.realdetector.ai).
 * Lets both Streamable HTTP and legacy stdio MCP clients invoke all 9 Realdetector verification tools.
 *
 * Env vars:
 *   REALDETECTOR_API_KEY   Optional Bearer key (rl_live_...). Omit to use free discovery & sandbox tools.
 *   REALDETECTOR_MCP_URL   Override remote endpoint (default: https://mcp.realdetector.ai)
 */

import readline from 'node:readline';

const MCP_URL = (process.env.REALDETECTOR_MCP_URL || 'https://mcp.realdetector.ai').trim();
const API_KEY = (process.env.REALDETECTOR_API_KEY || '').trim();
let sessionId = '';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

let queue = Promise.resolve();

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n',
    );
    return;
  }

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;

  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers,
      body: trimmed,
    });
    const nextSid = res.headers.get('mcp-session-id');
    if (nextSid) sessionId = nextSid;
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) process.stdout.write(text.trim() + '\n');
  } catch (err) {
    if (parsed.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: err instanceof Error ? err.message : 'Upstream MCP error' },
        }) + '\n',
      );
    }
  }
}

rl.on('line', (line) => {
  queue = queue.then(() => handleLine(line));
});
