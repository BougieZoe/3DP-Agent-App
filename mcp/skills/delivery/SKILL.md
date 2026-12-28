---
name: 3dp-agent-delivery
version: 0.1.0
description: Present a printability verdict with evidence, scope, and next step. Use after any analyze_printability or analyze_printability_local call.
---

# Verdict Delivery

Present in this order:

1. **Verdict** — PASS / BLOCKED / ABSTAIN / CONDITION, one line.
2. **Evidence** — the measured numbers the tool returned (wall thickness, overhang fraction, manifold state). Quote them; do not round into vagueness.
3. **Scope** — reference settings and every assumed/defaulted field, disclosed. Synthetic-benchmark basis stated once, not repeated.
4. **Next step** — print, repair (`repair_model`), supply missing context, or report outcome after printing.
5. **judgment_id** — kept visible for outcome reporting.

Never claim real-world accuracy from the synthetic benchmark. Never hide an ABSTAIN behind softer wording.
