# Output Review Working Document — A City That Tells Its Stories

**Pillar:** A City That Tells Its Stories
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. A pre-read on what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — From the knowledge base (`ideas/city-storytelling/`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`, `CONTACTS.md`, `kickoff-emails/07-*`). Source of truth.
- **[Analysis]** — Our interpretation for discussion.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability = 25-point Implementation Reality score. Roundtable MC/PA/MS are AI-persona evaluations, not real judging. **Note:** `SUMMARY.md` marks Weekend Culture SMS as KILL despite high scores and an "advance" roundtable file — flagged inline.

---

## 1. Pillar Overview

**Intent [KB]:** Aggregate Richmond's arts/cultural events into one discoverable place (from existing sources), and give residents a trusted, accessible way to share lived experience so community narratives inform City decisions and are preserved (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **CultureWorks is the kingmaker for PS1** — every viable arts-discovery idea depends on CultureWorks/Localist as the structured data source; there is no public alternative. **Yet there is no named CultureWorks contact in the KB** (`CONTACTS.md` Priority #4; outreach draft shows `[CONTACT NEEDED]`).
- **PS2 lacks a data corpus** — resident stories don't exist as structured data. The one exception is Public Comment Atlas, which reuses Legistar public comments.
- **Read vs. write split** — "read" ideas (reuse existing data: Atlas, Weekend SMS, Vecina, Fulton) score A/B; "write" ideas (create new story archives) score B/C because they require creating data that doesn't exist.
- **Pillar-lowest implementation average (15.2)** — "Storytelling lags because PS2 requires creating data that doesn't exist."

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`, `CONTACTS.md`, `kickoff-emails/07-*`]:**
- **Civic leaders / SME:** Dr. Sylvio Lynch III (Secretary, History & Culture Commission / PDR); Enjoli Moon (Founder, Afrikana Film Festival / The JXN Project); Hannah Ayers (Director/Co-Owner, Field Studio).
- **VIP / partners:** Mira Signer (Mayor's Press Secretary); Meg Hughes (The Valentine); Christian Markow (Lost Office); Todd B. Waldo (Shockoe Institute); Chaya Braxton (Office of Strategic Communications).
- **Priority partner with NO named contact [Verify]:** **CultureWorks** — unlocks Vecina, Weekend Culture SMS, and What's On RVA.

**Relevant data/research [KB]:** CultureWorks/Localist (ICS/RSS/JSON, <1 req/s, permission recommended — no published TOS); Legistar public API; GeoHub neighborhoods (148); VCU Scholars Compass (Fulton oral histories); `_shared-arts-discovery/` research; external repo `github.com/hack4rva/pillar-city-storytelling`.

---

## 2. Problem Statements — Re-summarized

**PS1 — Arts & Cultural Event Discovery**
- *Practical [KB]:* Aggregate Richmond's arts/cultural events into one discoverable place, pulling from existing sources rather than requiring new content creation.
- *Blue-sky [KB, `NEW_IDEAS_BLUESKY.md`]:* Eliminate "download our app" and English-/web-only discovery; create SMS/print as first-class surfaces and freshness/equity visibility for who is represented.

**PS2 — Resident Stories as Civic Insight**
- *Practical [KB]:* Give residents a trusted, accessible way to share lived experience so community narratives inform City decisions and are preserved.
- *Blue-sky [KB]:* Create a "what we heard → what changed" loop and reuse testimony already in the democratic record (Legistar) instead of building a new story portal each cycle.

---

## 3. Inventory of Ideas & Prototypes

10 ideas (pillar avg 15.2/25). Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| Public Comment Atlas | Bluesky | A · 20 | SHIP w/ conditions (MC 81) | Research-proposal |
| Weekend Culture SMS | Bluesky | A · 20 | Advance (SUMMARY: KILL) (MC 91) | Research-proposal |
| Vecina (submitted "Vicino") | Demo (Kshiteej Herode / see naming) | A · 19 | SHIP w/ conditions (MC 80) | Functional PoC (live CultureWorks) |
| Fulton Oral History Map | Demo (Team Temporary) | A · 18 | SHIP w/ conditions (MC 85) | Functional PoC |
| What's On RVA | Demo (Tejesh Annavarapu + team) | B · 15 | Partner-aligned pilot (MC 78) | Functional PoC (data source unverified) |
| Planning Commission Story Feed | NEW idea | B · 14 | SHIP w/ conditions (MC 78) | Research-proposal |
| ExploreRVA | Demo (Subhash Jaini) | B · 12 | SHIP w/ conditions (MC 78) | Concept (spoken-word pitch) |
| Community Story Pop-Up Kit | NEW idea | C · 10 | SHIP w/ conditions (MC 83) | Concept |
| Richmond Stories Online (Neighborhood Remembered) | Demo (Daniel Blackin, Andrey Karpov) ⭐ Storytelling Award | C · 10 | SHIP w/ conditions (MC 80) | Concept (pitch deck, live domain) |
| Displacement Memory Archive | NEW idea | C · 9 | SHIP w/ conditions (MC 87) | Research-proposal |

**Detail on the outputs most worth the group's attention:**

- **Vecina [KB]** — Neighborhood-first arts/events discovery pulling **live CultureWorks** data (478 exhibits, 252 music, 93 theatre in the demo) with time/type/neighborhood filters and embedded maps. **Working prototype deployed on Vercel with live data** — the strongest real PS1 build. *Weakness:* single-source gaps; CultureWorks access not formalized; no price filter or equity features. (Naming: repo "Vecina" vs. submission "Vicino"; builder listed as Kshiteej Herode in contacts, Shatij Haroud & Harshit Kohale in IDEA — [Verify].)
- **Fulton Oral History Map [KB]** — Working interactive map of the Fulton Oral History Project (VCU Scholars Compass, The Valentine copyright): geotagged quotes, filters, click-to-reveal. Real interaction demonstrated. *Weakness:* single neighborhood; no contribution path; copyright clearance needed; doesn't yet address "inform City decisions."
- **Public Comment Atlas [KB]** — Map/table of Legistar public comments + eComments joined to GeoHub neighborhoods, so civic voice is searchable by place — the only PS2 idea with a real, existing data source. *Weakness:* matter→neighborhood geocoding isn't API-native (fragile join table); PPGIS bias/privacy.
- **Weekend Culture SMS [KB]** — Opt-in Thursday SMS with a curated weekend arts list + light web view; prioritizes fine-arts/neighborhood events over nightlife. "Trivially demoable." *Weakness:* needs a formalized CultureWorks partnership; TCPA/10DLC compliance. *SUMMARY says KILL despite high scores and an "advance" roundtable — reconcile.*
- **Richmond Stories Online ⭐ Storytelling Award [KB]** — "Digital sanctuary"/living archive concept with The Valentine; **live domain, but the demo is a pitch deck, not a product** — no working software, no consent framework, no architecture.
- **Displacement Memory Archive / Community Story Pop-Up Kit [KB]** — Time-bound oral-history collection (Gilpin/Creighton/Mosby via RRHA touchpoints) and a portable offline recording kit at trusted anchors. High civic value, lowest survivability — they require creating a story corpus and dedicated staff/hardware.

---

## 4. Strengths & Weaknesses (strongest outputs)

**Vecina + Weekend Culture SMS + What's On RVA (the arts-discovery cluster)**
- *Compelling [KB]:* Vecina is a live, real-CultureWorks build; Weekend SMS reaches lower-broadband ZIPs; all take neighborhood equity seriously.
- *Shared weakness [KB]:* **All depend on CultureWorks/Localist, and the partnership is not formalized (no named contact).** What's On RVA's data source is unverified; none has a supply-side submission or freshness mechanism.

**Public Comment Atlas (the PS2 exception)**
- *Compelling [KB]:* The only PS2 idea grounded in real, existing data (Legistar) — reuses testimony already in the record.
- *Weakness [KB]:* Fragile matter→neighborhood join; privacy/PPGIS-bias considerations; plausible owner (City Clerk/Planning) has no mandate to build advocate research tools.

**Fulton Oral History Map (the working heritage build)**
- *Compelling [KB]:* A genuinely working, interactive oral-history map on real archival material.
- *Weakness [KB]:* One neighborhood; copyright clearance with The Valentine/VCU; no contribution path or decision loop; digital-only excludes elders.

**Richmond Stories Online + Displacement Archive + Pop-Up Kit (the write/create cluster)**
- *Compelling [KB]:* The highest civic ambition — preserving displacement memory and living narrative; the award winner sits here.
- *Shared weakness [KB]:* They require creating data that doesn't exist, plus consent frameworks, dedicated staff, and (for the Kit) hardware logistics. Richmond Stories showed no working software.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **Vecina (working CultureWorks integration)** | The only live, real-data PS1 build — a reusable neighborhood-discovery pattern. |
| **The CultureWorks dependency insight + the partnership gap** | The single most important pillar fact: PS1 is impossible without CultureWorks, and we still have no contact. Preserve as the #1 action. |
| **Fulton Oral History Map (working geotagged archive)** | A reusable oral-history mapping pattern on cleared archival material. |
| **Public Comment Atlas concept (Legistar → neighborhood)** | The one credible way to do PS2 with existing data. |
| **The `_shared-arts-discovery` research** | 12+ uncoordinated channels, CultureWorks' broken JSON-LD SEO, equity-of-representation findings — durable. |
| **Displacement/heritage partnerships** (Valentine, VCU Libraries, JXN Project, LoV, UofR DSL) | The relationships and archival sources matter more than any one prototype. |

---

## 6. Realistic Continuation Paths

**A. Vecina + Weekend Culture SMS → CultureWorks partnership + Arts/Culture blessing**
- *Next [KB]:* **First, secure a named CultureWorks contact and formalize data access** (via RVA Hacks organizers Michael Kolbe / Ford Prior). Then advance Vecina; pilot Weekend SMS with TCPA compliance.
- *Who [KB]:* CultureWorks as data steward; Arts & Culture Office / a nonprofit to endorse/host; Vecina builders.
- *Resources:* Formalized CultureWorks feed; SMS costs/compliance.
- *Questions first:* Will CultureWorks grant sustained data access and a point of contact?

**B. Public Comment Atlas → City Clerk/Planning-blessed civic tool**
- *Next [Analysis]:* Weekend Legistar + GeoHub pilot with a semi-automated join and privacy review.
- *Who [KB]:* City Clerk or Planning to bless; a civic-tech steward to build/host (neither has a build mandate).
- *Questions first:* Would Planning use neighborhood-indexed comments in packets? Who addresses privacy?

**C. Fulton Oral History Map → Valentine/VCU stewardship + expansion**
- *Next [KB]:* Clear copyright with The Valentine/VCU; add a contribution path; explore expansion beyond Fulton.
- *Who [KB]:* The Valentine or VCU Libraries (not a City department). *Funding:* Virginia Humanities (oral history explicitly eligible).
- *Questions first:* Will The Valentine/VCU host and clear rights?

**D. Displacement Memory Archive / Pop-Up Kit → funded, partner-led oral-history project**
- *Next [KB]:* Pursue as a grant-funded, time-bound project with a heritage partner and RRHA relocation touchpoints; start with a StoryMap slice.
- *Who [KB]:* The JXN Project, The Valentine, VCU/UofR, Library of Virginia; RRHA for relocation access. *Funding:* Virginia Humanities Major Grant; NEH/Mellon (confirm).
- *Questions first:* Which heritage org will lead, and can RRHA provide relocation touchpoints and consent pathways?

**E. Richmond Stories Online → reconcile with heritage partners or archive as concept**
- *Next [Analysis]:* Given it's a pitch (no software), decide whether The Valentine/JXN Project want to shape a real build, or preserve the vision + domain as documentation.

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md))

