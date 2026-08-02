# 48 Hours Was the Easy Part

An animated, interactive visualization — runs in any Chrome browser — that tells the story of RVA Hacks 2026 as a **civic value chain**, not a weekend event.

## The story it tells

The demo tables get the applause, but the weekend was the smallest link in the chain:

1. **Act I — Experts frame the problems.** The Mayor's Action Plan set seven civic pillars. City staff, nonprofit leaders, and organizers met in breakout sessions and wrote 14 precise problem statements — two per pillar. A research engine then built a dedicated repository per pillar (51–70 deep research reports each, plus Hackbot, an AI assistant) *before the first line of code*.
2. **Act II — The weekend.** Hackers received the expert-written briefs and the research corpus together. They never faced a blank page. 38 demos shipped in 48 hours at VCU Snead Hall.
3. **Act III — Nothing is thrown away.** Every demo went through a 10-stage lifecycle review with hard fail flags. A second pipeline generated 35 new ideas from the problem statements themselves. All 73 ideas were scored against Richmond's real tech stack, roundtables ruled 31 SHIP / 17 conditional / 20 KILL, and 33 research-grounded outreach drafts carried the evidence back to the experts who framed the problems — closing the loop.

Every number in the visualization is sourced from this repository (`PILLARS.md`, `ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md`, `roundtables/SUMMARY.md`, `outreach/`, `output-reviews/`), and every node's detail panel cites where its facts live.

## How to view it

**No tooling needed:** open `dist/index.html` directly in Chrome. It is a self-contained single-file build.

**For development:**

```bash
npm install
npm run dev      # local dev server
npm run build    # regenerates dist/index.html (single file)
```

## How to use it

- **Story mode** (default): press Play, or step through the 13 chapters with the arrow buttons / keyboard arrows. The camera follows the narrative; animated tokens show problem statements flowing down to hackers and demos, verdicts, and evidence flowing back.
- **Explore mode:** the whole graph comes alive. Click any node to open the real artifacts behind it — all 14 problem statements, the Tier S ideas, the roundtable verdicts, and where each fact lives in the repo.

## Stack

React 19 + [React Flow](https://reactflow.dev) (`@xyflow/react`) with custom nodes and custom edges. Tokens travel along edge paths using SVG `animateMotion`. Layout is hand-placed (a staged pipeline reads better with authored positions than auto-layout), and `vite-plugin-singlefile` inlines everything into one shareable HTML file.
