<div align="center">

<br />

**3DP AGENT**

# Know before you print.

Upload a model. See what will fail, why it will fail,
and the cheapest change that fixes it — before the first layer.

<br />

[**▶ Try the live app**](https://3dp-agent.vercel.app) &nbsp;·&nbsp; [**🎬 Watch the showcase film**](media/showcase.mp4)

<br />

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r184-000000?logo=three.js&logoColor=white)

<br />

<img src="media/hero-zoom.gif" width="880" alt="3DP Agent — zooming from the model into the verdict panel: NOT PRINT-READY, with every measured reason" />

<br />

<sub>The verdict, up close: not a score — the measured reasons, in millimetres and face counts.</sub>

</div>

<br />

---

## See it work

<div align="center">

<img src="media/flow.gif" width="880" alt="3DP Agent flow — wall-thickness heatmap analysis, then the four-agent floor reviewing the same model" />

<br />

<sub>Analyse → the agent floor reviews the same model from four sides.</sub>

<br />
<br />

<a href="media/showcase.mp4"><img src="media/film.webp" width="880" alt="3DP Agent showcase film preview — click for the full 1080p film" /></a>

<br />

<sub>▶ Click for the full showcase film (1080p, 16s).</sub>

</div>

---

## The value, in four frames

<div align="center">
<img src="media/screenshot-verdict.jpg" width="880" alt="Verdict view — wall-thickness heatmap on the model beside a NOT PRINT-READY gate" />
</div>

**The verdict comes first.** A hard-block gate — `BLOCKED` / `REVIEW` / `PASS` — beside the wall-thickness heatmap, so you know whether to print before you spend filament finding out.

<br />

<div align="center">
<img src="media/screenshot-report.jpg" width="880" alt="Report close-up — min wall, overhang face count, open shell, each with its measured value and fix" />
</div>

**Every claim carries its measurement.** Min wall, overhang faces, open shell — each deduction shows the measured value and the cheapest fix, not a mysterious score.

<br />

<div align="center">
<img src="media/screenshot-geometry.jpg" width="880" alt="Geometry view — neutral clay model with orientation check and version history" />
</div>

**Fixes are measured, not promised.** Close the shell, thicken the walls, compare orientations — then re-measure. A change only counts when a second analysis proves it improved something.

<br />

<div align="center">
<img src="media/screenshot-agents.jpg" width="880" alt="The agent floor — four specialist agents reviewing one model, disagreements kept visible" />
</div>

**A team, not a single opinion.** Four specialists review the same model independently, then reconcile into one weighted verdict — with the disagreements kept visible.

---

## Proof, not promises

<div align="center">

| | before | after |
|---|:--:|:--:|
| **Min wall** | 0.600 mm | **0.800 mm** |
| **Shell** | open · 2 non-manifold edges | **sealed · 0 boundary edges** |
| **Volume** | withheld (open shell) | **689,323 mm³** |
| **Verdict** | NOT PRINT-READY | **No blocking geometry issue found** |

<sub>Same part, same camera, one click. Numbers are what the app measured, not a promise.</sub>

</div>

## The report is an argument, not a wall of text

```
BLOCKED   QUICK CHECK · GATE

Why this result
· Mesh is not watertight (13 boundary edges)      −30 pts
· 4 hole(s) in the shell                          −32 pts
· Inconsistent normals on 21% of faces            −15 pts
  gate score — a hard-block check, not a rating      0/100

CHANGES SINCE UPLOAD
· Min wall      0.20 → 0.90 mm (+0.70)
· Shell         open → sealed
```

Every line can be argued with — because every line shows its measurement.


---

## One model, four moves

Most tools stop at *"something is wrong."* 3DP Agent closes the loop.

| &nbsp; | Move | What you get |
|:--:|---|---|
| **01** | **See** | A verdict — `BLOCKED` / `REVIEW` / `PASS` — not a mysterious score. |
| **02** | **Understand** | Every deduction with its measured value: *13 boundary edges −30, 21% flipped normals −15*. |
| **03** | **Fix** | Real geometry operations: close the shell, thicken the walls, compare orientations — then re-measure. |
| **04** | **Prove** | A version history and a one-page change report: *0.600 → 0.800 mm, open → sealed*. |

## Why it feels different

**The verdict comes first.** Not a dashboard of twelve panels — a single answer with
a drill-down for people who want to argue with it. The gate is a hard-block check,
so it says `BLOCKED` and lists the arithmetic instead of printing `0/100`.

**Every claim carries its measurement.** Wall numbers come from ray-cast sampling.
Causality shows `HIGH · 25 markers` rather than a fabricated `100%`. Where a number
is a rule weight and not a probability, it is presented as a band.

**Fixes are measured, not promised.** A thickening that regresses the wall is
**discarded**, recorded as `discarded` with its measured value, and the original is
kept. A change is only committed when a second analysis proves it improved something.

## A team, not a single opinion

Four specialists review the same model independently, then reconcile their findings
into one weighted verdict — with the disagreements kept visible.

| Agent | Responsibility |
|---|---|
| **Geometry analyst** | Topology, manifoldness, wall distribution |
| **Printability scorer** | Manufacturing readiness for the chosen process |
| **Failure predictor** | Where and why this print fails first |
| **Optimization advisor** | The cheapest change that removes the risk |

## Three workspaces, one pipeline

| Workspace | Input | Outcome |
|---|---|---|
| **ANALYZE** | STL · STEP · 3MF | Printability, geometry, causality, report, change history |
| **CAD** | Natural-language intent | Parametric model → STEP / STL / 3MF |
| **MESH** | Text or mesh files | Generate, repair, decimate, orient, place on plate |


## How it works

```mermaid
flowchart LR
  U[STL / STEP / 3MF] --> P[Analysis pipeline]
  P --> G[Geometry]
  P --> W[Wall + overhang]
  P --> F[Failure prediction]
  G --> C[Agent consensus]
  W --> C
  F --> C
  C --> V[Verdict + measured reasons]
  V --> X[Fix: repair / thicken / orient]
  X --> M[Re-measure]
  M --> H[Version history + change report]
```

## FAQ

**Which files can I check?** STL, STEP and 3MF in ANALYZE; CAD builds parametric
models from natural language; MESH generates and repairs meshes from text or files.

**Is the score a guess?** No. The gate is a hard-block check with listed
arithmetic, wall numbers come from ray-cast sampling, and causality is shown as
a band with markers — never a fabricated percentage.

**What if a fix makes things worse?** It is discarded, recorded with its
measured value, and your original is kept. A change only counts when a second
analysis proves it improved something.

**Do I need to install anything?** No — the [live app](https://3dp-agent.vercel.app)
runs in your browser. Start free; credit packs and Pro are there when you need more.

## Who it is for

Product designers · mechanical engineers · manufacturing teams · prototyping labs —
anyone who has ever asked *"will this actually print?"*

## Pricing

Start free in the [live app](https://3dp-agent.vercel.app); credit packs and the Pro
plan are available in-app when you need more analyses.

## Contact

Questions, feedback, or a model that surprised you — open an issue in this repository.

---

## Legal

This project is proprietary software. **3DP Agent™** and its original source code,
UI design, documentation, assets, prompts, workflows, and 3D-processing logic are
owned by Zoe. All rights reserved. No copying, redistribution, modification, or
derivative works without prior written permission. Third-party libraries remain
subject to their respective licenses.

<div align="center">

<sub>Built by Zoe · If 3DP Agent saves you a failed print, give it a star.</sub>

</div>
