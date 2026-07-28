# Output Review Working Document — A Thriving & Sustainable Built Environment

**Pillar:** A Thriving & Sustainable Built Environment
**For:** The pillar working group and its partner subject-matter experts
**Use:** Attach to the Output Review invitation. A pre-read on what the hackathon produced, what is worth preserving, where promising work could go, and what we need to ask you.
**Companion:** [Seven Pillar Output Review Plan](../SEVEN_PILLAR_OUTPUT_REVIEW_PLAN.md) · [Funding Landscape](../FUNDING_LANDSCAPE.md)

### How to read this document
- **[KB]** — From the knowledge base (`ideas/thriving-built-environment/`, `roundtables/`, `POST_HACKATHON_CONTACTS.md`, `kickoff-emails/06-*`). Source of truth.
- **[Analysis]** — Our interpretation for discussion.
- **[Verify]** — Needs SME confirmation or external checking.

Survivability = 25-point Implementation Reality score. Roundtable MC/PA/MS are AI-persona evaluations, not real judging. **Note:** `SUMMARY.md` and roundtable files conflict for Snow Tier Compass, ADA Detour Publisher, RideShift, and Storefront Brief — flagged inline.

---

## 1. Pillar Overview

**Intent [KB]:** Make the physical city legible to the people who live in it — when cones appear, residents should be able to learn what a project is, who's responsible, and how long it will last; and DPW supervisors/residents should track services like snow removal (`PILLARS.md`).

**Central challenges surfaced by the hackathon [KB]:**
- **The DPW Fleet GPS wall** — vehicle telemetry (GPS, plow positions, zone completion) is not available, blocking every real-time fleet-tracking demo. Workaround: **zone-level pass/complete status**, not vehicle GPS, unblocks the resident use case.
- **Policy/planning data beats operational data** — the two Tier-S ideas (StreetLights, Snow Tier Compass) deliberately avoid GPS and use GeoHub/policy data.
- **Stale open data** — the Socrata Impact Map (`aq4i-4gpd`) hasn't updated since March 2023; GeoHub Plans of Development is ~4 years stale — limiting "unified lookup" promises.
- **A single GRTC MOU** would unblock the highest-value alerts (GRTC–Construction Conflict Detector + ADA Detour).

**SMEs / partners advising this pillar [KB, `POST_HACKATHON_CONTACTS.md`, `kickoff-emails/06-*`]:**
- **Tri-Part:** Dawn Oleksy (Energy Program Manager, Office of Sustainability) *(email confirm)*; Rob Jones (Executive Director, Groundwork RVA); Patrick Farley (Principal, Patrick Farley Architect).
- **VIP:** Daniel Klein (Sustainability Coordinator); Nathan Burrell (Groundwork RVA); Hunter Applewhite (Dominion Energy); Martha Shickle (PlanRVA); Shannon Orcutt & Justin Doyle (James River Association); Todd B. Waldo (Shockoe Institute); Richard Hankins (Partnership for Smarter Growth).

**Relevant data/research [KB]:** GeoHub ArcGIS (CIP/Development Tracker); Socrata street-sweeping `2dh8-bzzs` and Impact Map `aq4i-4gpd`; VDOT plow map/FeatureServer; GRTC GTFS + CARE zones; DPW snow-tier PDFs; existing outreach drafts in `outreach/emails/thriving-built-environment/`; external repo `github.com/hack4rva/pillar-thriving-built-environment`.

---

## 2. Problem Statements — Re-summarized

**PS1 — Infrastructure Project Visibility**
- *Practical [KB]:* Help residents find and understand transportation/infrastructure projects in their neighborhoods, with clear status and plain-language descriptions.
- *Blue-sky [KB, `NEW_IDEAS_BLUESKY.md`]:* Stop treating live GPS "dots on a map" as the only answer; raise honest uncertainty (staleness, City vs. VDOT jurisdiction) and text/list-first accessibility; create merchant- and leader-specific artifacts, not just generic resident maps.

**PS2 — Fleet Operations & Street Service Tracking**
- *Practical [KB]:* Improve how DPW supervisors and residents track services like snow removal and street cleaning in real time.
- *Blue-sky [KB]:* Replace unavailable live telemetry with **policy-grounded expectations** — snow-tier priority (P1/P2/P3), maintenance owner, and "where to look next" (including a VDOT handoff for state roads).

