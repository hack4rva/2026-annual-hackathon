# Roundtable (Condensed): Roadway Repairs Along Route

**Initiated:** 2026-04-21
**Slug:** `roadway-repairs-along-route`
**Pillar:** A Thriving and Sustainable Built Environment
**Problem Statement:** PS1 — Infrastructure Project Visibility
**Source:** Demo (late Devpost submission; no xlsx human panel scoring)
**Contributor:** Christian Schick (solo)
**Sources:** `ideas/thriving-built-environment/roadway-repairs-along-route/IDEA.md`, public repo `github.com/Abandon-Schick/CIP_plus_routing`, live prototype `ci-pplusrouting--abandon-schick.replit.app`, `RICHMOND_TECH_STACK_2026.md`, pillar research INDEX

## Input materials

| File | Status |
|------|--------|
| IDEA.md | Authored from Devpost write-up + upstream repo README |
| GitHub repo | Loaded — FastAPI + CLI + Streamlit; Shapely spatial engine; ORS + mock routing providers |
| Live Replit demo | Reachable; Near Me iframe + Route Intersection tab confirmed working |
| CIP FeatureServer URL | Verified anonymous GeoJSON query returns features |
| RICHMOND_TECH_STACK_2026.md | Loaded — CIP layers on ArcGIS are public; no City-internal system touched |

---

## Seven persona simulations

Each persona: 3–5 sentences. One or two grounded checks per voice.

### 1 — Concerned resident (Northside bike commuter)

The framing finally matches how I actually experience infrastructure. I don't know any project names; I know that my ride to work crosses two blocks of bad pavement and one stretch where drivers clip the bike lane. "What percent of my route is on the High Injury Network" is a number I'd tell my spouse. The Near Me tab is useful but not new — ArcGIS Nearby already does that. The **route intersection** tab is the new thing and the reason I'd open this again.

| Query | Finding |
|-------|---------|
| Richmond HIN + CIP overlap publicly queryable? | CIP FeatureServer (`FY23_CIP_Polygon_Layers`) returns GeoJSON anonymously; HIN ships as bundled GeoJSON in the repo with room for a live URL swap. Both inputs are legitimate open data. |

### 2 — Innovator / product critic

The product insight here is real: *infrastructure communication is project-centric; resident experience is route-centric*. That's a reframe, not a feature. But the execution surface is thin — the engine detects intersection, yet the output is a percentage, not a narrative. The next honest step is turning `0.3 mi of HIN on your route` into `"your commute crosses a high-injury corridor near Broad & Belvidere — last resurfacing 2019"`. The generalizability claim (sidewalks, stormwater, paving) is the strongest asset; anyone who ships `analyze-route` as a reusable endpoint owns a primitive the rest of the pillar can build on.

### 3 — Architect / code reviewer

Repo is better than the Devpost modesty suggests. `analysis.py` does geodesic length on WGS84 (correct); null geometries are filtered (correct); there's a mock routing provider decoupled from ORS (correct — this is how you test spatial code without API quota). FastAPI + CLI + Streamlit from one service module is a clean hexagonal shape. Missing: rate limiting on the public `/analyze-route` endpoint, CORS config discipline for the live Replit host, and a `last_refreshed` field on each CIP feature in the response. `pytest -q` is wired but I can't see coverage from outside.

| Query | Finding |
|-------|---------|
| ORS free tier limits | OpenRouteService free tier: 40 requests/min, 2000/day — enough for demo, not for a public launch without an API key rotation or caching layer. |
| Replit persistence | Replit Always-On is paid; without it, the live demo sleeps and cold-starts — brittle for reviewers clicking through after an embargo. |

### 4 — Activist / Strong Towns advocate

This is the tool I've wanted for advocacy work. "The fastest route from my neighborhood to the library crosses 1.2 mi of HIN with zero planned safety projects" is an argument a City Council member cannot wave off. The current UI under-sells this — it shows percentages, not narratives. If the output included "projects your route **does not** intersect that are nearby" (i.e., visible gaps), that's an advocacy wedge. Keep it honest: don't let the tool imply causation between CIP scope and safety outcomes without the research to back it.

### 5 — Frontliner (DPW / Planning staffer)

From my side of the desk, this is useful in two ways I didn't expect. First, it flips the 311-style call pattern — residents come to us with the project name wrong and the location approximate; this tool gives them a reproducible output they can attach to a complaint. Second, if I can point the `CIP_DATA_SOURCE` at our internal EPMS feed, this becomes a *pre-construction community notification* aid without me writing one line of code. My concern is governance: if residents start treating this as "official" we'll get 311 tickets about CIP polygons that are three quarters stale.

### 6 — Citizen / skeptical resident

