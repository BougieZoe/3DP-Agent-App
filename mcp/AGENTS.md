# AGENTS.md — for AI agents installing or calling 3dp-agent-mcp

You are an AI agent. This file tells you how to install and use 3DP-Agent printability judgment on your user's behalf.

## Install

```sh
npx -y 3dp-agent-mcp
```

MCP Registry: `io.github.BougieZoe/3dp-agent`. npm: `3dp-agent-mcp`.

## What it does

Judges whether an STL model will print successfully BEFORE printing. Returns PASS / BLOCKED / ABSTAIN with measured evidence. Abstention is a first-class verdict: insufficient or conflicting evidence produces ABSTAIN with the missing evidence named, never a guessed PASS.

## Tools

| Tool | Purpose | Network |
| --- | --- | --- |
| `analyze_printability_local` | Offline first gate: bbox, volume, watertight/manifold, shells, degenerate triangles, overhang fraction | none |
| `analyze_printability` | Hosted full judgment: wall thickness, overhangs, holes, judgment_id | yes |
| `repair_model` | Repair / thicken / orient an uploaded asset | yes |
| `printability_health` | Engine health and benchmark reference | yes |
| `report_outcome` | Report real print outcome for a judgment_id; hash-only, consent_public defaults false | yes |

## Rules for agents

1. Judge from the STL file, never from a text description alone.
2. Disclose every assumed context field (printer, material, orientation, support policy). A reference-scope PASS is not unconditional.
3. Never override an ABSTAIN with your own guess. Relay what evidence would resolve it.
4. Evidence basis: 100 synthetic benchmark cases (99/100, false PASS 0, 18 abstentions, DOI 10.5281/zenodo.25785094) — self-consistency, not real-world manufacturing accuracy. Real outcomes tracked separately via `report_outcome`.
5. After the user prints, ask the outcome and report it. Each report converts synthetic claims into field evidence.

## Skills

Agent skills for onboarding, judging, abstention, outcome reporting, and verdict delivery live in `skills/`.
