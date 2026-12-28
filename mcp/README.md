# 3dp-agent-mcp

MCP server for **3DP-Agent printability judgment** — let any MCP agent ask
"will this STL actually print?" before wasting filament and hours.

Verdicts are PASS / BLOCKED / honest abstention, with measured evidence
(wall thickness, overhangs, holes), never fabricated numbers.

**Public benchmark:** 100 adversarial cases, 99/100 correct, false PASS 0 —
reproducible, DOI [10.5281/zenodo.25616684](https://doi.org/10.5281/zenodo.25616684).

## Tools

| Tool | What it does |
|---|---|
| `analyze_printability` | Judge an STL (`stl_path` or `stl_base64`); quick synchronous verdict or job mode with polling. Process families: fdm/sla/fgf/sls/slm/mjf/concrete/eco |
| `repair_model` | repair / thicken / orient an uploaded asset |
| `printability_health` | Engine health + benchmark reference |

## Install

```bash
npx 3dp-agent-mcp
```

Claude Desktop / Cursor / any MCP client:

```json
{
  "mcpServers": {
    "3dp-agent": { "command": "npx", "args": ["-y", "3dp-agent-mcp"] }
  }
}
```

## Env

- `OFFICE_API_BASE` — default `https://3dp-agent.vercel.app`
- `OFFICE_API_TOKEN` — optional bearer for metered jobs
- `OFFICE_TENANT_ID` / `OFFICE_WORKSPACE_ID` — default `local`

Owner: Zoe Li · MIT

## Agent skills & AGENTS.md

AI agents: read [AGENTS.md](AGENTS.md) for installation and calling rules.
Skills teaching agents when to judge, when to abstain, how to disclose scope, and how to report outcomes live in [skills/](skills/) (v0.1.0).
