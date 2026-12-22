<div align="center">

<br />
<br />

<sub><strong>3 D P &nbsp;A G E N T</strong></sub>

# Know before you print.

**Upload a model. Get a verdict — and the measured reasons behind it.**

<br />

[![Try the live app](https://img.shields.io/badge/TRY_THE_LIVE_APP-%E2%86%92-66ccff?style=for-the-badge&labelColor=04070a)](https://3dp-agent.vercel.app)

<br />

<sub>Free to start · Runs in your browser · STL / STEP / 3MF</sub>

<br />
<br />

<img src="media/hero-zoom.webp" width="1000" alt="3DP Agent — the verdict panel beside the model, every measured reason listed" />

</div>

<br />

---

## What it does

**A verdict, not a score.** `PASS` · `BLOCKED` · or it abstains when the evidence is thin. Never a mystery number.

**Evidence with every claim.** Min wall, overhang, shell state — measured in millimetres and face counts, each with the cheapest fix.

**Failures are kept.** Blocked parts go to the failure museum with the reason and the fix, so the same mistake is never paid for twice.

| Measured | Gate | Verdict |
|---|---|---|
| Min wall **0.500 mm** | 0.8 mm hard gate | `BLOCKED` — thicken the wall, then re-measure |
| Min wall above gate, shell sealed | — | `PASS` |
| Evidence too thin to call | — | Abstains, and says why |

Hard gates are deterministic — geometry math, not a model's opinion. The agents explain; the measurements decide.

<br />

<div align="center">
<img src="media/before-after.png" width="1000" alt="Before and after — min wall 0.600 to 0.800 mm, shell open to sealed" />
<br />
<sub>Fix it. Then prove it. A change counts only when a second measurement agrees.</sub>
</div>

<br />

---

## The Office

<div align="center">
<img src="media/office.png" width="1000" alt="The Office — five agents on the live floor: geometry, printability, failure, optimization, and the coordinator" />
</div>

<br />

Five agents work the floor — geometry, printability, failure, optimization, and a coordinator who reconciles them and abstains on conflict.

Walk in, first person. Upload a real STL at the printer and the same verdict engine answers, live. Press E to talk, brew, or raid the fridge.

Their brains are yours to choose: a local open model on your own machine via Ollama / LM Studio / llama.cpp (free, offline, auto-detected), or your own AI key. Specialists run local-first; answers always say which brain spoke. If no brain is connected, they say so — no canned replies.

[Enter the live app →](https://3dp-agent.vercel.app)

<br />

---

## How to use it

1. **Upload** a model.
2. **Read the verdict** — and the measurements behind it.
3. **Fix and re-measure.** The loop closes only when the numbers move.

<br />

---

## Your data

Local-brain mode runs on your own machine. With your own key, requests go to the provider you chose.

<br />

---

## Legal

This project is proprietary software. **3DP Agent™** and its original source code, UI design, documentation, assets, prompts, workflows, and 3D-processing logic are owned by Zoe. All rights reserved. No copying, redistribution, modification, or derivative works without prior written permission. Third-party libraries remain subject to their respective licenses.

<br />

<div align="center">
<sub><strong>3DP AGENT</strong> · Built by Zoe · Know before you print.</sub>
</div>