| Opportunity | Fit | Note |
|-------------|-----|------|
| **Virginia Humanities — Major / Opportunity / Community Action** | Fulton map, Displacement Archive, Pop-Up Kit, Richmond Stories — **oral history explicitly eligible** | [VERIFIED] Major $5–15K (18 mo, LOI); Opportunity ≤ $5K; Community Action ≤ $1,500 (rolling) |
| NEH; Mellon Foundation | Larger displacement/memory preservation | [UNVERIFIED] — confirm |
| Virginia Commission for the Arts | Arts programming/discovery | [UNVERIFIED] — confirm |
| CFGR — Community Vibrancy | A cultural nonprofit hosting a discovery/heritage tool | [VERIFIED] |
| NSF CIVIC | VCU + City civic-voice (Public Comment Atlas) pilot | [VERIFIED] university-led |
| Robins Foundation (Catchafire / Jumpstart) | Capacity for a small arts/heritage nonprofit | [VERIFIED] in-kind + coaching |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| Vecina | **Advance now** (after CultureWorks deal) | Only live PS1 build; blocked only by the partnership |
| Weekend Culture SMS | **Explore further** | High reach; needs CultureWorks + TCPA (reconcile KILL verdict) |
| Public Comment Atlas | **Explore further** | Only credible PS2-with-real-data path |
| Fulton Oral History Map | **Hand off** to Valentine/VCU | Working; needs archival owner + rights |
| Displacement Archive / Pop-Up Kit | **Explore further** (grant-funded, partner-led) | High civic value; needs funding + steward |
| Richmond Stories Online (award winner) | **Preserve / reconcile** | Compelling vision but no software; decide with heritage partners |
| CultureWorks insight; Vecina integration; `_shared-arts-discovery` research; heritage partnerships | **Preserve** | Reusable assets/relationships |
| What's On RVA; ExploreRVA (as standalone products) | **Retire / re-home** | Unverified data / concept-only |

