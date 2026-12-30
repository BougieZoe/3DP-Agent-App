---
name: 3dp-agent-judge
version: 0.1.0
description: Judge whether an STL model will print successfully before printing. Use when the user has an STL file, asks if a model is printable, or is about to print/slice/order a print.
---

# Printability Judgment

1. Get the STL: local path or base64. If the user has no file yet, ask for one; do not judge from a description alone.
2. Choose the gate:
   - `analyze_printability_local` — offline, no key, first gate: bbox, volume, watertight/manifold, shells, degenerate triangles, overhang fraction. Disclose its scope limits.
   - `analyze_printability` — hosted full judgment with measured evidence (wall thickness, overhangs, holes).
3. Ask for printer, material, orientation, and support policy if known. If unknown, say so in the report: a verdict under reference settings must disclose every assumed field.
4. Present the verdict with its evidence and judgment_id. Keep the judgment_id for outcome reporting.
5. Never present a reference-scope PASS as unconditional. Never invent measurements the tools did not return.
6. Evidence basis reminder: the public benchmark is synthetic (DOI 10.5281/zenodo.25785094); do not claim real-world accuracy from it.
