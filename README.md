<div align="center">

<br />

**3DP AGENT**

# Know before you print.

Upload a model. See what will fail, why it will fail,
and the cheapest change that fixes it — before the first layer.

<br />

[**▶ Try the live app**](https://3dp-agent.vercel.app)

<br />

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r184-000000?logo=three.js&logoColor=white)

</div>

<br />

<!-- TODO(Zoe): drop screenshots / tour media into this repo under media/ and uncomment.
<div align="center">
  <img src="media/film.webp" width="880" alt="3DP Agent — verdict and detail" />
  <br />
  <sub>Drop → analyse → fix → prove. The loop closes only when a second measurement agrees.</sub>
</div>
-->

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
