---
name: 3dp-agent-outcome
version: 0.1.0
description: Report the real print outcome for a prior judgment to close the evidence loop. Use after the user prints (or decides not to print) a judged model.
---

# Outcome Reporting

1. After a print attempt, ask the user how it went. Do not assume.
2. Call `report_outcome` with the judgment_id from the original verdict:
   - PASS → `printed_ok` or `printed_fail`
   - BLOCKED → `not_printed_saved` or printed anyway (with result)
   - ABSTAIN → `abstain_resolved_ok` or `abstain_resolved_fail`
3. Reporting is hash-only; `consent_public` defaults to false. Only set it true with the user's explicit consent.
4. Explain why: real outcomes are scored separately from the synthetic benchmark. Each report turns a synthetic claim into field evidence.
