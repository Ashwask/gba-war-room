# 05 Maps: open map layers for the GBA Disaster War Room

Compiled 2026-12-18. All cleaned files are in
`/private/tmp/claude-501/-Users-ashwinkulkarni/088216f4-28ab-48aa-a1aa-b772aa2367b1/scratchpad/gba/geo/clean/`
(13 files, 2.3 MB total, every file under 600 KB). Raw downloads are in `.../gba/geo/raw/`, build scripts in `.../gba/geo/scripts/`
(`build_clean.sh` uses mapshaper 0.7.55 for topology-safe simplification; `osm_to_geojson.py`, `clean_points.py`, `name_lake_points.py` are stdlib Python run with `-I`).
All coordinates are WGS84 (EPSG:4326), rounded to 5 decimals (about 1 m).

## 1. What "BharatAtlas" is

| Item | Finding |
|---|---|
| Name | **bharatlas** (one "a": bharat + atlas) |
| URL | https://bharatlas.com (layers: /layers, viewer: /view/<id>, API: /api/v1, docs: /docs, MCP: /mcp, field collection: collect.bharatlas.com) |
| Code | GitHub `urbanmorph/geodata` (public, MIT code licence, created 2026-05-19, pushed 2026-12-17). Built by Urban Morph (the same org as NoTF / urbanmorph); MCP package `bharatlas-mcp` is published under `sathya-sankaran`. |
| What it is | An atlas of India's open geo layers: 217 curated layers on 2026-12-18 (national to village boundaries, 42 city ward layers, electoral constituencies, water, environment, hazards, transport, health, finance). Each layer downloads whole as GeoParquet, PMTiles, GeoJSON, KML, zipped shapefile; filtered slices via `/api/v1/layers/<id>/export?where=...`. No API key; per-IP rate limits; asks for a named User-Agent. Dated, SHA-256 pinned releases with w3id.org identifiers. |
| Licence | Code MIT. Data: each layer keeps its upstream licence (CC0, CC-BY-4.0, ODbL, GODL-India, a few NRSC non-commercial). Credit the named source. Downloads are the source as published; bharatlas does not redraw boundaries. "Provided as-is", upstream is the authority for legal use. |
| Look and style | MapLibre GL JS + PMTiles, vanilla TypeScript. Basemap = OpenFreeMap "Liberty" (OSM, keyless) trimmed for India (foreign borders and region names removed; LGD India outline drawn on top), plus Minimal / imagery choices. Brand palette is "India's colours as map layers": saffron #F28C28 (actions), India green #12804A, chakra navy #0B1B3F ink, white; logo is three stacked map sheets. Choropleths use a single-hue green ramp (#77BA8D to #0B4729) with navy hatching for no-data. Light and dark themes. Clean, card-based, Lighthouse 98+. |
| Bengaluru layers we reuse | `wards_bengaluru_gba` (369 final wards, Nov 2025), `corporation_bengaluru` (5), `zones_bengaluru_gba` (10), `wards_bengaluru_bbmp_2022` (243), `lgd_assembly` (export filtered to Bengaluru), `bda_jurisdiction`, `bda_layouts`. Also relevant nationally: `india_flood_inventory` (CC-BY-4.0), `ndem_floods_1998_2022` (NRSC terms, non-commercial), `wris_lakes` (only 67 small unnamed polygons in Bengaluru Urban, not used). |
| Fetch method | Official public API and R2 download links only (no scraping). |

## 2. Cleaned files

