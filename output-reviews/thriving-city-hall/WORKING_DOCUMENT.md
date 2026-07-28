# Output Review Working Document — A Thriving City Hall

**Pillar:** A Thriving City Hall
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. This is a pre-read: what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — Drawn directly from the knowledge base (project READMEs, `lifecycle_review.md`, `IMPLEMENTATION_REALITY_REVIEW.md`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`). Source of truth.
- **[Analysis]** — Our interpretation/synthesis for discussion, not established fact.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability scores are the 25-point Implementation Reality score (`ideas/thriving-city-hall/IMPLEMENTATION_REALITY_REVIEW.md`). Roundtable verdicts/scores (MC = Mayor's Choice, PA = Pillar Award, MS = Moonshot) are AI-persona evaluations (`roundtables/SUMMARY.md`) — decision support, **not** real judging.

---

## 1. Pillar Overview

**Intent [KB]:** Make City services work better for residents who depend on them and staff who deliver them — cutting the "maze" of finding the right service, filing a 311 request, or making sense of procurement (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **The 311 / AvePoint wall** — RVA311 runs on AvePoint/Dynamics 365 with no confirmed public API, so tools cannot programmatically read or submit requests. Legacy Socrata 311 data covers only 2013–2015 (`IMPLEMENTATION_REALITY_REVIEW.md`).
- **The OnBase / RAPIDS wall** — Contract PDFs live in OnBase and Oracle RAPIDS with no public API, capping every AI-extraction procurement tool (`IMPLEMENTATION_REALITY_REVIEW.md`).
- **The open door: Socrata contracts pipeline** — City Contracts (`xqn7-jvv2`, 1,362 records, monthly, 0% missing expiration dates) and Payment Register (`5y73-enav`) are public and power the highest-scoring ideas with zero City IT dependency (`NEW_IDEAS.md`, `IMPLEMENTATION_REALITY_SYNTHESIS.md`).

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`]:**
- **Tri-Part Committee:** Letitia Shelton (Director of Finance, City of Richmond) *(email confirm)*; Hal Dowdy (President, HackRVA); James Burke (Co-Founder, South Shore Analytics).
- **VIP stakeholders:** Doug Gernat (IT Services Manager, DIT — AI/AR 2.13 gatekeeper); Matthew Slaats (Civic Innovation Manager); Mira Signer (Mayor's Press Secretary).
- **Directly relevant (Appendix C):** Peter Breil (Director of Citizen Service & Response — runs RVA311); Sarah Abubaker (4th District Council Member — RVA311 champion).

**Relevant data/research [KB]:** Socrata `xqn7-jvv2` and `5y73-enav`; rva.gov Services directory, RVA311 helpful numbers/CSR pages; MAP (Mayoral Action Plan) via AchieveIt; external pillar research repo `github.com/hack4rva/pillar-thriving-city-hall`.

---

## 2. Problem Statements — Re-summarized

**PS1 — Resident Service Navigation**
- *Practical framing [KB]:* Help residents quickly find the right City service or next step on rva.gov/RVA311 so requests route correctly the first time.
- *Blue-sky framing [KB, `NEW_IDEAS_BLUESKY.md`]:* Eliminate residents (and council staff) guessing categories or forwarding threads cold; create a trusted, citeable first-touch routing artifact at any entry point — including elected offices — that generic resident bots do not produce.

**PS2 — Procurement Risk & Opportunity Review**
- *Practical framing [KB]:* Help City staff identify valid, compliant contracts across City/state/federal sources with less manual PDF hunting.
- *Blue-sky framing [KB, `NEW_IDEAS_BLUESKY.md`]:* Stop opening PDFs to check "are we still authorized to pay?"; raise signal on **spend–authority misalignment**, not just expiry dates — a reconciliation lens (two-Socrata join + anomaly rules) the City does not currently ship.

---

## 3. Inventory of Ideas & Prototypes

Full pillar: 14 scored ideas (avg 17.3/25; 5 Tier S, 3 Tier A, 5 Tier B, 1 Tier C). Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| Contract Expiry Dashboard | NEW idea | **S · 24** | SHIP w/ conditions (MC 99) | Concept (not built) |
| Contract Expiry Alerts | NEW idea | **S · 22** | SHIP w/ conditions (MC 99) | Concept |
| Deterministic Service Wizard | NEW idea | **S · 21** | SHIP (MC 95) | Concept |
| City Budget Dashboard | Demo (Andre Tolleris) | **S · 21** | SHIP (MC 80) | Functional PoC (real data) |
| Contract–Payment Drift Scanner | Bluesky | **S · 21** | SHIP w/ conditions | Concept |
| Council Office Routing Memo | Bluesky | A · 19 | SHIP (MC 80) | Concept |
| MAP Tracker | Demo (Sera Davenport) | A · 19 | KILL | Prototype (real data) |
| Hey804 | Demo (Aidan Henn) | A · 16 | SHIP (MC 83) | Functional PoC |
| Mira | Demo (Daniel Rubio, Priyesh Jain) ⭐ Mayor's Choice | B · 15 | KILL | Functional PoC |
| CivicPulse AI | Demo (Baskaran Jeyarajan) | B · 14 | UNKNOWN | Prototype |
| Vendor Contract Mgmt (Open City) | Demo (Taksheel Shetty) | B · 13 | SHIP | Functional PoC (real Socrata) |
| RVA Contract Lens | Demo (Team Aether / Ankit Srivastava) | B · 11 | SHIP | Prototype |
| RVA Help | Demo (Hackstreet Boys / Joshua Philip) | B · 11 | SHIP | Functional PoC |
| Text 311 | Demo (Byrd Park Geese) ⭐ City Hall Award | C · 10 | KILL | Prototype |

**Detail on the outputs most worth the group's attention:**

- **Contract Expiry Dashboard / Alerts [KB]** — Sortable dashboard + weekly email digests of contract expirations from `xqn7-jvv2` (30/60/90/180/365-day windows, surge warnings, CSV export). *Users:* Procurement Department (32 FTE). *Dependencies:* Socrata only; static hosting; alerts need a seeded department-contact list ("doesn't exist as structured data"). *Maturity:* Not built at the hackathon — the strongest-scoring City Hall ideas were never demoed because the four procurement demos chased AI extraction instead.
- **Deterministic Service Wizard [KB]** — GOV.UK Smart Answers–style 3–6 question decision tree routing residents to the exact RVA311 form/department; version-controlled JSON taxonomy; embeddable in rva.gov Drupal. *Dependency:* 40–80 hours of domain-expert curation for a ~50–70-leaf taxonomy.
- **City Budget Dashboard [KB]** — Tableau Public dashboard of the General Fund (FY14–FY22) with drill-down and LLM pillar-mapping. *Built with real Richmond budget data* but flagged **misaligned** — it addresses fiscal transparency, not PS1/PS2 — and the data is 4+ years stale.
- **Mira ⭐ Mayor's Choice [KB]** — Azure Document Intelligence + Foundry RAG + Search; PDF upload → structured extraction, risk flags, AI chat; production-grade stack (~$200/mo). "Most Deployable," but no cross-registry compliance and the real-data claim needs verification; the PDF bottleneck is OnBase (no API).
- **Hey804 [KB]** — rva.gov embeddable widget: Claude classifies (does not answer) resident questions and routes to verified links; multilingual via Google Translate; voice input. Web-only (excludes cellular-only/no-home-internet residents); knowledge-base scope unverified.
- **Text 311 ⭐ City Hall Award [KB]** — SMS plain-language 311 intake; claims duplicate detection + direct RVA311 submission, but both "depend on API access to AvePoint/Dynamics 365, which has no confirmed public API." Only ~2 of ~50–70 categories demonstrated.

---

## 4. Strengths & Weaknesses (strongest outputs)

**Contract Expiry Dashboard / Alerts**
- *Compelling [KB]:* Highest survivability in the pillar; clean public data (0% missing expiration dates); clearest owner (Procurement, whose mandate is renewal tracking); shippable "in a weekend with zero permissions."
- *Untested / risks [KB]:* Never built. Alerts need an authorized department-contact list and an approved sending inbox. Possible overlap with OpenGov's internal CLM. *[Analysis]* Procurement leadership may resist public visibility into expiry clusters/placeholder contracts.

**City Budget Dashboard**
- *Compelling [KB]:* Real, working Tableau product on actual budget data — rare among demos.
- *Weaknesses [KB]:* Structurally addresses neither targeted problem statement; FY14–22 data is stale; no City stakeholder identified during the hackathon; "stale/forked truth without a committed owner/pipeline" is the fatal flaw.

**Mira / Vendor Contract Mgmt / RVA Contract Lens (the AI-extraction cluster)**
- *Compelling [KB]:* Mira and Vendor Contract Mgmt demonstrably use real Socrata data; Contract Lens is the most architecturally complete (addresses all three procurement jobs).
- *Shared weakness [KB]:* The value they claim (cross-source compliance, live federated data, PDF intelligence at scale) sits behind the **OnBase/RAPIDS wall** and unverified integration claims. Contract Lens is "a 6–12 month enterprise software project presented as a hackathon demo."

**Hey804 / Text 311 / RVA Help (the 311-navigation cluster)**
- *Compelling [KB]:* Hey804's classify-don't-generate design is safe; RVA Help has the strongest end-to-end UX and accessibility; all three take residents' plain language seriously.
- *Shared weakness [KB]:* The **311/AvePoint wall.** RVA Help built a parallel ticketing system (staff would check two systems); Text 311's core claims require an API that doesn't exist; all are web-only, excluding cellular-only (12.3%) and no-home-internet (9.7%) residents.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **The Socrata contracts pipeline pattern** (Expiry Dashboard/Alerts, Drift Scanner) | Highest-scoring, permission-free, real-data path in the pillar. This is the pillar's most valuable insight, independent of any single team. |
| **The Service Wizard taxonomy concept + JSON approach** | Even if never built, the deterministic decision-tree design and the ~50–70-leaf taxonomy scoping is reusable institutional knowledge for 311/CSR. |
| **Hey804's "classify, don't generate" safety pattern** | A defensible design principle for any City-facing AI, useful to DIT's AR 2.13 review regardless of Hey804's fate. |
| **City Budget Dashboard as a working artifact** | The Tableau build and pillar-mapping logic could be refreshed by Finance; the code/approach outlasts the stale data. |
| **The documented structural walls** (AvePoint, OnBase/RAPIDS) | The clearest ROI of the hackathon: the City now knows exactly which APIs would unlock a class of tools. Preserve as a procurement/DIT requirements note. |

---

## 6. Realistic Continuation Paths

**A. Contract Expiry Dashboard + Alerts → City department adoption (Procurement)**
- *What should happen next [Analysis]:* Build the weekend version off `xqn7-jvv2`; pilot alerts to a handful of willing department contacts.
- *Who could own it [KB]:* Procurement Department (Ownership 5/5). A civic-tech volunteer or HackRVA could build "outside, offer inside" on GitHub Pages without City permission.
- *Resources needed [Analysis]:* Static hosting; a maintained department-contact list; an approved sending inbox (DIT).
- *Questions first:* Does Procurement want public expiry visibility? Does OpenGov already send these alerts internally?

**B. Service Wizard → 311/CSR adoption**
- *Next [Analysis]:* Curate the initial taxonomy with CSR; embed a scoped pilot (top 10 request types) in rva.gov.
- *Who [KB]:* 311/CSR team (Peter Breil) — natural owner, but their mandate is operating AvePoint, not building web tools (Ownership 4/5).
- *Resources:* 40–80 hours of domain-expert curation; a named taxonomy steward to prevent drift.
- *Questions first:* Will CSR commit a curator? Can it live in the Drupal CMS?

**C. City Budget Dashboard → Finance / Budget & Strategic Planning refresh**
- *Next [Analysis]:* Finance decides whether to adopt and refresh to FY23–25.
- *Who [KB]:* Budget & Strategic Planning or Finance (Letitia Shelton is the Tri-Part finance lead).
- *Questions first:* Is there appetite to own a public budget-transparency product and a refresh pipeline?

**D. Procurement AI tools (Mira, Contract Lens, Vendor Mgmt) → archival + requirements input**
- *Next [Analysis]:* Do **not** pursue as products now. Capture them as evidence for a future OnBase/RAPIDS API business case.
- *Questions first:* Is there any executive appetite to fund OnBase API access? Absent that, these remain demos.

**E. Documented walls → DIT requirements note (archival with impact)**
- *Next [Analysis]:* Formalize the AvePoint and OnBase/RAPIDS access gaps as a one-page DIT/Procurement requirements memo.

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md) for full detail)

