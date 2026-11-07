# Roadway Repairs Along Route

**Pillar:** A Thriving and Sustainable Built Environment
**Problem Statement:** Infrastructure Project Visibility
**Tech Stack:** Python, FastAPI, Streamlit, Shapely, GeoPandas, OpenRouteService, ArcGIS REST (CIP FeatureServer), GeoJSON
**Hackathon:** Hack for RVA 2026
**Contributor:** Christian Schick (solo; UX + content, with Cursor agent assistance for code)

---

## Problem Statement

> "A resident who sees orange construction cones on their street..." — from the pillar's Infrastructure Project Visibility brief.

Most public communication about infrastructure projects focuses on the project name, budget, location, and timeline — in isolation from how real people experience infrastructure. Residents don't navigate Richmond by project name. They navigate by **where they live** and **where they go**. The real experience of an everyday road user is going from point A to point B and encountering good or bad roads along the way: freshly paved streets, potholes, construction detours, speeding traffic, missing sidewalks.

Richmond publishes a Capital Improvement Projects (CIP) FeatureServer and a High Injury Network (HIN) layer, but neither is queryable by *"what's happening on the route I'm about to take?"*

---

## Solution

A two-tab GIS application that lets residents see infrastructure activity **relative to how they actually use the city**:

### Tab 1 — Near Me
Drop a pin on a map, set a radius, and get a proximity-ordered list of Capital Improvement Projects near that location. Built on ArcGIS's Nearby instant app, embedded as an iframe for reliability.

### Tab 2 — Route Intersection
Enter a start address and end address, pick a travel mode (driving / walking / biking), click **Analyze Route**, and the tool returns:

- The geometric route from OpenRouteService
- Percent of the route that intersects with a CIP project polygon
- Percent that intersects with a High Injury Network segment
- Percent that intersects with neither
- A compact map panel showing the route, start/end markers, and intersected features

Overlap is detected geodesically via Shapely, with a configurable proximity buffer (default 50 m, settable to 0 for strict centerline intersection). Every intersection reports the overlap length in meters, the overlap fraction of the route, and the source feature's properties.

---

## Why This Frame Matters

"Along my route" is the generalizable pattern. The same engine that detects CIP overlap can detect:

- Route segments that lack sidewalks (intersect with a "no-sidewalk" layer → accessibility advisory)
- Route segments on the HIN (intersect with crash-risk layer → safety advisory)
- Route segments through active utility work, stormwater projects, or paving schedules

This shifts infrastructure communication from *project-centric* ("Project XYZ is in phase 3") to *resident-centric* ("the route you're about to take crosses two active projects and 0.3 miles of high-injury corridor").

---

## Architecture

- **`routing.py`** — Routing providers: `mock` (deterministic for tests) and `ors` (OpenRouteService with API key)
- **`analysis.py`** — Spatial intersection engine (Shapely + geodesic length calculations; handles null geometries)
- **`service.py`** — Composes routing + intersection
- **`api.py`** — FastAPI endpoint `/analyze-route` (POST JSON: start, end, mode → intersections)
- **`cli.py`** — `gis-route-cli` command-line entrypoint
- **`streamlit_app.py`** — Two-tab dashboard: Near Me (iframe) + Route Intersection (address autocomplete, summary metrics, line chart, route map)
- **`data/hin.geojson`, `data/cip.geojson`** — Sample local datasets; production default loads the CIP FeatureServer live

Dataset sources are configurable at runtime (file path or URL), so the same engine works against Richmond's live ArcGIS endpoints or a local cache.

---

## Data Sources (live)

| Source | Access |
|--------|--------|
| Richmond CIP polygons | `services1.arcgis.com/.../FY23_CIP_Polygon_Layers/FeatureServer/0/query?where=1=1&f=geojson` — anonymous, public |
| High Injury Network | Local GeoJSON (VDOT-published; can be swapped to a live FeatureServer URL) |
| Routing | OpenRouteService public API (requires free API key) |
| Geocoding / address autocomplete | OpenRouteService geocoder |

No City-internal systems required. No accounts. No resident data collected.

---

## Prototype Status

- Live demo (Replit): https://ci-pplusrouting--abandon-schick.replit.app
- Source: https://github.com/Abandon-Schick/CIP_plus_routing
- Test suite: `pytest -q` passes against the `mock` routing provider
- API, CLI, and Streamlit dashboard all runnable locally via the repo's Quickstart

---

## What's Next

- **Expand the "along my route" pattern** to sidewalk-gap, paving-schedule, and stormwater-project layers
- **Plain-language status** per CIP polygon (replace internal project codes with "repaving underway, expected completion Q3")
- **Commuter-mode presets** — save a home/work pair and get a weekly digest of new intersections with active work
- **Advocacy integration** — tie into Strong Towns–style reporting so residents can share "my commute crosses 0.8 mi of HIN with no planned safety projects"

---

## Tech Decisions Worth Noting

- **Iframe for Near Me, custom build for Route Intersection.** The Nearby app is already WCAG-compliant and well-engineered; rebuilding it adds no value. The route-intersection analysis is the novel piece and got the custom code budget.
- **Geodesic length, not projected.** Overlap distances are computed on the WGS84 ellipsoid so the "percent of route" numbers are honest across the city.
- **Mock routing provider first.** Developing against a deterministic mock let the intersection engine be tested without API quota concerns; `ors` is a drop-in swap.
- **No hallucination.** If a route can't be computed or a dataset is unreachable, the app says so and fails closed.
