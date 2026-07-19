# Executive Summary — Cross-Pillar Output Review

**Scope:** A synthesis across all seven pillar [working documents](./) — what's strongest, where the clearest paths to value are, what recurs across pillars, and a 30/60/90-day plan.
**Created:** July 19, 2026
**Companions:** [Seven Pillar Output Review Plan](./SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](./FUNDING_LANDSCAPE.md) · [Email Templates](./EMAIL_TEMPLATES.md)

> Grounding: every project, score, and partner below is from the knowledge base; interpretation is tagged **[Analysis]** and open items **[Verify]**. Survivability = 25-point Implementation Reality score; roundtable scores are AI-persona evaluations, not real judging.

---

## 1. The strongest outputs across all pillars

**Already built with real data (rare — protect these):**
| Output | Pillar | Survivability | Status |
|--------|--------|---------------|--------|
| RVA People Data | Families | S · 21 | **Live**, 173 real indicators + connector |
| StreetLights | Built Environment | S · 21 | Real live GeoHub data; most deployable in pillar |
| City Budget Dashboard | City Hall | S · 21 | Real Tableau build (but misaligned + stale data) |
| Vecina | City Storytelling | A · 19 | **Live** CultureWorks integration |
| Richmond Contract Navigator | Economy | A · 19 | Working PoC on real Socrata data |
| Fulton Oral History Map | City Storytelling | A · 18 | Working interactive archive |
| SIMBY ⭐ | Neighborhoods | B · 15 | Live, real multilingual UX |

**Highest-survivability concepts (not built, but permission-free and shippable):**
| Output | Pillar | Survivability |
|--------|--------|---------------|
| Contract Expiry Dashboard / Alerts | City Hall | S · 24 / S · 22 |
| Richmond Spend Mirror | Economy | S · 23 |
| Core Eligibility Pack Builder | Inclusive Communities | S · 22 |
| Cross-Agency Handoff Memo | Inclusive Communities | S · 22 |
| HUD Rent-Cap Validator | Neighborhoods | S · 22 |
| Snow Tier Compass | Built Environment | S · 21 |
| Public Comment Atlas / Weekend Culture SMS | City Storytelling | A · 20 |

---

## 2. Clearest paths to value [Analysis]

These have both a high-survivability output **and** a plausible owner already named in the KB:

1. **Contract Expiry Dashboard + Alerts → Procurement** — highest survivability in the whole event; Socrata-only; Procurement owns renewal tracking (5/5).
2. **Richmond Spend Mirror + Contract Navigator → OMBD + an MBE intermediary** (Metropolitan Business League / SBDC) — real data, permission-free, covers the MBE journey.
3. **RVA People Data → RHHD/VDH + the maternal-health coalition** — live product answering a real City ask (Jackie Hale).
4. **Core Eligibility Pack Builder + Cross-Agency Handoff Memo → OAR / Homeward / Virginia Career Works** — top-scoring, privacy-first, and OAR Richmond is already a state-funded reentry grantee.
5. **HUD Rent-Cap (Pattern A) + Subsidy Snapshot → HCD + Central Virginia Legal Aid** — rides the 2026 audit (OCA 2026-07) the administration has already accepted.
6. **StreetLights → City GIS/Planning/DPW** — the one real-data build in Built Environment; polish and publish.
7. **Vecina → CultureWorks partnership** — the only thing standing between a live PS1 build and adoption is a data agreement.

---

## 3. Worth preserving even from retired projects [Analysis]

Value that outlives the specific prototype:
- **Documented "no-API walls"** (below) — the clearest ROI of the hackathon: a precise map of which integrations would unlock whole classes of tools.
- **The client-side / zero-server privacy pattern** (Inclusive Communities) — a reusable design principle for surveillance-wary users.
- **Curation assets:** the NAICS/NIGP crosswalk (Economy), the Service Wizard taxonomy (City Hall), trilingual intake templates (Inclusive Communities), the digitized snow-tier GeoJSON (Built Environment).
- **Research corpora:** every pillar's `_shared-*` JTBD/pain-point research and the equity findings (59% renter exclusion; 9.7% no home internet; East End/Northside/Southside representation gaps).
- **Real financing model:** TradePath's People's Advantage FCU revolving loan fund.
- **Relationships:** heritage partners (The Valentine, VCU Libraries, JXN Project), housing partners (PHA, Maggie Walker CLT), and the maternal-health coalition matter more than any one demo.

