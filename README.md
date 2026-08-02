# RVA Hacks 2026 — Central Ideas Hub

**Richmond Civic Hackathon · March 27–29, 2026 · VCU Snead Hall**

This repository is the one-stop shop for exploring and refining ideas from RVA Hacks 2026. Teams built prototypes addressing real problems facing Richmond, organized around the Mayor's Action Plan (MAP) seven civic pillars.

---

## The Story, Visualized

**[`story/`](story/)** — *48 Hours Was the Easy Part*: an animated, interactive visualization of the full hackathon value chain — experts writing the problem statements, the research engine, the weekend, and the review machine that refuses to throw work away. Open `story/dist/index.html` in Chrome (no install needed) or see [`story/README.md`](story/README.md).

---

## Explore Ideas

Browse `ideas/<pillar>/` to see what was built and what's being developed further.

Each pillar directory contains:
- **`NEW_IDEAS.md`** — Top-scoring solution ideas generated from research and gap analysis
- **`NEW_IDEAS_RUBRIC_GRADES.md`** — Desirability rubric scores (Impact, Feasibility, User Value, Execution, Innovation, Equity)
- **`NEW_IDEAS_BLUESKY.md`** — Additional ideas generated via Blue Ocean ERRC reframing
- **`NEW_IDEAS_BLUESKY_RUBRIC_GRADES.md`** — Desirability scores for ERRC ideas
- **`IMPLEMENTATION_REALITY_REVIEW.md`** — Survivability scores for ALL ideas in that pillar (demos + NEW + BLUESKY)
- **Per-project directories** — Lifecycle reviews, gap analyses, demo transcripts, video recordings, and research

### The Seven Pillars

| Pillar | Ideas | Deep Research |
|--------|-------|---------------|
| A Thriving City Hall | [`ideas/thriving-city-hall/`](ideas/thriving-city-hall/) | [pillar-thriving-city-hall](https://github.com/hack4rva/pillar-thriving-city-hall) |
| Thriving Neighborhoods | [`ideas/thriving-neighborhoods/`](ideas/thriving-neighborhoods/) | [pillar-thriving-neighborhoods](https://github.com/hack4rva/pillar-thriving-neighborhoods) |
| Thriving Families | [`ideas/thriving-families/`](ideas/thriving-families/) | [pillar-thriving-families](https://github.com/hack4rva/pillar-thriving-families) |
| A Thriving Economy | [`ideas/thriving-economy/`](ideas/thriving-economy/) | [pillar-thriving-economy](https://github.com/hack4rva/pillar-thriving-economy) |
| Thriving & Inclusive Communities | [`ideas/thriving-inclusive-communities/`](ideas/thriving-inclusive-communities/) | [pillar-thriving-inclusive-communities](https://github.com/hack4rva/pillar-thriving-inclusive-communities) |
| A Thriving & Sustainable Built Environment | [`ideas/thriving-built-environment/`](ideas/thriving-built-environment/) | [pillar-thriving-built-environment](https://github.com/hack4rva/pillar-thriving-built-environment) |
| A City That Tells Its Stories | [`ideas/city-storytelling/`](ideas/city-storytelling/) | [pillar-city-storytelling](https://github.com/hack4rva/pillar-city-storytelling) |

---

## Scoring & Awards

**Desirability** — See [RUBRIC.md](RUBRIC.md) for the judging rubric. Projects are scored 1–5 on six categories (Impact, Feasibility, User Value, Execution, Innovation, Equity & Inclusion) and weighted differently for three awards:
- **Mayor's Choice** — Most implementable project
- **Moonshot** — Most visionary project
- **Pillar Awards** (7) — Best project within each pillar

**Survivability** — See [`ideas/IMPLEMENTATION_REALITY_RUBRIC.md`](ideas/IMPLEMENTATION_REALITY_RUBRIC.md) for the post-event prioritization rubric. Ideas are scored 1–5 on five dimensions (Ownership Clarity, Data Readiness, Tech Stack Fit, Integration Surface, Maintenance Burden) to determine what can actually ship.

**Lifecycle Completeness** — See [LIFECYCLE_RUBRIC.md](LIFECYCLE_RUBRIC.md) for the 10-stage innovation lifecycle used to evaluate whether demos solved their stated problems.

---

## Cross-Cutting References

| File | What it is |
|------|-----------|
| [`ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md`](ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md) | All 73 ideas ranked by survivability, infrastructure bundles, structural walls, recommendations |
| [`ideas/RICHMOND_TECH_STACK_2026.md`](ideas/RICHMOND_TECH_STACK_2026.md) | Canonical reference for Richmond's confirmed tech stack — open APIs, closed systems, AI policy |

---

## SME Outreach

Browse `outreach/` for follow-up communications with subject matter experts:
- **`outreach/emails/`** — Short, sendable email drafts organized by pillar
- **`outreach/questions/`** — Detailed research findings and question pages linked from the emails

## Output Reviews

See [`output-reviews/SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md`](output-reviews/SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) for the plan to convene a one-hour SME Output Review per pillar (invite lists, focus outputs, agenda, verification flags). No review meetings have been scheduled or held yet; post-meeting notes will land under `output-reviews/<pillar-slug>/`.

Each pillar also has a full follow-up package to attach to the invitation:
- **`output-reviews/<pillar-slug>/WORKING_DOCUMENT.md`** — per-pillar pre-read: outputs inventory, strengths/weaknesses, what's worth preserving, continuation paths, funding, next steps, and SME questions.
- **[`output-reviews/FUNDING_LANDSCAPE.md`](output-reviews/FUNDING_LANDSCAPE.md)** — web-verified grant/capacity opportunities.
- **[`output-reviews/EMAIL_TEMPLATES.md`](output-reviews/EMAIL_TEMPLATES.md)** — reusable invite, follow-up, and handoff emails.
- **[`output-reviews/EXECUTIVE_SUMMARY.md`](output-reviews/EXECUTIVE_SUMMARY.md)** — cross-pillar synthesis with a 30/60/90-day plan.

Contacts for those meetings: [`POST_HACKATHON_CONTACTS.md`](POST_HACKATHON_CONTACTS.md).

---

## Directory Structure

```
ideas/                  Per-pillar idea reviews, transcripts, demos
outreach/               SME outreach emails and question pages
output-reviews/         SME Output Review plan and meeting notes
skills/                 Idea generation and review pipeline
RUBRIC.md               Judging rubric and award weights
PILLARS.md              The seven MAP pillars and problem statements
LIFECYCLE_RUBRIC.md     Innovation lifecycle scoring
CONTACTS.md             SME contact list
POST_HACKATHON_CONTACTS.md  Per-pillar post-hackathon meeting contacts
JUDGE_SHEET.md          Judge scoring template
```

---

## Pillar Research Repositories

Each pillar has its own dedicated research repository with foundational research, data inventories, and post-event analysis. These are separate GitHub repos under `hack4rva/`:

- [pillar-thriving-city-hall](https://github.com/hack4rva/pillar-thriving-city-hall)
- [pillar-thriving-neighborhoods](https://github.com/hack4rva/pillar-thriving-neighborhoods)
- [pillar-thriving-families](https://github.com/hack4rva/pillar-thriving-families)
- [pillar-thriving-economy](https://github.com/hack4rva/pillar-thriving-economy)
- [pillar-thriving-inclusive-communities](https://github.com/hack4rva/pillar-thriving-inclusive-communities)
- [pillar-thriving-built-environment](https://github.com/hack4rva/pillar-thriving-built-environment)
- [pillar-city-storytelling](https://github.com/hack4rva/pillar-city-storytelling)
