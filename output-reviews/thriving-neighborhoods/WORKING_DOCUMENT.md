# Output Review Working Document — Thriving Neighborhoods

**Pillar:** Thriving Neighborhoods
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. A pre-read on what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — From the knowledge base (project files, `ideas/thriving-neighborhoods/IMPLEMENTATION_REALITY_REVIEW.md`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`). Source of truth.
- **[Analysis]** — Our interpretation for discussion.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability = 25-point Implementation Reality score. Roundtable MC/PA/MS are AI-persona evaluations, not real judging.

---

## 1. Pillar Overview

**Intent [KB]:** Give residents earlier, clearer visibility into what's happening on their block — development proposals are public but buried in Legistar agendas and council packets that require insider knowledge (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **Legistar is the open door** — a maintained, documented, auth-free API with real Richmond data. Two S-tier ideas ride it.
- **The EnerGov wall** — permit/affordable-housing program data (AHTEP) sits in closed EnerGov with no public API, blocking full compliance automation.
- **Equity gap** — 59% of affected residents are renters excluded from the 150-ft mailed-notice model; most tools are English-only and web-only.
- **A strong accelerator** — the 2026 City Auditor report **OCA 2026-07** on affordable-housing compliance; the administration concurred with all eight recommendations, and Ordinance 2026-045 is cited.

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`]:**
- **Tri-Part:** Merrick Malone (Director, Housing & Community Development) *(email confirm)*; Dr. Mae Worthey-Thomas (CEO, Maggie Walker Community Land Trust); Zac Frederick (Founder & CEO, Crescent Development).
- **VIP:** Sharon Ebert (DCAO Community Development); Chris McNamara (Virginia Housing); Claire Jordan (CoStar); Martha Shickle (Executive Director, PlanRVA); Annika Schunn (HOME of Virginia); Woody Rogers & Kathryn Thompson (Partnership for Housing Affordability).

**Relevant data/research [KB]:** Legistar Web API (`webapi.legistar.com/v1/richmondva/`); Richmond GeoHub parcels/Development Tracker; HUD NHPD, LIHTC, Income Limits/FMR; OCA 2026-07; external repo `github.com/hack4rva/pillar-thriving-neighborhoods`.

---

## 2. Problem Statements — Re-summarized

**PS1 — Neighborhood Development Discovery**
- *Practical [KB]:* Make it easier for residents to find and understand development proposals near them so they can engage earlier.
- *Blue-sky [KB, `NEW_IDEAS_BLUESKY.md`]:* Stop relying on 150-ft owner mail and 100+ page PDFs; create SMS/low-literacy, renter-visible channels and cross-system keys (parcel + Legistar + HUD), and measure who is being missed.

**PS2 — Affordable Housing Compliance Monitoring**
- *Practical [KB]:* Help City staff track whether publicly funded affordable housing stays affordable over time.
- *Blue-sky [KB]:* Make public obligations auditable and tenant-visible before exemptions lapse; eliminate analyst-only ownership of subsidy questions.

---

## 3. Inventory of Ideas & Prototypes

9 effective unique ideas (after removing a duplicate and a misaligned entry). Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| HUD Rent-Cap Auto-Validator | NEW idea | **S · 22** | KILL (MC 89) | Research-proposal |
| Site-Sign Case Number Text-Back | Bluesky | **S · 21** | SHIP w/ conditions (MC 87) | Research-proposal |
| Participation Analytics Dashboard | NEW idea | A · 20 | UNKNOWN (MC 93) | Research-proposal |
| Subsidy & Covenant Snapshot | Bluesky | A · 20 | KILL (MC 90) | Research-proposal |
| Renter-Aware Notification System | NEW idea | A · 17 | SHIP (MC 98) | Research-proposal |
| RVA Development Tracker | Demo (Edwin Huertas, Shockoe) | A · 17 | KILL (MC 80) | Functional PoC |
| RVA Plotlines | Demo (Morgan Stuart) | A · 17 | KILL (MC 75) | Prototype |
| SIMBY | Demo (Team Singlestone / Luke Rabin) ⭐ Neighborhoods Award | B · 15 | SHIP (MC 76) | Functional PoC |
| Affordable Housing Compliance Dashboard | Demo (Corey Samuel + team) | B · 14 | SHIP (MC 78) | Functional PoC (likely synthetic data) |
| RVA Transformers | Demo (Jayakanthan Narayan) | B · 14 † | SHIP | Functional PoC (pillar-misaligned) |

**Detail on the outputs most worth the group's attention:**

