# Output Review Working Document — A Thriving Economy

**Pillar:** A Thriving Economy
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. A pre-read on what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — From the knowledge base (`ideas/thriving-economy/`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`). Source of truth.
- **[Analysis]** — Our interpretation for discussion.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability = 25-point Implementation Reality score. Roundtable MC/PA/MS are AI-persona evaluations, not real judging. **Note:** several `SUMMARY.md` verdicts conflict with the individual roundtable files here (e.g., Business Launch Wizard) — flagged inline.

---

## 1. Pillar Overview

**Intent [KB]:** Lower the barriers so more Richmond entrepreneurs and minority-owned businesses can participate — both public contracting and starting/registering a business feel inaccessible without insider experience (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **The B2GNow wall** — the OMBD vendor directory (MBE certifications, capabilities) has **no API**, blocking the idea with the strongest ownership fit (OMBD Proactive Match, 5/5). Workaround: a scheduled CSV export from OMBD.
- **Socrata is historical, not live** — City Contracts (`xqn7-jvv2`, monthly) and Payment Register (`5y73-enav`) are public but show **awarded** history; OpenGov has no bulk API for live solicitations, and eVA offers only a daily CSV.
- **No public API for business registration** — EnerGov and the RVA Business Portal have no API; the Business License Checklist PDF must be encoded by hand.
- **Recurring pillar misalignment** — several strong demos (CareerBridge, TradePath, You Get What You Give, iBuild) solve adjacent problems (workforce, B2B networking, permits) rather than the stated MBE/registration problems.

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`]:**
- **Tri-Part:** Pat Foster (Director, Office of Minority Business Development) *(email confirm)*; Floyd E. Miller II (President & CEO, Metropolitan Business League); Melody Joy Short (Short Consulting / Richmond Night Market).
- **VIP:** Sharon Ebert (DCAO Community Development — OMBD); Heather Lyne (1717 Collective / RVA Hacks organizer); Adam Woodward & April Palmer (UNMBA); Christopher Bowell & H. McElfish (Summit Human Capital); Charles Merritt (Buddy).

**Relevant data/research [KB]:** Socrata `xqn7-jvv2`/`5y73-enav`; OMBD/SBSD/BidNet/iSupplier vendor paths; Virginia SCC bulk data; `_shared-mbe-contracting/` research; external repo `github.com/hack4rva/pillar-thriving-economy`.

---

## 2. Problem Statements — Re-summarized

**PS1 — MBE Contracting Discovery**
- *Practical [KB]:* Help minority-owned businesses identify and understand City contracting opportunities that match their capabilities.
- *Blue-sky [KB, `NEW_IDEAS_BLUESKY.md`]:* Start from **proven purchasing history** — turn award history into a plain-English "receipt" for a trade so an owner knows the market is real *before* decoding live solicitations.

