---
name: 3dp-agent-onboarding
version: 0.1.0
description: Confirm the 3DP-Agent MCP connection, check engine health, and introduce printability judgment capabilities. Use when the user first sets up 3dp-agent-mcp or asks what it can do.
---

# 3DP-Agent Onboarding

1. Call `printability_health` to confirm the judgment engine is reachable.
2. Introduce the three verdicts plainly: PASS (print it), BLOCKED (do not print; here is the measured reason), ABSTAIN (evidence insufficient; here is what is missing).
3. State the evidence basis honestly: the public benchmark is 100 synthetic cases (99/100, false PASS 0, 18 abstentions, DOI 10.5281/zenodo.25616684). It is self-consistency, not real-world manufacturing accuracy. Real outcomes are tracked separately.
4. Offer the local offline gate (`analyze_printability_local`) when the user has an STL file and no API key, and the hosted judgment (`analyze_printability`) for full evidence.