- **SIMBY ⭐ Neighborhoods Award [KB]** — Two-sided app: a Planning view (nearby projects with status, dates, plain-language summaries in English/Spanish/Arabic) + a Requests view (drop a pin, write in any language, upvote; seeded from Richmond 300). Live on Vercel. *Documented failure mode:* "the planning view's data source is never identified"; sign-up is required before viewing; ZIP codes are coarser than Civic Association boundaries.
- **RVA Development Tracker [KB]** — Address search combining GeoHub Development Tracker + Legistar records with AI plain-language summaries; "most technically complete demo," built in an afternoon, no account required. *Weakness:* GeoHub Plans of Development last updated June 2022 (~4 years stale); English/web/pull-only; bus factor 1.
- **RVA Plotlines [KB]** — 23,000+ Legistar records geocoded across 143 neighborhoods with an AI chatbot. Real technical achievement; click-through detail was broken at demo time; shows "what happened but not when to act."
- **HUD Rent-Cap Auto-Validator [KB]** — Enter unit data → HUD AMI/FMR limits → flag rent-cap violations. Highest survivability in the pillar (#4 of 73 overall). *Fatal flaw if mishandled:* presenting HUD FMR as a binding cap without RRHA's payment standard.
- **Site-Sign Case Number Text-Back [KB]** — Text the case number from a zoning sign → SMS reply with matter title, next hearing date, Legistar link. Buildable "in a weekend with zero City cooperation"; needs a champion to pay the phone bill and keep sign templates updated.
- **Affordable Housing Compliance Dashboard [KB]** — Staff dashboard with compliance risk scoring and alert workflow. Functional-looking, but "almost certainly runs on synthetic or manually constructed demo data"; real data is locked in EnerGov; does not reference OCA 2026-07.

---

## 4. Strengths & Weaknesses (strongest outputs)

**SIMBY (award winner)**
- *Compelling [KB]:* Genuinely two-sided (discovery + resident requests); real multilingual support built in; a deployed product residents can use.
- *Weaknesses [KB]:* Planning-view data provenance undefined; login-before-view friction; coarse geography; a documented product schism between its research and its build. *Recommendation is conditional pilot/merge, not standalone production.*

**RVA Development Tracker & RVA Plotlines (the Legistar cluster)**
- *Compelling [KB]:* Both prove the Legistar-open-data thesis with real Richmond records; Dev Tracker fuses GeoHub + Legistar cleanly.
- *Shared weaknesses [KB]:* Stale GeoHub layer; English/web/pull-only equity gap; single-maintainer fragility; no institutional adoption path ("PDR would benefit but hasn't asked for it").

**HUD Rent-Cap Validator & Subsidy/Covenant Snapshot (the compliance cluster)**
- *Compelling [KB]:* Highest-scoring PS2 ideas; ride public HUD/federal data; directly responsive to OCA 2026-07.
- *Weaknesses [KB]:* Accuracy/authority risk (FMR ≠ binding cap; RRHA is the accountable owner); the local program crosswalk can't be fully automated from public sources (AHTF in Legistar PDFs, AHTEP in closed EnerGov).

**Affordable Housing Compliance Dashboard**
- *Compelling [KB]:* Directly targets the audited compliance gap; sensible staff-workflow design.
- *Weaknesses [KB]:* Data provenance unanswered; no AHTF/AHTEP/EAHP program specificity; no export/trend data for Ordinance 2026-045.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **The Legistar open-data pipeline** (Plotlines, Dev Tracker, Site-Sign) | The pillar's most valuable, permission-free asset; 23k+ records already geocoded once. |
| **SIMBY's multilingual, two-sided UX** | Real English/Spanish/Arabic implementation and a resident-request pattern worth reusing even if the app is merged/retired. |
| **HUD rent-cap calculation logic + the RRHA caveat** | The correct-but-hard compliance math, plus the documented insight that RRHA (not the City) owns the binding standard. |
| **The OCA 2026-07 alignment** | Knowing the audit and Ordinance 2026-045 exist — and that the administration concurred — is the strongest continuation lever in the pillar. |
| **The renter-exclusion finding (59%)** | A durable equity insight that should shape any future notification policy, tool or not. |

---

## 6. Realistic Continuation Paths

**A. Site-Sign Text-Back → civic-tech stewardship + City Clerk/PDR blessing**
- *Next [Analysis]:* Build the weekend Legistar-backed SMS prototype; pilot on a handful of active cases.
- *Who [KB]:* Code for RVA or a civic org to host; City Clerk or PDR to bless and keep sign templates current.
- *Resources:* ~$0.008/SMS (Twilio); 10DLC/TCPA compliance for scale; someone to pay the phone bill.
- *Questions first:* Will PDR/Clerk add case numbers to sign templates and endorse it?

**B. HUD Rent-Cap Validator + Subsidy Snapshot → HCD tool and/or legal-aid public lookup**
- *Next [Analysis]:* Ship the federal-data "Pattern A" lookup first; validate binding caps only with RRHA.
- *Who [KB]:* HCD (mandate via OCA 2026-07); Central Virginia Legal Aid Society named as an immediate user of address-level lookups; RRHA for payment-standard accuracy.
- *Resources:* Virginia Housing Community Engagement grant (below); analyst time for the curated local crosswalk.
- *Questions first:* Will RRHA validate caps? Will HCD adopt the workflow change (PDF-to-Excel → CSV-upload-to-validator)?

**C. SIMBY → pilot under a housing/planning partner, merged with Dev Tracker/Legistar data**
- *Next [Analysis]:* Resolve the planning-view data source (GeoHub Development Tracker + Legistar); drop login-before-view.
- *Who [KB]:* PDR for the planning view; a community-engagement partner for requests; Singlestone as the builder. PlanRVA runs a Regional Development Tracker worth coordinating with.
- *Questions first:* Would PDR or PlanRVA host the data feed? Is Singlestone willing to continue?

**D. Renter-Aware Notifications → policy + data initiative (not a SaaS)**
- *Next [KB]:* Treat as ordinance + PDR workflow + EnerGov partnership — a tool "cannot bind the City to send mail."
- *Who [KB]:* PDR + community engagement; distribution via Richmond Tenants Union, Union Hill / Church Hill Civic Associations.

**E. Dev Tracker / Plotlines → university or civic-tech stewardship**
- *Who [KB]:* VCU or Code for RVA to host and maintain; PDR as beneficiary.

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md))