How do I know the data is fresh? The Devpost description and the repo README don't say *when* the CIP layer was last updated. If I plan a bike trip using this and find a surprise detour, I'll stop trusting it within one bad experience. Also: there's no Spanish. Arabic and Swahili populations in Richmond exist. A tool that's geometrically clever but monolingual defaults to serving the people who already have the most access to information.

### 7 — Funder / pilot sponsor

Cheap to pilot. Uses public data only. No City-internal integrations required, which means no DIT approval gate. The owner is a single person who told a candid story on Devpost about being a solo-parent and not-quite-a-developer — that's a **person who shipped a real thing under real constraints**. I'd fund this up to a low-six-figure scope to hire a part-time maintainer, add Spanish, harden the API, and publish `analyze-route` as a shared pillar primitive. I would not fund a standalone SaaS; I'd fund it as infrastructure for the other built-environment ideas.

---

## Cross-persona tensions

| Tension | Resolution |
|---------|-----------|
| Narrative vs. metric output (Innovator / Advocate) | Percent is the engine's output; narrative is product layer. Ship the engine; write narrative in a second pass. |
| Advocacy wedge vs. governance risk (Activist / Frontliner) | Stale data is the governance issue. Fix by surfacing per-source `last_refreshed` timestamps prominently, not by hiding the data. |
| Technical strength vs. solo sustainability (Architect / Funder) | Solo contributor is a bus-factor-1 risk. Mitigation is adopting the engine into a pillar-level shared library, not leaving it on one person. |

---

## Fatal flaw test

| Question | Result |
|----------|--------|
| Does it require a forbidden integration for MVP? | **No.** All inputs are public (CIP FeatureServer, HIN GeoJSON, OpenRouteService). Zero AvePoint / OnBase / EnerGov / B2GNow dependency. |
| Is there zero accessible data for the core story? | **No.** Both datasets are live and queryable today. |
| Would a demo necessarily mislead? | **Only if freshness is hidden.** Mitigated by surfacing `last_refreshed` per source. |
| Is the owner credible / sustainable? | **Bus-factor-1.** Not fatal — the code is small enough to hand off — but flagged. |

**Conclusion:** No fatal flaw. Primary risks are data-freshness framing, single maintainer, and the "percent" output under-selling the concept's narrative potential.

---

## Verdict

**Ship with conditions** — pilot-grade resident tool that deserves to live past the hackathon. Conditions: (1) publish a source register with per-dataset freshness timestamps, (2) add at least Spanish, (3) move the `analyze-route` core into a pillar-shared library so it isn't bus-factor-1, (4) harden the API (rate limit, CORS) before publicizing.

---

## Category scores (1–5) and weighted awards

| Category | Score | Notes |
|----------|:-----:|-------|
| Impact | 4 | Directly addresses the pillar's #1 prioritized gap (project visibility), but framed through an under-served lens (route-relative, not location-relative). |
| Feasibility | 5 | Already runs. All inputs public. No City-internal dependency. The lift to production is operational (hosting, rate limit, i18n), not technical. |
| User Value | 4 | "Percent of route on HIN" and "percent intersecting CIP" are immediately legible; narrative layer would push this to 5. |
| Execution | 4 | Working API + CLI + Streamlit from one codebase, solo-built in a weekend with childcare constraints. Test suite present. Docs clear. |
| Innovation | 4 | The route-relative reframing is novel *for Richmond* and generalizable to sidewalks, stormwater, paving. Comparable national tools exist but don't combine routing + CIP + HIN in one surface. |
| Equity & Inclusion | 3 | Accessibility-friendly list view; no accounts; no data collection. But monolingual, and the address-autocomplete assumption excludes residents without formal addresses. |

**Weighted sums** (same weights as hackathon rubric):

- **Mayor's Choice** (I×5, F×5, UV×4, E×3, Eq×3, Inn×1):
  `20 + 25 + 16 + 12 + 9 + 4` = **86**
- **Pillar Award — Built Environment** (I×5, UV×4, F×3, Inn×3, E×3, Eq×3):
  `20 + 16 + 15 + 12 + 12 + 9` = **84**
- **Moonshot** (Inn×5, I×4, UV×3, Eq×3, F×2, E×2):
  `20 + 16 + 12 + 9 + 10 + 8` = **75**

---

## One-sentence summary

A solo-built, shippable-today GIS prototype that reframes infrastructure visibility from project-centric to route-centric using only public data, held back from full force by single-maintainer risk and a percent-first output that undersells its own narrative potential.

---

## Rollback / revision triggers

- If ORS free-tier limits become a binding constraint under real traffic: swap to Valhalla self-hosted or cache frequent routes.
- If the CIP FeatureServer adds auth: fall back to the quarterly GeoHub snapshot with a dated disclaimer.
- If the solo-maintainer risk materializes (no commits for 60 days): auto-flag in the site's status column and pull from the pillar-shared primitive if adopted by then.