Most City Hall work is **government-owned**, so the real lever is **internal capacity + DIT/AR 2.13 review, not grants** [Analysis].

| Opportunity | Fit | Note |
|-------------|-----|------|
| Bloomberg Philanthropies — What Works Cities | City data/performance capacity | [NAMED IN KB] — confirm current programs |
| NSF CIVIC | A VCU/UofR + City team could pilot a resident-navigation or transparency tool | [VERIFIED] Stage 1 ≤ ~$75K → Stage 2 ≤ $1M; needs university lead |
| HackRVA / South Shore Analytics (in-kind) | Volunteer build/host of the Socrata dashboards | [KB] Both are Tri-Part partners with relevant capacity |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| Contract Expiry Dashboard + Alerts | **Advance now** | Highest survivability, clear owner, permission-free data |
| Deterministic Service Wizard | **Explore further** | High value but needs a committed CSR curator |
| City Budget Dashboard | **Hand off** (to Finance, if wanted) | Working artifact, needs owner + data refresh |
| Structural-walls note; Hey804 safety pattern; Service Wizard taxonomy | **Preserve** | Reusable insight independent of any team |
| Text 311; RVA Help parallel ticketing; the federated-claims parts of Contract Lens | **Retire (as products)** | Blocked by the AvePoint/OnBase walls or overstated integration |

