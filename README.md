# GBA Disaster War Room

An open war room on disaster risk in the Greater Bengaluru Authority (GBA) area: five city corporations, 369 wards. It records what has happened, who is answerable, where the money goes, what the law requires, and how far the record is from what the law requires.

Transparency record only. It makes no demands and has no calls to action.

## End goal it tracks

> Every disaster duty in law has a named owner, a working instrument and a public number.

The Watch tab tracks 40 written duties, each with its duty holder, the date of the latest public record and a status set by a published rule. Each has a current value, a target taken from a law, guideline, court order or the government's own commitment, and the place where the next change will show up.

## Tabs

| Tab | What it shows |
|---|---|
| Watch | End goal, hazard coverage matrix (10 hazards), watch list of 40 duties with status rule, duty holder and date |
| Hero map | Ward map at the top of every page (flood-prone and flood-vulnerable points, lakes, drains, fire stations); click a ward |
| Corporations | Five corporations table and charts |
| Bengaluru record | Deaths by event 2022 to 2026, rain records, flood spots, drain encroachments, lakes, conflicting figures |
| People and capacity | Who is exposed (census, slums, elderly, disability), response capacity (EOC, IRS, fire, ambulances, alerts), water and disease |
| Heat and storms | Heat peaks, land surface temperature, three state heat plans compared; lightning deaths and strikes, tree falls |
| Structure | National to ward chain, documented flood duties, plans that should exist, climate governance (climate plan, cell, links between plans) |
| Money and works | State disaster fund, where the public record of money ends, what the money buys (works tracker, concrete vs nature-based split), audit findings, relief norms |
| Law | Acts, rules, bye-laws, court and Lokayukta orders; buffer changes; documented gaps |
| Accountability | Offices and holders, council absence since 2020, MLAs by constituency, findings, deadlines |
| Priorities | NDMA 2010 checklist, stated priorities, alignment |
| Sources and method | Method, status rule, corrections log and channel, NF list, every figure with its source, map layer licences |

## Rules

- Only sourced figures. Every figure carries a source id in `data/data.js`; sources show only on the Sources tab.
- NF = not found in a verifiable source. It is a gap in the public record, not proof of absence.
- Conflicting official figures are shown side by side.
- No em or en dashes. `python3 check.py` fails on them and on any missing source id.

## Live strip

`tools/fetch_feeds.py` fetches two keyless official feeds at build time into `data/live.json`: NDMA SACHET public alerts for Karnataka and CPCB hourly air quality. Neither allows browser cross-origin reads, so the `pages` workflow rebuilds the site every 6 hours. The strip says when it was fetched; it is not real time.

## Writing standard

Page text follows ASD-STE100 (Simplified Technical English) writing rules. `check.py` measures four rules (sentence length up to 25 words, active voice, unapproved words, noun clusters) on every sentence of six or more words and fails below 70%. It does not check the full STE dictionary.

## How it works

Static site, no build step. `index.html` + `app.js` render `data/data.js` and `geo/*.geojson`. Charts are plain SVG; maps use MapLibre GL 4.7.1 with the OpenFreeMap dark basemap (no API key).

To update: edit `data/data.js`, run `python3 check.py`, open a pull request. After changing map layers, run `python3 -I tools/build_geo.py` (needs shapely) to clip points to GBA, re-join them to wards and rewrite `geo/meta.json`. `tools/check_links.py` runs weekly in CI. Research notes behind every figure are in `research/`.

## Map layers and licences

| File | Source | Licence |
|---|---|---|
| gba_wards, gba_corporations, gba_zones, gba_boundary | GBA delimitation 2025 via OpenCity, through bharatlas (Urban Morph) | CC0 label on bharatlas; upstream is the authority |
| assembly_ac | Local Government Directory via bharatlas | CC0 |
| lakes, drains_osm | OpenStreetMap contributors | ODbL. Drains are a proxy, not the official raja kaluve map |
| flood_prone_points, flood_vulnerable_points, fire_stations, lakes_bbmp_points | BBMP lists on OpenCity, via Janaagraha ward-info-dashboard | Mirror states no licence; upstream licence not verified |

## Open items

- Headline is a draft pending approval.
- After merge, switch GitHub Pages to deploy from the `pages` workflow (Settings, Pages, Source: GitHub Actions).
- Licence of the BBMP point layers (OpenCity) not verified.
- Several news-sourced figures (Deccan Herald, Business Standard pages blocked automated fetching) need a browser check; see `research/`.
- ECI result pages were down; MP list is news-sourced.

