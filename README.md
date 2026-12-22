<div align="center">

<br />
<br />

<sub><strong>3 D P &nbsp;A G E N T &nbsp;&nbsp;·&nbsp;&nbsp; AI PRINTABILITY AGENT</strong></sub>

# Know before<br />you print.

**Upload a model. See what will fail, why it will fail —<br />and the cheapest change that fixes it. Before the first layer.**

<br />

[![Try the live app](https://img.shields.io/badge/TRY_THE_LIVE_APP-%E2%86%92-66ccff?style=for-the-badge&labelColor=04070a)](https://3dp-agent.vercel.app)
&nbsp;
[![Watch the showcase film](https://img.shields.io/badge/WATCH_THE_FILM-%E2%96%B6_36s-04070a?style=for-the-badge&labelColor=66ccff)](media/showcase.mp4)

<br />

<sub>Free to start &nbsp;·&nbsp; Runs in your browser &nbsp;·&nbsp; STL / STEP / 3MF &nbsp;·&nbsp; Nothing to install</sub>

<br />
<br />

![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&labelColor=04070a&logo=typescript&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&labelColor=04070a&logo=react&logoColor=white)
![Three.js r184](https://img.shields.io/badge/Three.js-r184-66ccff?style=flat-square&labelColor=04070a&logo=three.js&logoColor=white)

<br />
<br />

<img src="media/hero-zoom.webp" width="1000" alt="3DP Agent hero — zooming from the model into the verdict panel: NOT PRINT-READY, with every measured reason listed" />

<br />

<sub>The verdict, up close. Not a score — the measured reasons, in millimetres and face counts.</sub>

</div>

<br />

---

<div align="center">

### Failed print = wasted filament + hours &nbsp;→&nbsp; Verdict before the first layer.

</div>

<br />

| SEE THE FAILURE FIRST | KNOW EXACTLY WHY | FIX IT. THEN PROVE IT. |
|:---:|:---:|:---:|
| A hard-block verdict —<br />`BLOCKED` / `REVIEW` / `PASS` —<br />before you spend filament finding out. | Every deduction carries its<br />measured value and the<br />cheapest fix. No mystery score. | Real geometry fixes, then<br />a second analysis. A change<br />counts only when it measures better. |

<br />

<div align="center">
<sub>For product designers, mechanical engineers, manufacturing teams and prototyping labs — anyone who has ever asked <em>“will this actually print?”</em></sub>
</div>

<br />

---

## See it work

One model. Analysed, reviewed from four sides, fixed, and re-measured.

<br />

<div align="center">

<img src="media/flow.webp" width="1000" alt="3DP Agent flow — wall-thickness heatmap analysis, then the four-agent floor reviewing the same model" />

<br />

<sub>Analyse → the agent floor reviews the same model from four sides.</sub>

<br />
<br />

<a href="media/showcase.mp4"><img src="media/film.webp" width="760" alt="3DP Agent showcase film preview — click to watch the full 1080p film" /></a>

<br />

<sub>▶ Click for the full showcase film (1080p, 36s).</sub>

</div>

<br />

---

## Three moments that matter

<table>
<tr>
<td width="62%"><img src="media/screenshot-verdict.jpg" width="100%" alt="Verdict view — model beside the measured verdict panel" /></td>
<td width="38%" valign="middle">

### 01 · The verdict comes first

A hard-block gate — `BLOCKED` / `REVIEW` / `PASS` — beside the model, with min wall, overhang faces and shell state measured, not guessed.

**You know whether to print before the printer tells you.**

</td>
</tr>
<tr>
<td width="38%" valign="middle">

### 02 · A team, not a single opinion

Four specialist agents review the same model independently, then reconcile into one weighted verdict — disagreements kept visible, never averaged away.

</td>
<td width="62%"><img src="media/screenshot-agents.png" width="100%" alt="The agent floor — four specialist agents reviewing one model" /></td>
</tr>
</table>

<div align="center">
<img src="media/before-after.png" width="1000" alt="Before and after — min wall 0.600 to 0.800 mm, shell open to sealed" />
<br />
<sub><b>03 · Fix it. Then prove it.</b> A change only counts when a second measurement agrees.</sub>
</div>

<br />

---
## Proof, not promises

<div align="center">

| | before | after |
|---|:---:|:---:|
| **Min wall** | 0.600 mm | **0.800 mm** |
| **Shell** | open · 2 non-manifold edges | **sealed · 0 boundary edges** |
| **Volume** | withheld (open shell) | **689,323 mm³** |
| **Verdict** | NOT PRINT-READY | **No blocking geometry issue found** |

<sub>Same part. Same camera. One click. These are numbers the app measured — not a promise.</sub>

</div>

<br />

### The report is an argument, not a wall of text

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

<br />

---

## One model, four moves

Most tools stop at *“something is wrong.”* 3DP Agent closes the loop.

<br />

| &nbsp; | Move | What you get |
|:---:|---|---|
| **01** | **See** | A verdict — `BLOCKED` / `REVIEW` / `PASS` — not a mysterious score. |
| **02** | **Understand** | Every deduction with its measured value: *13 boundary edges −30, 21% flipped normals −15*. |
| **03** | **Fix** | Real geometry operations: close the shell, thicken the walls, compare orientations — then re-measure. |
| **04** | **Prove** | A version history and a one-page change report: *0.600 → 0.800 mm, open → sealed*. |

<br />

---

## Why it feels different

**The verdict comes first.**
Not a dashboard of twelve panels — a single answer, with a drill-down for people who want to argue with it. The gate is a hard-block check, so it says `BLOCKED` and lists the arithmetic instead of printing `0/100`.

<br />

**Every claim carries its measurement.**
Wall numbers come from ray-cast sampling. Causality shows `HIGH · 25 markers` rather than a fabricated `100%`. Where a number is a rule weight and not a probability, it is presented as a band.

<br />

**Fixes are measured, not promised.**
A thickening that regresses the wall is **discarded**, recorded as `discarded` with its measured value, and the original is kept. A change is only committed when a second analysis proves it improved something.

<br />

---

## A team, not a single opinion

Four specialists. One model. Independent reviews, reconciled into one weighted verdict — disagreements kept visible, never averaged away.

<br />

| &nbsp; | Agent | Responsibility |
|:---:|---|---|
| **01** | **Geometry analyst** | Topology, manifoldness, wall distribution |
| **02** | **Printability scorer** | Manufacturing readiness for the chosen process |
| **03** | **Failure predictor** | Where and why this print fails first |
| **04** | **Optimization advisor** | The cheapest change that removes the risk |

<br />

---

## Three workspaces, one pipeline

| Workspace | Input | Outcome |
|---|---|---|
| **ANALYZE** | STL · STEP · 3MF | Printability, geometry, causality, report, change history |
| **CAD** | Natural-language intent | Parametric model → STEP / STL / 3MF |
| **MESH** | Text or mesh files | Generate, repair, decimate, orient, place on plate |

<br />

---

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

  classDef dark fill:#04070a,stroke:#66ccff,color:#ffffff
  classDef accent fill:#66ccff,stroke:#04070a,color:#04070a
  class U,P,G,W,F,C,X,M,H dark
  class V accent
```

<div align="center">
<sub>Upload → measured verdict → fix → re-measure → proof. The loop only closes when the numbers move.</sub>
</div>

<br />

---

## FAQ

<details>
<summary><strong>Which files can I check?</strong></summary>

<br />

STL, STEP and 3MF in ANALYZE. CAD builds parametric models from natural language. MESH generates and repairs meshes from text or files.

</details>

<details>
<summary><strong>Is the score a guess?</strong></summary>

<br />

No. The gate is a hard-block check with listed arithmetic, wall numbers come from ray-cast sampling, and causality is shown as a band with markers — never a fabricated percentage.

</details>

<details>
<summary><strong>What if a fix makes things worse?</strong></summary>

<br />

It is discarded, recorded with its measured value, and your original is kept. A change only counts when a second analysis proves it improved something.

</details>

<details>
<summary><strong>Do I need to install anything?</strong></summary>

<br />

No — the [live app](https://3dp-agent.vercel.app) runs in your browser. Start free; credit packs and Pro are there when you need more.

</details>

<br />

---

## Pricing

| Start free | Credit packs | Pro |
|:---:|:---:|:---:|
| Open the live app and<br />check your first model. | More analyses,<br />when you need more. | The Pro plan,<br />available in-app. |

<br />

<div align="center">

[**Start free in the live app →**](https://3dp-agent.vercel.app)

</div>

<br />

---

<div align="center">

<br />

# Know before you print.

**Your next model is one upload away from a verdict.**

<br />

[![Try the live app](https://img.shields.io/badge/TRY_THE_LIVE_APP-%E2%86%92-66ccff?style=for-the-badge&labelColor=04070a)](https://3dp-agent.vercel.app)

<br />
<br />

<sub>If 3DP Agent saves you a failed print, give it a ⭐ star.<br />Questions, feedback, or a model that surprised you — open an issue in this repository.</sub>

<br />

</div>

---

---

## Engineering notes

**Analysis** runs in a Web Worker with a confidence gate; results are
per-module, so a failed module degrades to a labelled placeholder instead of
poisoning the verdict. Wall thickness is ray-cast against a BVH; overhang comes
from face normals against the process threshold.

**Fixes** come in two tiers. The browser does a measured local offset guided by
thin-wall samples. The bridge does a true solid offset — Minkowski sum with a
ball — natively, which is ~6× faster than WASM and the only implementation that
guarantees a wall gain:

| triangles | runtime | result |
|---:|---:|---|
| 5,096 | 1.6 s | wall 0.490 → 0.800 mm, bbox +0.300 mm (= 2δ) |
| 20,376 | 5.9 s | bbox +0.300 mm |

Both invariants are checked by `scripts/verify-bridge-thicken.py`; the design and
the HTTP contract live in [docs/bridge-thicken.md](docs/bridge-thicken.md).

**Bridge endpoints** (dev, proxied to `:3001`):

| Endpoint | Purpose |
|---|---|
| `POST /api/mesh/thicken` | True solid offset, 80k-triangle budget |
| `POST /api/mesh/process` | Diagnostics, repair, decimate, place on plate |
| `POST /api/cad/generate` | Text → build123d → STEP + STL (sandboxed) |
| `POST /api/slice` | STL → G-code via PrusaSlicer / OrcaSlicer |
| `POST /api/step` | STEP → geometry + metadata |
| `GET /health/detailed` | Includes a `thicken` capability check |

**Stack.** React 19 · TypeScript (strict) · Vite 7 · Three.js 0.184 · React Three
Fiber · Tailwind 4 · Web Workers · Electron · manifold-3d · PrusaSlicer / OrcaSlicer.

**Verification.** `tsc --noEmit`, 884 tests across 117 files, and a production
build — enforced by CI on every push.

<br />

---

## Run locally

Two processes: the web app, and the API/bridge server.

```bash
git clone https://github.com/BougieZoe/3DP-Agent-
cd 3DP-Agent-
pnpm install

# Terminal 1 — web app        → http://localhost:3000
pnpm dev

# Terminal 2 — API + bridges  → http://localhost:3001
pnpm dev:server
```

Bridge features (true thicken, repair, slicing) need their Python dependencies:

```bash
pip install -r requirements.txt        # trimesh, pymeshfix, manifold3d
```

Without them the app still runs — fixes fall back to the browser and the
`thicken` health check reports a warning instead of failing readiness.

**Slicer (optional, for real G-code):** install PrusaSlicer or OrcaSlicer; both are
auto-discovered. **STEP input** needs no setup (OpenCASCADE WASM ships with the app).

<br />

---

## Roadmap

- [x] Slicer integration — PrusaSlicer, OrcaSlicer
- [x] STEP input via OpenCASCADE WASM
- [x] Material-specific thermal analysis
- [x] PDF reports, batch comparison, cost handoff
- [x] Gate verdicts with machine-readable reasons
- [x] Measured fix loop: repair → thicken → re-measure
- [x] Version history and one-page change reports
- [ ] Manufacturing knowledge graph
- [ ] Historical failure memory across projects

<br />

## Who it is for

Product designers · mechanical engineers · manufacturing teams · prototyping labs —
anyone who has ever asked *"will this actually print?"*

<br />

## Legal

This project is proprietary software. **3DP Agent™** and its original source code,
UI design, documentation, assets, prompts, workflows, and 3D-processing logic are
owned by Zoe. All rights reserved. No copying, redistribution, modification, or
derivative works without prior written permission. Third-party libraries remain
subject to their respective licenses — see [COPYRIGHT.md](COPYRIGHT.md).

<br />

<div align="center">

<sub>If 3DP Agent saves you a failed print, give it a star.</sub>

</div>

---

## Legal

This project is proprietary software. **3DP Agent™** and its original source code,
UI design, documentation, assets, prompts, workflows, and 3D-processing logic are
owned by Zoe. All rights reserved. No copying, redistribution, modification, or
derivative works without prior written permission. Third-party libraries remain
subject to their respective licenses.

<br />

<div align="center">

<sub><strong>3DP AGENT</strong> &nbsp;·&nbsp; Built by Zoe &nbsp;·&nbsp; Know before you print.</sub>

</div>
