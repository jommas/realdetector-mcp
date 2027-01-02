# Realdetector MCP — Reality Verification & Prompt-Injection Firewall for AI Agents

[![Add to Claude](https://img.shields.io/badge/Add_to-Claude-D97757?logo=claude&logoColor=white)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Realdetector&connectorUrl=https%3A%2F%2Fmcp.realdetector.ai)
[![Realdetector MCP connector](https://glama.ai/mcp/connectors/ai.realdetector/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/ai.realdetector/mcp)
[![jommas/realdetector-mcp MCP server](https://glama.ai/mcp/servers/jommas/realdetector-mcp/badges/score.svg)](https://glama.ai/mcp/servers/jommas/realdetector-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-ai.realdetector%2Fmcp-1d4ed8)](https://registry.modelcontextprotocol.io/v0/servers?search=realdetector)
[![Streamable HTTP MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26-10b981)](https://mcp.realdetector.ai)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-0f172a)](https://realdetector.ai/openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](LICENSE)

**Verify reality before humans or AI agents act.**

Realdetector (`https://realdetector.ai`) is an enterprise 4-modal AI authenticity forensics platform (Photo pixel heatmaps, Video frame-by-frame forensics, Audio voice-clone spectral timelines, 30,000-character DOCX paper audits) paired with a hosted **Streamable HTTP MCP Server** (`https://mcp.realdetector.ai`) that blocks synthetic claims and multimodal prompt injections with **1ms offline-verifiable Ed25519 signed receipts** under **zero-retention** memory scanning.

![Realdetector Live Product Demo](https://raw.githubusercontent.com/jommas/realdetector-mcp/main/assets/realdetector-demo.gif)

---


## Inspect & Try Online on Glama

Browse all 9 Realdetector MCP tools, inspect our **Grade A** tool definition quality score, and test the live server online with [Glama MCP Inspector](https://glama.ai/mcp/inspector) directly on our [Glama MCP connector listing](https://glama.ai/mcp/connectors/ai.realdetector/mcp).

## Quick Connect (10 Seconds)

### Option A: Hosted Streamable HTTP MCP (Recommended — Claude, Cursor, OpenClaw, LangGraph, n8n)

```json
{
  "mcpServers": {
    "realdetector": {
      "type": "streamable-http",
      "url": "https://mcp.realdetector.ai",
      "headers": {
        "Authorization": "Bearer rl_live_YOUR_API_KEY"
      }
    }
  }
}
```

> **Zero-Auth Free Exploration:** Omit the `Authorization` header to immediately call `try_sandbox_demo`, `verify_receipt`, and `list_acceptance_presets` with zero sign-up. Create a free API key (30 free checks included) at [realdetector.ai/agents](https://realdetector.ai/agents).

### Option B: Stdio MCP Bridge (For legacy stdio-only MCP hosts)

```json
{
  "mcpServers": {
    "realdetector": {
      "command": "npx",
      "args": ["-y", "github:jommas/realdetector-mcp"],
      "env": {
        "REALDETECTOR_API_KEY": "rl_live_YOUR_API_KEY"
      }
    }
  }
}
```

---

## 9 Exposed MCP Tools (`https://mcp.realdetector.ai`)

| Tool | Auth | When Agents Should Call It |
| --- | --- | --- |
| `verify_evidence` | Bearer Key | General 4-modal authenticity + edit heatmap + EXIF/C2PA + prompt injection + custom `policy_id` + Ed25519 receipt |
| `verify_refund_claim` | Bearer Key | **Shopify / Gorgias / Zendesk** — before issuing refunds, replacements, or store credit |
| `audit_expense_receipt` | Bearer Key | **Ramp / Brex / Expensify / NetSuite** — before approving reimbursements or vendor invoices |
| `screen_interview_media` | Bearer Key | **Greenhouse / Lever / Ashby / Workday** — before advancing remote interview or KYC candidates |
| `qa_creator_deliverable` | Bearer Key | **Upwork / Fiverr / Aspire / Modash** — before releasing creator milestone escrow |
| `scan_prompt_injection` | Bearer Key | Fast L1 (`<5ms`) + L2 firewall blocking hidden hijack instructions in invoices, PDFs, emails, and OCR |
| `try_sandbox_demo` | **Free (No Auth)** | Run any of 4 live scenarios (`commerce_receipt`, `prompt_injection`, `content_ugc`, `identity_voice`) and receive a real Ed25519 receipt |
| `verify_receipt` | **Free (No Auth)** | Verify any `rcpt_*` receipt or Ed25519 JWS token in 1ms against SHA-256 evidence digest |
| `list_acceptance_presets` | **Free (No Auth)** | Discover built-in presets, default thresholds, and credit costs |

---

## Ready-to-Import Vertical Blueprints & Skill

- **E-Commerce Refunds (Shopify + Gorgias / Zendesk):** [`templates/shopify-gorgias-refund-guard.json`](templates/shopify-gorgias-refund-guard.json)
- **Finance & Expense Audit (Ramp / Brex / Expensify):** [`templates/ramp-brex-expensify-audit.json`](templates/ramp-brex-expensify-audit.json)
- **Hiring & KYC Guard (Greenhouse / Lever / Ashby):** [`templates/greenhouse-lever-hiring-guard.json`](templates/greenhouse-lever-hiring-guard.json)
- **Creator UGC & Deliverable QA (Upwork / Aspire):** [`templates/creator-ugc-payout-guard.json`](templates/creator-ugc-payout-guard.json)
- **n8n Visual Refund Gate:** [`templates/n8n-realdetector-refund-gate.json`](templates/n8n-realdetector-refund-gate.json)
- **Zapier / Make Webhook Blueprint:** [`templates/zapier-make-gorgias-blueprint.json`](templates/zapier-make-gorgias-blueprint.json)
- **Reusable Agent Skill (`SKILL.md`):** [`skills/realdetector-verify/SKILL.md`](skills/realdetector-verify/SKILL.md)

---

## Offline 1ms Ed25519 Receipt Verification

Every verification returns a compact Ed25519 JWS token bound to the evidence SHA-256 hash. Raw customer files stay in ephemeral edge RAM (`zero_retention: true`) and are never written to disk.

- **Public JWKS:** https://api.realdetector.ai/.well-known/jwks.json
- **Live Public Receipt Demo:** https://realdetector.ai/receipt/rcpt_demo_commerce
- **Node.js Example:** [`examples/node-verify-and-ed25519.mjs`](examples/node-verify-and-ed25519.mjs)
- **Python Example:** [`examples/python-verify-and-ed25519.py`](examples/python-verify-and-ed25519.py)

---

## Links & Discovery

- **Platform & Live 4-Pillar Sandbox:** https://realdetector.ai/agents
- **Chrome Web Store Extension (v1.1.1 Live):** https://chromewebstore.google.com/detail/bjfdohgcnpahhaekjbieeflnmljifmcc
- **Free Online Forensics Tools:** [AI Face-Swap Detector](https://realdetector.ai/face-swap-detector) · [Video Deepfake Detection](https://realdetector.ai/deepfake-video-detector) · [Audio Deepfake Detector](https://realdetector.ai/ai-voice-detector) · [AI Paper Detector & AI Paper Scanner](https://realdetector.ai/ai-paper-detector) · [Deepfake Video Detector Chrome Extension](https://realdetector.ai/chrome-extension)
- **OpenAPI 3.1 Spec:** https://realdetector.ai/openapi.json
- **Machine Docs:** https://realdetector.ai/llms.txt · https://realdetector.ai/llms-full.txt
- **MCP Registry Manifest:** [`server.json`](server.json) · https://realdetector.ai/.well-known/mcp.json
