---
name: 3dp-agent-abstain
version: 0.1.0
description: Handle ABSTAIN verdicts and insufficient-evidence situations. Use when a judgment returns ABSTAIN, when context (printer/material/support) is unstated, or when evidence conflicts.
---

# Abstention Protocol

ABSTAIN is a verdict, not a failure. It means: acting on this evidence would be guessing.

1. When the engine abstains, relay exactly what evidence is missing or conflicting, and what would resolve it (e.g. state the support policy, provide the printer build volume, re-export a watertight mesh).
2. Unstated support policy forces ABSTAIN. Supports-enabled alone does not prove support feasibility.
3. Unknown printer/build-volume/placement context forces ABSTAIN for fit claims.
4. Local thin fins default to CONDITION (printable under stated conditions), not BLOCKED, unless a validated process-specific hard limit is violated.
5. Never override an ABSTAIN with your own guess. Offer the resolving step instead.
6. The abstention cases in the public benchmark are synthetic; real abstention outcomes are tracked separately via report_outcome.