| Opportunity | Fit | Note |
|-------------|-----|------|
| **Virginia Housing — Community Impact / Community Engagement Planning** | Renter-notification, subsidy transparency, development-discovery with community-engagement framing | [VERIFIED] up to $50K; VA nonprofit/local-gov/quasi-gov, 3+ yrs ops; rolling |
| CFGR — Community Impact (Community Vibrancy) | A CBO stewarding a resident-facing discovery/compliance tool | [VERIFIED] equity-focused; CFGR service area; GuideStar Silver |
| HUD Choice Neighborhoods | Neighborhood revitalization tie-ins | [NAMED IN KB] — confirm |
| City AHTF / CDBG / HOME | HCD-owned compliance work | [NAMED IN KB] — via HCD |
| NSF CIVIC | A VCU + City/CBO team piloting a Legistar civic-voice or compliance tool | [VERIFIED] university-led |
| Robins Foundation (Catchafire / Jumpstart) | Capacity for a small housing CBO adopting a tool | [VERIFIED] in-kind + coaching |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| HUD Rent-Cap Validator (Pattern A) + Subsidy Snapshot | **Advance now** (federal-data slice) | Highest survivability; rides OCA 2026-07; legal-aid demand exists |
| Site-Sign Text-Back | **Advance now** (as a civic pilot) | Weekend build, zero City dependency, needs only a blessing |
| SIMBY | **Explore further** | Award winner; needs data source + owner resolved |
| RVA Development Tracker / Plotlines | **Hand off** to VCU / Code for RVA | Working, but no institutional owner |
| Renter-Aware Notifications | **Explore further** (as policy) | High value; requires ordinance + PDR, not a product |
| Legistar pipeline; SIMBY multilingual UX; 59% renter finding; OCA 2026-07 alignment | **Preserve** | Reusable assets and insights |
| Affordable Housing Compliance Dashboard (as-is); RVA Transformers (this pillar) | **Retire / re-home** | Synthetic data / pillar-misaligned |

**Top 5 actions for the working group:**
1. Ask HCD (Merrick Malone) whether they'll own a compliance lookup aligned to OCA 2026-07, and connect to RRHA for binding-cap validation.
2. Ask PDR / City Clerk whether they'll add case numbers to sign templates and bless a Site-Sign pilot.
3. Ask PlanRVA (Martha Shickle) and Singlestone about coordinating SIMBY / Dev Tracker with the regional tracker.
4. Explore a Virginia Housing Community Engagement Planning grant with a housing CBO for renter-notification work.
5. Offer Plotlines/Dev Tracker to VCU or Code for RVA for stewardship.

---

## 9. Questions for the SMEs

**Core:**
1. What did we get right / what was useful?
2. What missed the mark?
3. What context, data, lived experience, or institutional knowledge was missing?
4. Which one or two outputs deserve further attention?
5. What has changed since March (e.g., OCA 2026-07 implementation)?
6. Is there a realistic owner — and should any of this continue?

**Pillar-specific:**
7. **[Verify]** For affordable-housing compliance, who is the accountable owner of the *binding* rent cap — HCD, RRHA, or both — and would they validate a tool's outputs?
8. **[Verify]** Is any AHTEP/permit data reachable outside EnerGov, or is FOIA/partnership the only path?
9. Given OCA 2026-07 and Ordinance 2026-045, what would a genuinely useful compliance tool need to show?
10. Would PDR/City Clerk support a site-sign case-number channel and maintain sign templates?
11. How should renters be reached given the 59% exclusion — door-hangers, SMS, occupant mail, civic-association distribution?
12. Would PlanRVA or PDR host a canonical development-discovery data feed that SIMBY/Dev Tracker could share?