**Top 5 actions for the working group:**
1. **Get a named CultureWorks contact and formalize data access** (via Michael Kolbe / Ford Prior) — the unlock for all PS1 work.
2. Ask The Valentine (Meg Hughes) / VCU Libraries whether they'll steward and expand the Fulton map (rights + hosting).
3. Ask City Clerk/Planning (via Sylvio Lynch III) whether neighborhood-indexed public comments would be used, and address privacy.
4. Explore a Virginia Humanities grant with a heritage partner (JXN Project/Valentine) for displacement memory work.
5. Decide with heritage partners whether Richmond Stories Online becomes a real build or a preserved concept.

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
7. **[Verify]** Who is the right contact at CultureWorks, and would they grant sustained data access for event discovery (Vecina, Weekend SMS)?
8. Would The Valentine / VCU Libraries host and expand the Fulton oral-history map, and clear the necessary rights?
9. Would Planning/City Clerk actually use neighborhood-indexed public comments in decision packets, and how should privacy be handled?
10. For displacement memory, which heritage org (JXN Project, Valentine, LoV) would lead, and can RRHA provide relocation touchpoints and consent pathways?
11. Is there appetite to make Richmond Stories Online a real, consent-safe build, or should we preserve it as a documented vision?
12. What would make an arts-discovery tool equitable across East End, Northside, and Southside, not just broadband-rich audiences?