| file | features | key properties | size | source URL | licence | date (data vintage) | notes |
|---|---:|---|---:|---|---|---|---|
| gba_boundary.geojson | 1 | name | 21 KB | Dissolved from bharatlas `corporation_bengaluru` (https://data.bharatlas.com/admin/corporation-bengaluru/corporation_bengaluru.14543cb7.geojson) | CC0-1.0 (bharatlas label); upstream GBA via OpenCity | GBA 5-corporation map, Sep 2025 | Snapped, dissolved, sliver gaps under 0.5 km2 filled; about 720 km2. Single polygon. |
| gba_corporations.geojson | 5 | corporation (Central, North, South, East, West), corporation_full | 71 KB | same as above; upstream https://data.opencity.in/dataset/greater-bengaluru-authority-corporations-delimitation-2025 | CC0-1.0 (bharatlas); OpenCity lists "Other (Public Domain)" | Sep 2025 | Official corporation KML. Edges are drawn separately from ward edges, so small mismatches with gba_wards exist; for exact nesting, dissolve gba_wards by `corporation`. |
| gba_zones.geojson | 10 | corporation, zone (Zone1, Zone2) | 135 KB | https://data.bharatlas.com/admin/zones-bengaluru-gba/zones_bengaluru_gba.geojson (upstream OpenCity, same dataset) | CC0-1.0 (bharatlas) | 2025 | Two zones per corporation. Zone names (for example Jayanagar, Bommanahalli) are on each ward as `zone_name`. |
| gba_wards.geojson | 369 | uid (Corporation-ward_no, unique), ward_no, ward_name, ward_name_kn, corporation, corporation_kn, corporation_id, zone, zone_name, ac_no, ac_name, ac_kn, population_2011 | 587 KB | https://data.bharatlas.com/admin/wards-bengaluru-gba/wards_bengaluru_gba.a181f1d8.geojson; upstream https://data.opencity.in/dataset/gba-wards-delimitation-2025 | CC0-1.0 (bharatlas label); upstream GBA | Final notification Nov 2025 | 4.6 MB simplified to 587 KB (shared edges kept). Counts: West 112, North 72, South 72, Central 63, East 50. Ward numbers restart in each corporation, so join on `uid`, never on name or number alone. Population is Census 2011 as used for delimitation. |
| bbmp_wards_2022_243.geojson | 243 | ward_no, ward_name, lgd_ward_code | 410 KB | https://github.com/datameet/Municipal_Spatial_Data/blob/master/Bangalore/BBMP.geojson (scraped by DataMeet from KGIS, kgis.ksrsac.in/bengalurugis) | CC BY-SA 2.5 India (folder Readme) | 2022 draft delimitation | Historical fallback; never used for an election. Same geometry as bharatlas `wards_bengaluru_bbmp_2022` (ODbL label). |
| bbmp_wards_2012_198.geojson | 198 | ward_no, ward_name, ac_no, ac_name, population_2011, area_sq_km | 254 KB | https://github.com/datameet/Municipal_Spatial_Data/blob/master/Bangalore/BBMP_oldWards.geojson | CC BY-SA 2.5 India | 2012 wards (last elected council, 2015) | Useful for matching older news and BBMP flood lists that cite 198-ward numbers. |
| assembly_ac.geojson | 28 | ac_no (150 to 177), ac_name, pc_no, pc_name, dist_name | 72 KB | https://bharatlas.com/api/v1/layers/lgd_assembly/export?where=dist_name=BANGALORE&format=geojson (upstream LGD via yashveeeeeeer/india-geodata) | CC0-1.0 | 2008 delimitation (current) | All 28 Bengaluru Urban ACs. One non-seat shape (is_seat false) dropped. AC lines are not nested in GBA: Anekal, Yelahanka, Bangalore South, Dasarahalli, Mahadevapura, RR Nagar, Yeshwanthapura extend outside GBA. LGD pc_name spellings (BANGALORE NORTH etc.). |
| lakes.geojson | 255 | osm_id, name, name_kn, water (lake, pond, reservoir), area_ha | 162 KB | OpenStreetMap via Overpass API (https://overpass-api.de), natural=water and landuse=reservoir in bbox 12.83,77.45,13.15,77.79, clipped to gba_boundary | ODbL 1.0, credit "(c) OpenStreetMap contributors" | OSM snapshot 2026-12-18T11:21Z | Kept polygons of 0.5 ha or more, or named; excluded wastewater, drains, basins, pools. 195 named. Share-alike applies if we publish a derived database. |
| lakes_bbmp_points.geojson | 207 | name (filled for 144 from OSM), name_source, ward_no, ward_name, corporation, uid, ac_no, ac_name | 58 KB | https://github.com/janaonline/ward-info-dashboard/blob/main/public/data/BBMP_Lakes_Map.geojson; upstream OpenCity "BBMP Lakes Map" (https://data.opencity.in/dataset/bbmp-lakes) | Mirror repo states no licence; OpenCity listing reportedly Public Domain (not verified: OpenCity blocked automated access) | Not stated in mirror | Points of lakes in BBMP custody, pre-joined to 369 wards by Janaagraha. Source names were blank ("Placemark"); 144 names added from the containing or nearest (150 m) OSM lake. |
| flood_prone_points.geojson | 70 | name (location), ward_no, ward_name, corporation, uid, ac_no, ac_name | 18 KB | https://github.com/janaonline/ward-info-dashboard/blob/main/public/data/Flood_Prone_Locations_Map.geojson; upstream https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban (resource "Flood Prone Locations Map", as per BBMP) | Mirror: no licence stated; upstream licence not verified | Not stated (OpenCity resource recently modified) | All 70 named (for example "Bhadrappa layout", "RR Layout in Arekere and Hulimavu junction"). Janaagraha treats these as already-affected spots. |
| flood_vulnerable_points.geojson | 200 | ward_no, ward_name, corporation, uid, ac_no, ac_name (name empty) | 48 KB | https://github.com/janaonline/ward-info-dashboard/blob/main/public/data/Map_of_Locations_Vulnerable_to_Flooding_in.geojson; upstream same OpenCity dataset (resource credited to Vaidyanathan R) | Mirror: no licence stated; upstream licence not verified | Upstream last updated 2023-02-16 | Points only, no names. BBMP's own 2020 list (Citizen Matters PDF, https://citizenmatters.in/wp-content/uploads/2020/06/SWD-Vul-lat-long-details-18.5.2020-1.pdf) has names and severity if needed. |
| fire_stations.geojson | 21 | ward_no, ward_name, corporation, uid, ac_no, ac_name | 5 KB | https://github.com/janaonline/ward-info-dashboard/blob/main/public/data/Bengaluru_Fire_Stations_Locations.geojson | Mirror: no licence stated | Not stated | Bonus response-asset layer; station names absent in source. |
| drains_osm.geojson | 2,342 | osm_id, name (677 named), waterway (drain 2,172; stream 142; river 28) | 514 KB | OpenStreetMap via Overpass, waterway=drain/stream/river/canal (ditch excluded), clipped to gba_boundary | ODbL 1.0 | OSM snapshot 2026-12-18 | Proxy only for the rajakaluve (primary/secondary SWD) network: OSM mixes roadside drains with SWDs and has gaps. Label it "OpenStreetMap drains and streams", not "BBMP SWD network". |

## 3. What we could not get, and why

| Wanted | Status | Notes |
|---|---|---|
| Official SWD (rajakaluve) network | Not downloaded | OpenCity has "Bengaluru Stormwater Drains Maps" (2022, primary/secondary/tertiary KML, https://data.opencity.in/dataset/bengaluru-stormwater-drains-maps) and ATREE lakes and streams KML (CC BY, https://data.opencity.in/dataset/map-lakes-streams-bengaluru-urban-within-bbmp-area). data.opencity.in returns a Cloudflare challenge (HTTP 403) to scripts from this machine; we did not bypass it. Download these by hand in a browser and drop them into raw/ to replace drains_osm.geojson. |
| BBMP low-lying areas | Not downloaded | Same OpenCity dataset, resource "BBMP Low Lying Areas" (KML, updated 2025-07-15). Same block. |
| GBA official GIS viewer data | Not used | bbmp.gov.in/gisviewer loads layers from a login-protected API and a test GeoServer (dishaanktest.bbmpgov.in) that timed out. Not pursued. |
| KGIS (kgis.ksrsac.in) | Not used | Upstream of the 243-ward layer; no clear open licence for bulk download. |
| MOD Foundation ecology map (mod-foundation.github.io/ecology_map) | Reference only | Rich SWD, lost-tank and KSRSAC 2023 flood-hotspot layers, but served from a private Mapbox style with no data licence. Good design reference, not a data source. |

## 4. Alternates kept in raw/

- `raw/vonter/vonter_gba_wards.geojson` (368 wards, draft Oct 2025, ODbL, https://github.com/Vonter/blr-gba-data) plus `vonter_gba_wards.csv` (ward demographics). Superseded by the 369-ward final layer.
- `raw/bharatlas/wris_lakes_bengaluru_urban.geojson` (67 WRIS polygons, CC0). Too sparse.
- `raw/bharatlas/all_layers.json` (full bharatlas catalogue snapshot, 217 layers).

## 5. Attribution line for the dashboard footer

Ward, zone and corporation boundaries: Greater Bengaluru Authority via OpenCity and bharatlas (CC0). Assembly constituencies: Local Government Directory via bharatlas (CC0). Older BBMP wards: DataMeet (CC BY-SA 2.5 IN). Lakes, drains and streams: (c) OpenStreetMap contributors (ODbL). Flood-prone, flood-vulnerable, lake and fire-station points: OpenCity via Janaagraha ward-info-dashboard.