**Top 5 actions for the working group:**
1. Ask Procurement (via Letitia Shelton) whether they'll pilot the Expiry Dashboard/Alerts and can provide a department-contact list.
2. Ask Peter Breil / CSR whether they'll commit a curator to a scoped Service Wizard and confirm the AvePoint API reality.
3. Ask DIT (Doug Gernat) about AR 2.13 review for any resident-facing AI and about the OnBase/RAPIDS API business case.
4. Offer the Socrata dashboards to HackRVA / South Shore Analytics as a low-lift civic build.
5. Turn the documented walls into a one-page DIT/Procurement requirements memo.

---

## 9. Questions for the SMEs

**Core (ask every pillar):**
1. What did we get right? What was genuinely useful?
2. What missed the mark or was less useful?
3. What context, data, lived experience, or institutional knowledge was missing?
4. Which one or two outputs, if any, deserve further attention?
5. Has anything changed since March that should alter our understanding?
6. Is there a realistic owner for any of this — and honestly, should any of it continue?

**Pillar-specific:**
7. **[Verify]** Does RVA311 (AvePoint/Dynamics 365) have any API path — read or write — we could use, now or planned?
8. **[Verify]** Is there any realistic path to an OnBase or RAPIDS API for contract documents?
9. Does Procurement want public visibility into contract-expiry clusters, or is that politically sensitive?
10. Does OpenGov already provide expiry alerts / CLM internally that would duplicate our dashboard idea?
11. Who could realistically own a resident-routing tool day-to-day — CSR, DIT, or a council-services function?
12. Would Finance adopt and maintain a public budget-transparency dashboard?
