"""
Realdetector Python example:
Calls the hosted Streamable HTTP MCP endpoint (`try_sandbox_demo` or `verify_refund_claim`)
and prints the deterministic verdict and Ed25519 receipt URL.
"""

import json
import os
import urllib.request

MCP_URL = "https://mcp.realdetector.ai"
API_KEY = os.environ.get("REALDETECTOR_API_KEY", "").strip()

payload = {
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": (
        {
            "name": "verify_refund_claim",
            "arguments": {
                "platform": "shopify",
                "ticket_id": "tkt-1001",
                "order_id": "#ORD-1001",
                "customer_message": "My item arrived damaged; please review attached photo.",
            },
        }
        if API_KEY
        else {"name": "try_sandbox_demo", "arguments": {"scenario": "prompt_injection"}}
    ),
}

headers = {"Content-Type": "application/json"}
if API_KEY:
    headers["Authorization"] = f"Bearer {API_KEY}"

req = urllib.request.Request(MCP_URL, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
with urllib.request.urlopen(req, timeout=15) as resp:
    data = json.loads(resp.read().decode("utf-8"))

print(json.dumps(data["result"]["structuredContent"], indent=2))