---

## 4. Recurring cross-pillar problems [Analysis, grounded in KB]

**A. The "no-API walls" block the highest-ownership ideas.** In pillar after pillar, the tool with the best organizational owner is blocked behind a closed system:
| Wall | Blocks | Owner-side workaround (from KB) |
|------|--------|----------------------------------|
| AvePoint / Dynamics 365 (RVA311) | Text 311, RVA Help | No public API; link to forms/phone instead |
| OnBase / Oracle RAPIDS (contracts) | Mira, CivicPulse, Contract Lens | No API; use Socrata + push for API business case |
| B2GNow (OMBD vendors) | OMBD Proactive Match (best 5/5 ownership) | **Request a scheduled CSV export from OMBD** |
| EnerGov (permits/AHTEP) | Housing compliance, ADA Detour, iBuild | FOIA/partnership; manual digitization |
| Help1RVA (service directory) | 804Me, WhatsApp bot, RVA Helps | Paid API → manual curation |
| DPW Fleet GPS | All Your Bass, Fleet Tracker | **Zone-level pass/complete status, not GPS** |

**B. The open doors are consistent.** The best ideas ride the same handful of public sources: **Socrata** (contracts/payments), **Legistar** (agendas/comments), **GeoHub** (parcels/CIP), **HUD/Census** (housing/demographics), **GTFS** (transit).

**C. Ownership vacuum.** Most tools were built by individuals or student teams with no organizational home; several "will decay when the team graduates."

**D. Digital equity.** Web-only, English-only tools recur as a weakness; SMS/print/offline/multilingual recur as the fix.

**E. Stale data + AI governance.** Multiple flagship datasets are years stale (budget FY14–22, GeoHub 2022, Impact Map 2023), and any City-facing AI needs DIT/AR 2.13 review.

---

## 5. Recurring partners (invite across multiple reviews) [KB]

| Partner | Relevant pillars |
|---------|------------------|
| **PlanRVA** (Martha Shickle) | Neighborhoods, Built Environment |
| **GRTC** | Families, Inclusive Communities, Built Environment |
| **VCU / Code for RVA** (stewardship) | City Hall, Neighborhoods, Storytelling |
| **Sharon Ebert** (DCAO Community Development) | Neighborhoods, Economy, Built Environment |
| **Amy Popovich** (DCAO Human Services) | Families, Inclusive Communities |
| **The Valentine / The JXN Project / Shockoe Institute** | Storytelling (Shockoe also Built Env) |
| **DIT** (AR 2.13 AI review) | All AI-enabled outputs |
| **Michael Kolbe / Ford Prior** (RVA Hacks organizers) | Cross-cutting intro paths (incl. CultureWorks) |
| **Robins Foundation / CFGR** (capacity + grants) | Cross-cutting funders |

---

## 6. Strongest funding opportunities [VERIFIED — see Funding Landscape]

| Funder | Best use | Why it stands out |
|--------|----------|-------------------|
| **NSF CIVIC** | Any VCU/UofR + City/CBO pilot | Up to $1M Stage 2; the only path that funds a real, evaluated pilot at scale |
| **Virginia Housing — Community Impact** | Neighborhoods renter/compliance work | Up to $50K; rolling; clear VA-nonprofit fit |
| **Virginia Humanities** | Storytelling oral-history/heritage | Oral history explicitly eligible; three tiers incl. rolling $1,500 |
| **VNPC Community Fund** | Maternal-data stewardship | Purpose-built for community maternal/infant health |
| **GO Virginia** | Economy / Built Environment via an intermediary | Regional economic development at scale (needs intermediary + match) |
| **Robins Foundation** | Capacity for any small CBO adopting a tool | Free skilled-volunteer + fundraising coaching — directly fixes the "no tech capacity" gap |
| **CFGR** | Cross-cutting CBO stewardship | Local, equity-focused, four focus areas covering most pillars |