---

## 3. Inventory of Ideas & Prototypes

9 scored ideas (avg 16.7/25; 2 Tier S, 3 Tier A, 4 Tier B). Strongest first.

| Output | Source | Survivability | Roundtable | Maturity [Analysis] |
|--------|--------|---------------|------------|----------------------|
| StreetLights | Demo (Team Aurea / Angelika Aquiro) | **S · 21** | Strong — proceed (MC 85) | Functional PoC (real GeoHub data) |
| Snow Tier Compass | Bluesky | **S · 21** | SHIP (SUMMARY: KILL) (MC 88) | Research-proposal |
| What's On My Street? | NEW idea | A · 19 | SHIP w/ conditions (MC 92) | Research-proposal |
| Storefront Work-Window Brief | Bluesky | A · 19 | Conditional proceed (MC 82/90) | Research-proposal |
| GRTC–Construction Conflict Detector | NEW idea | A · 16 | Advance — pilot first (MC 92) | Research-proposal |
| ADA Detour Digital Publisher | NEW idea | B · 14 | High-equity pilot (SUMMARY: KILL) (MC 84) | Research-proposal |
| All Your Bass / Stay Informed | Demo (William Baxter) | B · 13 | Conditional strong (MC 72) | Prototype (synthetic telemetry) |
| Road Maintenance Fleet Tracker | Demo (team MISSING) | B · 13 | Conditional proceed (MC 67) | Prototype (synthetic) |
| RideShift RVA | Demo (Supply & Command Line) ⭐ Moonshot Award | B · 14 | Advance (SUMMARY: KILL) (MC 78) | Functional PoC (misaligned) |

