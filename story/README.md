# 48 Hours Was the Easy Part

An animated, interactive visualization — runs in any Chrome browser — that tells the story of RVA Hacks 2026 as a **civic value chain with seven persistent tracks**, one per pillar, carrying every one of the 74 ideas end to end.

## The story it tells

Seven color-coded tracks (one per Mayor's Action Plan pillar) flow left to right through shared gates:

1. **Expert Breakouts** — city staff, nonprofit leaders, and residents wrote 14 precise problem statements, two per track.
2. **Research corpus** — each track got its own GitHub repo (51–70 deep research reports plus Hackbot) *before the first line of code*.
3. **The Weekend** — 38 demos in 48 hours at VCU Snead Hall, each shown as a card in its track's color, sorted by how implementable it later proved.
4. **The Second Pipeline** — 36 more ideas generated *from the problem statements* after the event (researched + Blue Ocean ERRC), entering through dashed edges. They never had a demo table — and score higher on average than the demos did.
5. **The Review Machine** — 10-stage lifecycle review, then 5-dimension implementation-reality scoring against Richmond's verified tech stack. Every idea card reveals its real score and tier.
6. **The verdict braid** — all 72 roundtable-evaluated ideas braid into SHIP (31) / SHIP WITH CONDITIONS (17) / HOLD (4) / KILL (20) bins, edge-colored by fate. Two demo threads dead-end honestly (one duplicate, one corrupted video).
7. **Back to the Experts** — 20 research-grounded outreach drafts and 7 SME packages return along the dashed loop to the people who framed the problems.

Two overlays expose the machine's subtleties:

- **Hidden bundles** — seven infrastructure bundles connecting ideas across different tracks that independently discovered the same data source or architecture (Socrata contracts, Legistar, GeoHub, zero-server PDF, GRTC GTFS, SMS, CultureWorks).
- **The five walls** — the city systems (311/AvePoint, OnBase/RAPIDS, EnerGov, B2GNow, DPW fleet GPS) that structurally block 14 ideas, with the named workaround for each.

The story mode also narrates the two most interesting tensions in the data: generated ideas outscoring weekend demos (20.1 vs 14.6 average), and the ideas where the two rubrics flatly disagree (22/25 implementation reality but KILL; 7/25 but SHIP).

## Data provenance

Idea-level records (name, pillar, source, reality score, tier, roundtable verdict, award scores, problem-statement mapping) are generated into `src/ideas-data.json` by `scripts/build-data.mjs`, which parses the parent repo's `ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md`, `roundtables/SUMMARY.md`, and per-project `README.md` files. Bundles, walls, and "why it ships" notes are transcribed from the synthesis. Every node's detail panel cites where its facts live in the repo.

Regenerate after upstream edits with:

```bash
node scripts/build-data.mjs
```

## How to view it

**No tooling needed:** open `dist/index.html` directly in Chrome. It is a self-contained single-file build.

**For development:**

```bash
npm install
npm run dev      # local dev server
npm run build    # regenerates dist/index.html (single file)
```

## How to use it

- **Story mode** (default): press Play or step through 15 chapters with the arrow buttons / keyboard arrows. The camera follows the narrative; animated tokens travel the edges.
- **Explore mode:** the whole machine comes alive. Click any node — pillar, problem statement, research repo, gate, idea, verdict bin, bundle, wall — to open its dossier with real scores, verdicts, and repo citations. Filter ideas by source, verdict, or tier; reveal the bundle and wall overlays.

## Stack

React 19 + [React Flow](https://reactflow.dev) (`@xyflow/react`) with custom nodes and edges. Tokens travel edge paths via SVG `animateMotion`; the verdict braid flows via animated dashes. The seven-track layout is computed programmatically from the dataset (authored geometry, data-driven contents), and `vite-plugin-singlefile` inlines everything into one shareable HTML file.