---

## 7. Potential combined initiatives [Analysis]

Rather than 70+ separate projects, the strongest work clusters into a few pipelines that share data sources and owners:

1. **Procurement + MBE Transparency Suite** — City Hall Contract Expiry Dashboard/Alerts/Drift Scanner + Economy Spend Mirror + Contract Navigator. One data spine (Socrata `xqn7-jvv2` + `5y73-enav`), two owners (Procurement + OMBD), highest combined survivability in the event.
2. **Legistar Civic-Data Pipeline** — Neighborhoods Site-Sign / Plotlines / Dev Tracker + Storytelling Public Comment Atlas. One steward (Code for RVA / VCU), one API.
3. **GeoHub Infrastructure Lookup** — StreetLights + What's On My Street + Snow Tier Compass (Built Environment), one address→GeoHub pattern.
4. **Client-Side PDF / Privacy Bundle** — Inclusive Communities Eligibility Pack + Handoff Memo + Families Grant Pack Builder. Same zero-server PDF tech; a shared open-source toolkit.
5. **GRTC Transit Overlay** — Families Shift-Fit Scout + Built Environment Conflict Detector + ADA Detour. One GRTC MOU / GTFS library unblocks all three.
6. **Maternal-Health Data Commons** — RVA People Data + Grant Pack Builder + Maternal Metric Lock-In, stewarded by RHHD + the coalition.

---

## 8. 30 / 60 / 90-Day Action Plan [Analysis]

**Days 0–30 — Convene and confirm.**
- Schedule and hold the seven one-hour Output Reviews using the [shared agenda](./SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) and per-pillar working docs.
- Confirm all *(confirm)*-flagged emails in `POST_HACKATHON_CONTACTS.md`; resolve the 804Me and Vecina identity/naming ambiguities.
- **Unblock the two cheapest high-value dependencies:** get a named CultureWorks contact (via Kolbe/Prior) and ask OMBD about a scheduled B2GNow CSV export.
- Present StreetLights to City GIS/Planning/DPW.

**Days 31–60 — Advance the clear wins and find owners.**
- Advance the "clearest paths to value" (§2): build the Socrata contract dashboards; advance Vecina if the CultureWorks deal lands; pilot the Eligibility Pack + Handoff Memo with two willing agencies; ship the HUD Rent-Cap Pattern-A lookup.
- Confirm owners in writing for each continuing project; retire or archive the rest (record what's worth preserving per §3).
- Draft grant LOIs where an owner exists: Virginia Housing (Neighborhoods), Virginia Humanities (Storytelling), VNPC/CFGR (Families).
- Publish knowledge-base corrections from SME feedback (Email B outputs).

**Days 61–90 — Stand up the combined initiatives.**
- Formalize 2–3 of the combined initiatives (§7) with named owners and data agreements (start with the Procurement/MBE suite and the Legistar pipeline).
- Submit the grant applications drafted in the prior phase; pursue the one GRTC MOU that unblocks the transit overlay.
- Offer Robins Foundation capacity support to whichever CBOs took on tools.
- Write a short close-out: what continued, who owns it, what was preserved, and what was retired — and fold it back into the knowledge base.

---

## 9. The honest bottom line [Analysis]

Most of the 70+ outputs should **not** continue — and that's the correct outcome. The value of the hackathon is concentrated in: a handful of live, real-data builds worth protecting; roughly a dozen high-survivability, permission-free concepts that a real owner could ship; a precise map of the integration walls the City would need to open; and a set of research findings, curation assets, and partner relationships that outlast any prototype. The Output Reviews exist to separate those few from the many — with the people who know the domain in the room.