*(Nova Foundry's project appears in contacts/kickoff but has no project files in the KB — [Verify].)*

**Detail on the outputs most worth the group's attention:**

- **StreetLights [KB]** — Address-first website pulling **live Richmond GeoHub** data with plain-English project cards, filters, and an interactive map; planned SMS notifications and community issue reporting. "Closest to a deployable solution in this pillar." Built by J.R. Tuggle High School juniors. *Weakness:* issue reports "go nowhere yet" (no backend); community upvoting risks becoming a shadow-311; no VDOT layer.
- **Snow Tier Compass [KB]** — Address → geocode → your P1/P2/P3 snow tier + jurisdiction (City vs. VDOT) + policy-based expectations, not live plows. Digitizes DPW snow-tier PDFs once into GeoJSON. *Weakness:* one-time digitization burden; a wrong polygon erodes trust; seasonal. *SUMMARY says KILL; roundtable says SHIP with DPW-authoritative data — reconcile.*
- **What's On My Street? [KB]** — Text-first address search returning a unified list of CIP/paving/VDOT/utility work within a radius; WCAG 2.2 AA list-first UI. Extends the StreetLights pattern. *Weakness:* stale Socrata Impact Map + PDF-only paving limit the "unified" promise.
- **GRTC–Construction Conflict Detector [KB]** — Nightly spatial join of construction geometry against GRTC stops/CARE zones → route alerts + proactive CARE-rider alerts before a trip. High Pillar-Award score. *Weakness:* cross-agency ownership (DPW + GRTC, 2/5); the highest-value CARE alerts are gated behind a GRTC MOU.
- **All Your Bass / Road Maintenance Fleet Tracker [KB]** — Dual resident/staff portals for street-cleaning + snow status. Both run on **synthetic plow telemetry** because of the DPW Fleet GPS wall; UI shells without a real data layer.
- **RideShift RVA ⭐ Moonshot Award [KB]** — Magic-link app for weekly mode-shift goals + rewards from local businesses (five real businesses signed in 36 hours), barrier reporting, and a Richmond Connects project embed. **Misaligned** — a behavior-change/rewards platform, not project visibility; barrier data has no City recipient.

---

## 4. Strengths & Weaknesses (strongest outputs)

**StreetLights (the standout)**
- *Compelling [KB]:* The only demo using real GeoHub data end-to-end; deployable; strong accessibility instincts; built by high-schoolers.
- *Weaknesses [KB]:* The community-reporting feature has no backend and risks duplicating 311; GeoHub freshness unverified; no VDOT jurisdiction layer. Proceed with scope discipline.

**Snow Tier Compass + What's On My Street? + Storefront Brief (the policy/GeoHub cluster)**
- *Compelling [KB]:* Highest-survivability approach in the pillar — they sidestep the GPS wall using policy/planning data; text/list-first accessibility; a merchant-specific artifact (Storefront Brief).
- *Weaknesses [KB]:* Dependent on one-time digitization (snow tiers) and on stale open data (Impact Map since 2023); a wrong polygon or a false "closure" printed on a merchant's door destroys trust.

**GRTC Conflict Detector + ADA Detour Publisher (the GRTC-MOU cluster)**
- *Compelling [KB]:* Highest equity value in the pillar; a single GRTC MOU would unblock both; proactive alerts to CARE/ADA riders are genuinely novel.
- *Weaknesses [KB]:* Cross-agency ownership gap; ADA detour data lives in EnerGov permit workflows (no API) requiring ongoing manual digitization; wrong-route liability is serious.

**Fleet trackers (All Your Bass, Road Maintenance) + RideShift**
- *Compelling [KB]:* RideShift is a polished, award-winning product with real business partnerships; the fleet trackers have sensible dual-portal designs.
- *Weaknesses [KB]:* Fleet trackers are blocked by the DPW Fleet GPS wall (synthetic data, no live deployment for one); RideShift solves a different problem than PS1 and has no City recipient for its barrier data.

---

## 5. What Is Actually Worth Preserving

| Preserve | Why [Analysis, grounded in KB] |
|----------|-------------------------------|
| **StreetLights (working GeoHub build + accessibility patterns)** | The pillar's most deployable artifact; a reusable address→GeoHub project-card pattern. |
| **The policy-over-telemetry insight** | The core lesson: ship policy/planning data (snow tiers, sweeping zones) instead of waiting for GPS. This reframes the whole pillar. |
| **The digitized snow-tier GeoJSON (once produced)** | A one-time conversion of DPW PDFs into reusable geodata benefits many tools. |
| **The DPW Fleet GPS wall + zone-status workaround** | A concrete, high-leverage requirement: zone-level pass/complete status would unblock resident-facing fleet tools. |
| **The GRTC-MOU insight** | Knowing one MOU unblocks both CARE and ADA alerting is a clear, actionable dependency. |
| **RideShift's local-business rewards network** | Five real business partnerships and a behavior-change loop worth re-homing (Sustainability/Economy), even if not PS1. |
| **Existing outreach drafts** (`outreach/emails/thriving-built-environment/`) | GIS/GeoHub and DPW-fleet SME questions already drafted — reuse them. |

---

## 6. Realistic Continuation Paths

**A. StreetLights → City GIS/Planning adoption (or civic pilot)**
- *Next [KB]:* Polish and publish; disable or partner-back the community-reporting feature; add a VDOT layer.
- *Who [KB]:* DPW/CIP transparency mandate; present to GIS/Planning for adoption; Team Aurea as builders. Partnership for Smarter Growth (Richard Hankins) is an existing outreach SME.
- *Resources:* GeoHub confirmation; a decision on reporting-feature ownership. *Funding:* mostly internal capacity, not grants.
- *Questions first:* Will GIS/Planning adopt and keep it current? Who owns any resident-reported issues?

**B. Snow Tier Compass + What's On My Street? → DPW-authoritative pilot**
- *Next [KB]:* DPW confirms snow-tier data; digitize once to GeoJSON; ship the address lookup extending StreetLights.
- *Who [KB]:* DPW Snow Operations / CIP.
- *Questions first:* Will DPW own and validate the snow-tier geodata? Can the Impact Map be refreshed?

**C. GRTC Conflict Detector + ADA Detour → single GRTC MOU + DPW SOP**
- *Next [KB]:* Pursue one GRTC MOU that unblocks CARE/ADA alerts; pilot with manual permit data; establish a DPW update SOP.
- *Who [KB]:* DPW + GRTC jointly; needs a champion for the intersection.
- *Questions first:* Will GRTC sign an MOU for CARE-zone/construction data? Who verifies detour routes to avoid liability?

**D. Resident fleet tracking → zone-status pivot (not GPS)**
- *Next [KB]:* Rebuild the resident view on zone-level pass/complete status (achievable) instead of vehicle GPS (blocked); keep staff analytics aspirational until GPS opens.
- *Who [KB]:* DPW Fleet Operations (use the existing `dpw-fleet-operations.md` outreach draft).

**E. RideShift → re-home to Sustainability/Economy, keep the rewards network**
- *Who [KB]:* Office of Sustainability (mode-shift champion, Dawn Oleksy) and/or a nonprofit/startup model; preserve the business-rewards partnerships.
- *Questions first:* Would Sustainability receive barrier data and champion mode-shift?

---

## 7. Funding & Capacity (see [Funding Landscape](../FUNDING_LANDSCAPE.md))

Most PS1/PS2 tools are **government-owned** (DPW/GIS/DPW Fleet), so the real lever is **internal capacity + a GRTC MOU**, not grants [Analysis].

| Opportunity | Fit | Note |
|-------------|-----|------|
| Office of Sustainability clean-energy grant (~$250K, re: Dawn Oleksy) | RideShift mode-shift / sustainability tie-in | [NAMED IN KB] — confirm scope/eligibility |
| GO Virginia | Regional transportation/infrastructure via PlanRVA/an intermediary | [VERIFIED] local-gov/nonprofit; match required |
| NSF CIVIC | VCU + City/GRTC construction-transit-conflict pilot | [VERIFIED] university-led; strong equity fit |
| CFGR — Community Vibrancy | A civic org hosting StreetLights/What's On My Street | [VERIFIED] |
| Groundwork RVA / PlanRVA / Dominion (in-kind) | Community infrastructure + regional data capacity | [KB] named pillar partners |

---

## 8. Recommended Next Steps

| Output | Recommendation [Analysis] | Rationale |
|--------|---------------------------|-----------|
| StreetLights | **Advance now** | Only real-data, deployable build; present to GIS/Planning |
| Snow Tier Compass + What's On My Street? | **Advance now** (DPW-authoritative) | Highest-survivability; needs DPW data ownership |
| GRTC Conflict Detector + ADA Detour | **Explore further** | Highest equity value; needs one GRTC MOU |
| Resident fleet tracking (zone-status pivot) | **Explore further** | Achievable without GPS |
| RideShift RVA | **Hand off / re-home** to Sustainability/Economy | Award-winning but PS1-misaligned; keep rewards network |
| Policy-over-telemetry insight; snow-tier GeoJSON; GPS-wall + GRTC-MOU requirements; outreach drafts | **Preserve** | Reusable assets/insights |
| Fleet trackers as GPS-dependent products | **Retire (as-is)** | Blocked until telemetry opens |

**Top 5 actions for the working group:**
1. Present StreetLights to City GIS/Planning/DPW for adoption and decide the reporting-feature owner.
2. Ask DPW whether they'll own and validate digitized snow-tier geodata and refresh the Impact Map.
3. Pursue a single GRTC MOU that unblocks CARE-zone/construction alerts (Conflict Detector + ADA Detour).
4. Re-home RideShift with the Office of Sustainability while preserving its business-rewards partnerships.
5. Reuse the existing GeoHub and DPW-fleet outreach drafts to structure the SME conversation.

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
7. **[Verify]** Would DPW share zone-level pass/complete status (not vehicle GPS) for street cleaning/snow — the workaround that unblocks resident tools?
8. Will DPW own and validate a one-time digitization of snow-tier polygons into geodata?
9. **[Verify]** Would GRTC sign an MOU to share CARE-zone/construction-conflict data for proactive rider alerts?
10. Will City GIS/Planning adopt and maintain StreetLights, and who handles resident-reported issues (avoiding a shadow-311)?
11. Can the Socrata Impact Map (`aq4i-4gpd`) and GeoHub Plans of Development be refreshed, or is a new pipeline needed?
12. Would the Office of Sustainability receive RideShift's barrier data and champion mode-shift?
