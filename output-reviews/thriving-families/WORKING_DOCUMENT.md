# Output Review Working Document — Thriving Families

**Pillar:** Thriving Families
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. A pre-read on what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — From the knowledge base (`ideas/thriving-families/`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`). Source of truth.
- **[Analysis]** — Our interpretation for discussion.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability = 25-point Implementation Reality score. Roundtable MC/PA/MS are AI-persona evaluations, not real judging. **Note:** `SUMMARY.md` and individual roundtable files disagree on several verdicts here (e.g., First Job SMS Kit, GRTC Shift-Fit Scout, Unboxed) — flagged inline.

---

## 1. Pillar Overview

**Intent [KB]:** Close information gaps for the families who need it most — a clear path to a first job for youth, and shared, consistent data across the fragmented maternal-health ecosystem (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **PS2 (maternal data) is the strong side** — all three S-tier ideas are maternal-health data tools. Data is public but scattered across 6+ portals; the core problem is definitional discipline and shared truth, not more dashboards.
- **PS1 (youth employment) has structural walls** — no machine-readable program directory, no institutional job-board operator, and a two-sided marketplace cold-start problem.
- **Digital equity** — 9.7% of relevant households lack internet subscriptions; broadband-only tools exclude the intended teens.
- **Data corruption** — one Row-32 submission is unrecoverable (`moov atom not found`); cannot be scored.

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`]:**
- **Tri-Part / VIP:** Eva Colen (Director, Office of Children and Families); Dearsley Vernon (VP Programs, Communities in Schools of Richmond); Jenna Pagano (Pagano Wellness Clinic); Amy Popovich (DCAO Human Services); Jacqueline Hale (Early Childhood Specialist, OCF — originated the RVA People Data ask); Taikein Cooper (Richmond Ed Fund); Angela Patton (CEO, Girls for a Change); Bridget Cochran (VDH — maternal/child data); Sidney Edwards (YMCA of Greater Richmond); Sean Miller (Boys & Girls Clubs — *verify chapter*).

**Relevant data/research [KB]:** VDH MCH Indicators, Census/ACS, VDOE, CDC WONDER/PLACES, March of Dimes; HUD; GRTC GTFS; DOLI/VAeECS youth-labor rules; `_shared-maternal-health/` and `_shared-youth-employment/` JTBD + pain-point research; external repo `github.com/hack4rva/pillar-thriving-families`.

---

## 2. Problem Statements — Re-summarized

**PS1 — Youth Employment Pathways**
- *Practical [KB]:* Give Richmond youth one clear place to explore summer jobs, internships, and first-job guidance — and help employers understand what hiring youth requires.
- *Blue-sky [KB, `NEW_IDEAS_BLUESKY.md`]:* Stop making teens shop every program before solving the real failure points — commute/legal-hours feasibility and employer compliance fear; create low-literacy, SMS/offline, and transit-aware guardrails.

**PS2 — Maternal Health Data Coordination**
- *Practical [KB]:* Reduce duplicated data analysis across agencies/nonprofits so the maternal-health ecosystem operates from shared, consistent metrics.
- *Blue-sky [KB]:* Create real-time definitional mediation at the moment coalition trust breaks — force one definition, lock vintage/geography, render one citeable comparison — instead of more indicators.

---

## 3. Inventory of Ideas & Prototypes

11 scored ideas (avg 17.8/25; 3 Tier S, 2 Tier A, 4 Tier B, 1 Tier C) + 1 corrupted. Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| RVA People Data | Demo (Sarang Shibu) | **S · 21** | Ship & convene stewardship (MC 99) | Functional PoC / near-deployable |
| Grant Pack Builder | NEW idea | **S · 21** | SHIP w/ conditions (MC 95) | Concept / research-proposal |
| Maternal Metric Lock-In | Bluesky | **S · 21** | SHIP w/ conditions (MC 88) | Research-proposal |
| GRTC Shift-Fit Scout | Bluesky | A · 20 | GO w/ conditions (SUMMARY: KILL) (MC 89) | Research-proposal |
| First Job SMS Kit | NEW idea | A · 18 | Pilot-strong (SUMMARY: KILL) (MC 96) | Research-proposal |
| Richmond Youth Hub | NEW idea | B · 14 | SHIP (MC 92) | Research-proposal |
| Unboxed RVA | Demo (Toria Edmonds-Howell + team) ⭐ Families Award | B · 12 | Pilot w/ guardrails (SUMMARY: KILL) (MC 94) | Prototype |
| Stepwise | Demo (Nana & Gabriel) | B · 12 | Split MVP (MC 76) | Functional PoC |
| RVA Works | Demo (Eco Warriors / Parthav) | B · 12 | Partner-first wedge (MC 72) | Prototype |
| Multi-Pillar AI Platform | Demo (Subhash Krishnamurthy) | C · 7 | Extract narrow pilots (MC 66) | Prototype |
| Unknown (Row 32) | Demo — corrupted | N/A | N/A | Unrecoverable |

**Detail on the outputs most worth the group's attention:**

