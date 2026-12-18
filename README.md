# GBA Disaster War Room

An open war room on disaster risk in the Greater Bengaluru Authority (GBA) area: five city corporations, 369 wards. It records what has happened, who is answerable, where the money goes, what the law requires, and how far the record is from what the law requires.

Transparency record only. It makes no demands and has no calls to action.

## End goal it tracks

> Every disaster duty in law has a named owner, a working instrument and a public number.

The Watch tab holds 25 indicators. Each has a current value, a target taken from a law, guideline, court order or the government's own commitment, and the place where the next change will show up.

## Tabs

| Tab | What it shows |
|---|---|
| Watch | End goal, hazard coverage matrix (8 hazards x record, warning, plan, money, owner, death count), 25 indicators |
| Hero map | Ward map at the top of every page (flood-prone and flood-vulnerable points, lakes, drains, fire stations); click a ward |
| Corporations | Five corporations table and charts |
| Bengaluru record | Deaths by event 2022 to 2026, rain records, flood spots, drain encroachments, lakes, conflicting figures |
| Heat and storms | Heat peaks, land surface temperature, three state heat plans compared; lightning deaths and strikes, tree falls |
| Structure | National to ward chain, documented flood duties, plans that should exist, climate governance (climate plan, cell, links between plans) |
| Money | State disaster fund, where money stops being visible, announcements, audit findings, relief norms |
| Law | Acts, rules, bye-laws, court and Lokayukta orders; buffer changes; documented gaps |
| Accountability | Offices and holders, council absence since 2020, MLAs by constituency, findings, deadlines |
| Priorities | NDMA 2010 checklist, stated priorities, alignment |
| Sources and gaps | Every figure with its source (P primary, N news), NF list, map layer licences |

## Rules

- Only sourced figures. Every figure carries a source id in `data/data.js`; sources show only on the Sources tab.
- NF = not found in a verifiable source. It is a gap in the public record, not proof of absence.
- Conflicting official figures are shown side by side.
- No em or en dashes. `python3 check.py` fails on them and on any missing source id.

## How it works

Static site, no build step. `index.html` + `app.js` render `data/data.js` and `geo/*.geojson`. Charts are plain SVG; maps use MapLibre GL 4.7.1 with the OpenFreeMap dark basemap (no API key).

To update: edit `data/data.js`, run `python3 check.py`, open a pull request. Research notes behind every figure are in `research/`.

## Map layers and licences

| File | Source | Licence |
|---|---|---|
| gba_wards, gba_corporations, gba_zones, gba_boundary | GBA delimitation 2025 via OpenCity, through bharatlas (Urban Morph) | CC0 label on bharatlas; upstream is the authority |
| assembly_ac | Local Government Directory via bharatlas | CC0 |
| lakes, drains_osm | OpenStreetMap contributors | ODbL. Drains are a proxy, not the official raja kaluve map |
| flood_prone_points, flood_vulnerable_points, fire_stations, lakes_bbmp_points | BBMP lists on OpenCity, via Janaagraha ward-info-dashboard | Mirror states no licence; upstream licence not verified |

## Open items

- Headline is a draft pending approval.
- Licence of the BBMP point layers (OpenCity) not verified.
- Several news-sourced figures (Deccan Herald, Business Standard pages blocked automated fetching) need a browser check; see `research/`.
- ECI result pages were down; MP list is news-sourced.