**PS2 — Small Business Navigation**
- *Practical [KB]:* Help first-time and home-based entrepreneurs understand what steps to take, in what order, to start and register a business in Richmond.
- *Blue-sky [KB]:* Optimize the **mid-journey change** (a "regulatory diff" of only what's new when a business pivots) instead of another full cold-start startup wizard.

---

## 3. Inventory of Ideas & Prototypes

10 scored ideas (avg 16.8/25; 1 Tier S, 5 Tier A, 4 Tier B). Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| Richmond Spend Mirror | Bluesky | **S · 23** | SHIP (MC 101) | Research-proposal |
| Vendor Onboarding Wizard | NEW idea | A · 20 | SHIP w/ conditions (MC 91) | Research-proposal |
| Richmond Contract Navigator | Demo (Team Silverlight / Mia Wan) | A · 19 | SHIP (MC 83) | Functional PoC |
| Richmond Business Launch Wizard | NEW idea | A · 18 | GO w/ conditions (SUMMARY: KILL) (MC 92) | Research-proposal |
| CareerBridge | Demo (River City Hackers / Jake Yesbeck) | A · 16 | REFINE (SUMMARY: KILL) (MC 65) | Functional PoC (misaligned) |
| Pivot Delta Map | Bluesky | A · 16 | SHIP (MC 76) | Concept |
| OMBD Proactive Match Dashboard | NEW idea | B · 15 | REFINE (SUMMARY: KILL) (MC 81) | Research-proposal (B2GNow-blocked) |
| You Get What You Give RVA | Demo (Sam Pritchard) | B · 15 | SHIP (MC 63) | Functional PoC (misaligned) |
| TradePath RVA | Demo (Michael Mitchell, Rob Newton) ⭐ Economy + Inclusive Awards | B · 15 | HOLD (MC 88) | Functional PoC |
| iBuild | Demo (David Vilarino) | B · 11 | KILL (MC 72) | Functional PoC (permits, not registration) |

**Detail on the outputs most worth the group's attention:**

- **Richmond Spend Mirror [KB]** — Enter a plain-language trade → NAICS/NIGP hints → query `xqn7-jvv2` → a narrative "receipt" of City spend (scale, how work was bought, incumbents, renewal cycles) + a checklist of channels to watch and questions for OMBD/APEX. Highest survivability in the pillar (#2 of 73 overall). Deliberately historical-first, permission-free. *Weakness:* discovery without a conversion loop; NAICS-only shipping fails the equity definition of done.
- **Vendor Onboarding Wizard [KB]** — An interactive 5-step path (BPOL → SWaM/MBE via SBSD → OMBD registration → BidNet → iSupplier) with documents, wait times, portal links, and "what to do while you wait." *Weakness:* systemic delays (SWaM ~60 days) are outside the tool's control; a rules engine can silently go stale.
- **Richmond Contract Navigator [KB]** — Working prototype: plain-language business description → AI matching to City contracts → "why it matched" + readiness checklists + glossary. Demoed end-to-end with a real test case. *Critical weakness:* active-vs-historical data unresolved (matches against awarded contracts); no staff dashboard; English-only; checklist hallucination risk.
- **OMBD Proactive Match Dashboard [KB]** — Staff-facing tool auto-matching registered MBE vendors to solicitations by commodity code and capacity, with one-click outreach and participation-gap reporting. **Best ownership fit in the pillar (OMBD, 5/5)** but **fully blocked by the B2GNow wall** (no API) and by Socrata being historical, not forward-looking.
- **TradePath RVA ⭐ Economy + Inclusive Communities Awards [KB]** — Mobile-first skilled-trades pathways + barrier assessment + a **Trade Pathway Revolving Loan Fund** with People's Advantage FCU ($50K committed + $5K city pilot); loans $500–$2,500, no credit score. **A real financial commitment and live site** — but a fundamental PS2 misalignment (no SCC/BPOL/CZC registration sequencing). Also holds the dual award (see Inclusive Communities working doc).

---

## 4. Strengths & Weaknesses (strongest outputs)

**Richmond Spend Mirror + Vendor Onboarding Wizard + Contract Navigator (the MBE-contracting cluster)**
- *Compelling [KB]:* Together they cover the MBE journey — see the market (Spend Mirror), get registered (Onboarding Wizard), find matches (Contract Navigator). Spend Mirror and Contract Navigator ride real public Socrata data; permission-free build path.
- *Weaknesses [KB]:* All are discovery/education tools that stop short of live solicitations and conversion; NAICS/commodity-code matching alone underserves equity goals; Contract Navigator must honestly label awarded-vs-open data.

**OMBD Proactive Match Dashboard**
- *Compelling [KB]:* Perfect mission fit (OMBD's proactive-matching mandate) — the one idea with 5/5 ownership.
- *Weakness [KB]:* The entire value proposition depends on B2GNow data that has no API. Only unblockable via an OMBD CSV export/MOU. Until then, it cannot function.

**TradePath / CareerBridge / You Get What You Give / iBuild (the adjacent cluster)**
- *Compelling [KB]:* TradePath has real money behind it (FCU) and a live site; You Get What You Give works on real SCC data; CareerBridge has a clean UX; iBuild is a working pre-permit wizard.
- *Shared weakness [KB]:* **Pillar misalignment.** None solves MBE contracting or business registration as stated — they address workforce/trades, B2B networking, and building permits. Scoring and continuation must be honest about which problem each actually solves.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **The MBE-journey trio pattern** (Spend Mirror → Onboarding Wizard → Contract Navigator) | A coherent, real-data, permission-free approach to the whole contracting funnel — the pillar's best asset. |
| **The B2GNow-export insight** | Knowing that a single OMBD CSV export unblocks the strongest-ownership idea is a concrete, high-leverage requirement. |
| **The NAICS/NIGP plain-language mapping table** | Hand-curated crosswalk usable by any of the contracting tools. |
| **TradePath's People's Advantage FCU revolving-loan model** | A real, replicable financing mechanism for barrier removal — valuable even outside the trades. |
| **The Business License Checklist rules encoding** (Launch Wizard / Pivot Delta) | Encoded startup/pivot dependencies (CZC before BPOL, SCC before EIN) reusable by any navigation tool or SBDC counselor. |

---

## 6. Realistic Continuation Paths

**A. Spend Mirror + Contract Navigator → OMBD-endorsed, intermediary-hosted MBE tools**
- *Next [Analysis]:* Ship Spend Mirror as a permission-free Socrata client; refine Contract Navigator to honestly label awarded-vs-open and add equity minimums.
- *Who [KB]:* OMBD as content champion; Metropolitan Business League / UNMBA / SBDC / SCORE to host and counsel; builders (Mia Wan / Team Silverlight) for Contract Navigator.
- *Resources:* Hosting; NAICS-curation time; a human bridge to APEX/OMBD. *Funding:* GO Virginia (via an intermediary), CFGR Economic Prosperity.
- *Questions first:* Will OMBD own the content and provide the human bridge? Can Contract Navigator show live solicitations?

**B. OMBD Proactive Match Dashboard → unblock via OMBD CSV export, then narrow MVP**
- *Next [KB]:* Request a scheduled (even monthly) B2GNow CSV export from OMBD; build the matching MVP after a Socrata audit.
- *Who [KB]:* OMBD (5/5 mission fit).
- *Questions first:* Will OMBD authorize a recurring export? Where does forward-looking solicitation data come from?

**C. Vendor Onboarding Wizard → OMBD/APEX-owned content tool**
- *Who [KB]:* OMBD as content owner; APEX Accelerator as the human bridge.
- *Questions first:* Who keeps the rules current, and will it avoid implying fake government submissions?

**D. Business Launch Wizard / Pivot Delta Map → DED / SBDC with a narrow scope**
- *Next [KB]:* Start with a few business types; no generative AI on regulatory content; add an LEP plan.
- *Who [KB]:* DED or a City project facilitator; SBDC/LISC as frontline users. *Note:* Pivot Delta has two conflicting definitions in the KB (regulatory diff vs. geographic map) — reconcile first.

**E. TradePath → reframe as workforce/Inclusive Communities, keep the loan fund**
- *Next [KB]:* Do not market as PS2-complete; extend or re-home under workforce/inclusion; preserve the FCU loan partnership.
- *Who [KB]:* Workforce actors (DED, OCWB, VEC, unions); People's Advantage FCU. See Inclusive Communities working doc for the dual-award handling.

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md))

| Opportunity | Fit | Note |
|-------------|-----|------|
| **GO Virginia** | An intermediary (MBL, SBDC, a PDC) carrying MBE/vendor or workforce tools | [VERIFIED] not for a single business; local-gov/nonprofit/college; match required |
| **CFGR — Economic Prosperity** | A CBO stewarding an MBE-access tool | [VERIFIED] equity-focused; CFGR service area |
| EDA Build to Scale | Entrepreneurship/scaling ecosystem | [NAMED IN KB] — confirm |
| Robins Foundation (Catchafire / Jumpstart) | Capacity for MBL/UNMBA/SBDC adopting a tool | [VERIFIED] in-kind + coaching |
| People's Advantage FCU (TradePath model) | Barrier-removal micro-loans | [KB] existing $50K commitment; replicable |
| NSF CIVIC | VCU + OMBD/intermediary MBE-matching pilot | [VERIFIED] university-led |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| Richmond Spend Mirror | **Advance now** | Highest survivability; real data; permission-free |
| Richmond Contract Navigator | **Advance now** (refined) | Working PoC; needs honest data labeling + owner |
| Vendor Onboarding Wizard | **Explore further** | High value; needs OMBD content owner |
| OMBD Proactive Match Dashboard | **Explore further** (unblock first) | Best ownership; needs B2GNow CSV export |
| Business Launch Wizard / Pivot Delta | **Explore further** | Needs narrow scope + DED/SBDC owner; reconcile Pivot Delta definitions |
| TradePath RVA | **Hand off / reframe** to workforce | Real assets; PS2-misaligned; keep loan fund |
| MBE-journey pattern; NAICS crosswalk; B2GNow-export insight; FCU loan model; checklist rules | **Preserve** | Reusable assets and insights |
| CareerBridge; You Get What You Give; iBuild (as PS1/PS2 products) | **Retire / re-home** | Solve adjacent, not stated, problems |

**Top 5 actions for the working group:**
1. Ask OMBD (Pat Foster / via Sharon Ebert) whether they'll authorize a recurring B2GNow CSV export and own contracting-tool content.
2. Ask Metropolitan Business League / UNMBA / SBDC whether one will host and counsel around Spend Mirror + Contract Navigator.
3. Confirm whether Contract Navigator can surface live solicitations, not just awarded history.
4. Decide TradePath's home (workforce/Inclusive Communities) while preserving the FCU loan partnership.
5. Explore a GO Virginia project through an eligible intermediary for MBE-access or workforce tooling.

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
7. **[Verify]** Will OMBD authorize a scheduled B2GNow CSV export (even monthly), which would unblock proactive MBE matching?
8. **[Verify]** Where can a tool get *live* solicitation data (OpenGov/eVA), not just awarded history?
9. Would MBL, UNMBA, SBDC, or SCORE host and counsel around the MBE-journey tools?
10. For business registration, who owns the answer across City/state (DED, Finance/BPOL, SCC), and would they maintain a rules engine?
11. Should TradePath live in workforce/Inclusive Communities, and how do we preserve the People's Advantage FCU loan fund?
12. What would make the MBE tools genuinely useful to a minority-owned firm without contracting experience?