- **RVA People Data [KB]** — Unified public-health/equity portal: 173 verified indicators from 7 official sources, race-disaggregated by default, Virginia-benchmarked, custom chart builder (internal data only, no hallucination), downloadable data packs, an MCP connector, and a GitHub Actions annual refresh. **Live** at richmond-people-data.vercel.app. Originating ask attributed to Jackie Hale (OCF). *Gaps:* definitional locking undemonstrated; no governance model; suppression handling not shown; RHHD/RCHD validation blocked (no SME email sent).
- **Grant Pack Builder [KB]** — Select a topic + comparison frame + race disaggregation → a formatted, cited PDF fact sheet (5–10 indicators, methodology notes, suppression/provisional caveats) with templates for MCHB Title V, MIECHV, Healthy Start. Rank #1 combined among NEW ideas. *Risk:* tract-level suppression can yield empty tables; orphan risk without a coalition steward.
- **Maternal Metric Lock-In [KB]** — A browser "meeting mode" that forces a definition pick (42-day vs. 365-day vs. MMRC-style), locks vintage/geography, and renders one citeable comparison; hard-blocks incompatible mixes. Governance-first — "empty without partner agreement."
- **Unboxed RVA ⭐ Families Award [KB]** — Two-sided youth **project** marketplace (paid gigs, not internships) with an "RIA" AI assistant, built in 48 hours; includes a 17-year-old RPS student as platform builder. *Gaps:* no VA labor-law compliance engine; VAeECS not addressed; employment classification undefined; COPPA/VCDPA unaddressed.
- **First Job SMS Kit [KB]** — SMS keyword flow ("JOB") delivering a document checklist, employer/guardian scripts, an age-based VA labor guide, and the three nearest program offices by ZIP; sub-150KB web fallback. Directly targets the digital-equity gap. *SUMMARY says KILL but the roundtable file says "Pilot-strong" — reconcile.*
- **GRTC Shift-Fit Scout [KB]** — Post-offer feasibility: address + shift-end + school/summer → static GTFS + DOLI hour rules → green/yellow/red "can this teen legally get home?" card. *No City department owns the transit-youth intersection (Ownership 2/5).*

---

## 4. Strengths & Weaknesses (strongest outputs)

**RVA People Data (the anchor)**
- *Compelling [KB]:* A live, real-data product with 173 indicators, race-disaggregation by default, and a working connector — far beyond most hackathon output; directly answers a City ask (Jackie Hale).
- *Weaknesses [KB]:* No governance model or definitional lock demonstrated; suppression handling unproven; the natural owner (RHHD/RCHD) does not maintain web apps and was never validated. *Verdict: ship and convene stewardship.*

**Grant Pack Builder + Maternal Metric Lock-In (the coalition-tools pair)**
- *Compelling [KB]:* Highest-scoring PS2 concepts; both are client-light, cite sources rigorously, and target real coalition pain (grant-writing time; definitional conflict).
- *Weaknesses [KB]:* Both are "empty without partner agreement" — they need a coalition steward and shared definitions, not just code. Suppression can break Grant Pack tables.

**Unboxed / Stepwise / RVA Works (the youth-employment cluster)**
- *Compelling [KB]:* Unboxed is a full two-sided build with youth co-creation; Stepwise closes an end-to-end age-tiered loop with real infrastructure; RVA Works bundles a First Job Kit + compliance checker + transit.
- *Shared weaknesses [KB]:* Synthetic listings; no real employer supply (cold-start); no VA labor-law compliance engine or VAeECS integration; "no City department operates two-sided marketplaces." OCWB could endorse, not run.

**Multi-Pillar AI Platform**
- *Weaknesses [KB]:* Spans all 7 pillars ("no single department can own it"), thin on the Families side, minor PII without a privacy framework. Extract narrow pilots at most.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **RVA People Data (the live product + 173-indicator dataset + connector)** | The single most valuable, near-deployable output in the pillar; answers a real City ask. |
| **Grant Pack Builder templates + Maternal Metric Lock-In definitional logic** | Encodes hard-won definitional discipline (42- vs 365-day, suppression, NVSS 2018 break) that any coalition can reuse. |
| **The `_shared-youth-employment` and `_shared-maternal-health` research** | JTBDs, 11–12 pain points each, and the digital-equity finding — durable regardless of any app. |
| **RVA Works' First Job Kit content + Stepwise's age-tiered/consent flow** | The compliance-accurate content and the parental-consent state machine are reusable even if the apps aren't. |
| **The corrupted-submission lesson** | Document the Row-32 loss and the source-of-truth (original Drive) so it's recoverable and not repeated. |

---

## 6. Realistic Continuation Paths

**A. RVA People Data → RHHD/RCHD-endorsed data commons with a tech steward**
- *Next [Analysis]:* Convene RHHD + the maternal-health coalition; validate indicators; add a governance + definitional-lock layer.
- *Who [KB]:* RHHD/RCHD as authority (Bridget Cochran/VDH as standards partner); a tech partner or DIT for maintenance; Sarang Shibu as builder.
- *Resources:* Hosting + maintenance; validation staff time. *Funding:* VNPC Community Fund (coalition-stewarded), CFGR Health & Wellness, NSF CIVIC (VCU + RHHD).
- *Questions first:* Will RHHD validate and co-steward? Who maintains the pipeline after the annual refresh?

**B. Grant Pack Builder + Maternal Metric Lock-In → coalition-owned tools**
- *Next [Analysis]:* Pair with a coalition steward (Urban Baby Beginnings, Birth in Color RVA, Richmond Healthy Start); pilot in a live coalition meeting.
- *Who [KB]:* Maternal-health coalition chair + RHHD epi; builders TBD (both are concepts).
- *Questions first:* Which org will own the tool and convene definition agreement?

**C. First Job SMS Kit / RVA Works First Job Kit → embed in a named youth program**
- *Next [KB]:* Extract RVA Works' First Job Kit content into the SMS channel (documented, not built) and run it inside an existing program's outreach.
- *Who [KB]:* OCF/OCWB (Youth Works RVA); Communities in Schools; Boys & Girls Clubs; Girls for a Change; needs a vendor/DIT for SMS (TCPA/AR 2.13).
- *Questions first:* Which program will own outreach and DOLI-accurate content with human escalation?

**D. Unboxed / Stepwise → pilot with guardrails under a workforce partner**
- *Next [KB]:* Add a VA labor-law compliance engine + VAeECS; secure real employer supply; define employment classification.
- *Who [KB]:* OCWB endorsement; ChamberRVA for employer distribution; Toria Edmonds-Howell / builders.
- *Questions first:* Who solves the employer cold-start? Who owns labor-law compliance?

**E. GRTC Shift-Fit Scout → hybrid workforce + GRTC + external maintainer**
- *Questions first:* Would GRTC confirm GTFS use and would a youth program adopt it?

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md))

| Opportunity | Fit | Note |
|-------------|-----|------|
| **VNPC Community Fund** | A coalition partner stewarding a maternal-data tool | [VERIFIED] up to $7,500; must address an MMRT recommendation; community-driven |
| **CFGR — Community Impact (Health & Wellness)** | Maternal-health coalition work | [VERIFIED] equity-focused; CFGR service area |
| **Robins Foundation — SPARK + capacity** | Early-childhood/OCF-aligned work; capacity for a small CBO | [VERIFIED] SPARK from $25K; Catchafire/Jumpstart in-kind |
| MCHB Title V / HRSA MIECHV / Healthy Start | Grant Pack Builder's own templates | [NAMED IN KB] — federal maternal/child health |
| NSF CIVIC | VCU/UofR + RHHD maternal-data commons pilot | [VERIFIED] university-led; ≤ $1M Stage 2 |
| CFGR — Educational Success | Youth-employment program tools | [VERIFIED] |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| RVA People Data | **Advance now** (with stewardship) | Live, real-data, answers a City ask; needs governance |
| Grant Pack Builder / Maternal Metric Lock-In | **Explore further** | High value; require a coalition steward + definition agreement |
| First Job SMS Kit (embedded) | **Explore further** | Best digital-equity fit; needs a program owner (reconcile KILL/Pilot conflict) |
| Unboxed / Stepwise | **Hand off** to a workforce partner (piloted) | Real builds; blocked on employer supply + compliance |
| Shared research; First Job Kit content; consent flows; definitional logic | **Preserve** | Durable, reusable assets |
| Multi-Pillar AI Platform; RVA Works & Unboxed as standalone products | **Retire / extract pilots** | No owner; cold-start; compliance gaps |
| Row-32 corrupted submission | **Preserve the recovery note** | Document source of truth |

**Top 5 actions for the working group:**
1. Ask RHHD/VDH (Bridget Cochran) and the maternal-health coalition whether they'll validate and co-steward RVA People Data.
2. Identify one coalition org to own Grant Pack Builder / Maternal Metric Lock-In and convene definition agreement.
3. Ask OCF/OCWB (Eva Colen) and a youth program which will own First-Job content + SMS outreach.
4. Ask ChamberRVA / OCWB how to solve employer supply before advancing any youth marketplace.
5. Explore a VNPC or CFGR Health & Wellness grant with a maternal-health CBO.

---

## 9. Questions for the SMEs

**Core:**
1. What did we get right / what was useful?
2. What missed the mark?
3. What context, data, lived experience, or institutional knowledge was missing?
4. Which one or two outputs deserve further attention?
5. What has changed since March?
6. Is there a realistic owner — and should any of this continue?

**Pillar-specific:**
7. **[Verify]** Would RHHD/RCHD (and VDH) validate and help govern a shared maternal-health data portal, and who would maintain it?
8. What definitions/vintages must a maternal-metrics tool lock to be trusted in your meetings?
9. Which coalition org could realistically own the grant-fact-sheet or metric-lock tool?
10. For youth employment, who could credibly supply real employer listings and own labor-law compliance (DOLI/VAeECS)?
11. Which existing youth program would embed a first-job SMS/offline kit, and what would make it usable for teens without broadband?
12. **[Verify]** Can we recover the corrupted Row-32 submission from the original Drive source?
