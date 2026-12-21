# GBA Disaster War Room

Live site: https://ashwask.github.io/gba-war-room/

This site is an independent public record of disaster risk. It is not a government site. GBA does not run or endorse it, and it does not issue warnings. It covers the Greater Bengaluru Authority (GBA) area. The area has 5 city corporations and 369 wards (2025 notice). The site shows what happened, who holds each duty, where the money goes, and what the law requires. Every figure has a source.

The site is a record only. It makes no demands and has no calls to action.

## End goal

> Every disaster duty in law has a named owner, a working instrument and a public number.

The Overview tracks 42 written duties, grouped into the four stages of the disaster cycle. Each duty has a target from a law, guideline, court order or government commitment. Each duty also shows its holder (Union, State, GBA or corporation), the latest public record and the date of that record.

On 18 Dec 2026 the status was:

| Status | Duties |
|---|---|
| At target | 5 |
| Behind | 7 |
| Far from target | 14 |
| Not in public record | 14 |

### Status rule

- **At target:** the record meets the written target.
- **Behind:** the record is at least half way, or the target is advisory.
- **Far from target:** the record is under half way, and an official or primary record shows this.
- **Not in public record:** we found no verifiable public source. This can mean unpublished. It is not proof of absence.

## What the site shows

The page opens with the headline, six key numbers across all hazards, and the ward map. The map shade switches between flood points, people per sq km (2011 count given to the 2025 wards) and distance to the nearest listed fire station. A ward list opens any ward without a mouse. Seven tabs follow. Each tab leads with stat tiles and charts. Tables and long notes are in dropdowns.

| Tab | Content |
|---|---|
| Overview | End goal; disaster cycle in four stages (avert and warn, record and assess, pay and relieve, recover and relocate) with each stage's duties and status; how the stages map to the four phases of the National Disaster Management Plan 2019, with response, insurance and social inclusion; risk frame (hazard, exposure, vulnerability, capacity); deaths and events by hazard; whole-system gap to target; 42 duties by holder and status; hazard coverage grid for 10 hazards; the 42 duties by stage (dropdown) |
| Hazards | All hazards first (deaths by hazard; plan, warning and death-count coverage; projected heavy rain days; climate record; what NCRB shows for the city; services lost in events), then flood and rain, heat (with heat and health), storms, water and disease (official dengue totals, outbreaks reported to IDSP and their water tests), other emergencies. Each has tiles, charts and fact dropdowns |
| Places and people | Who is exposed; night shelters and the people most at risk (homeless people, street vendors, construction and gig workers, migrants, children); five corporations; assembly constituency map and chart |
| Response system | Operations centre, response tiles; plans that must exist; NDMA checklist; plan links; hospital disaster plans (CAG test check) and hospital safety rules; helplines, the Sahaaya complaint system and monsoon coordination; the chain, duties, capacity, climate governance and priorities (dropdowns) |
| Money and works | Disaster fund; where the public record of money ends; concrete, nature-based and institution split; works list; announcements; audit findings; relief norms |
| Law and accountability | Buffer changes; laws by status; deadlines by status; council timeline; laws, gaps, office holders, findings, MLAs and MPs (dropdowns) |
| Sources | Method, corrections, not-found list, each figure and its source, all sources, map layers |

The live strip under the map shows the latest NDMA public alerts that name Bengaluru, OAQ sensor networks and CPCB air quality. The site fetches them at build time. They are not real time. Each feed keeps its own fetch time. A feed that fails or comes back empty keeps its last good copy, and the page says so. The OAQ value is hidden after 12 hours and the CPCB line after 48 hours. The PM2.5 band is a guide only, because the networks do not state their averaging window.

## Rules for content

- Use only figures with a source. Each figure has a source id in `data/data.js`. Sources show only on the Sources tab.
- Mark each source P (primary record) or N (news report).
- Write NF (not found) for gaps. NF is a gap in the public record, not proof of absence.
- Show both figures when official figures do not agree.
- Name officials as office holders only. A name is not a finding of fault.
- Do not use em or en dashes.
- Write page text to ASD-STE100 (Simplified Technical English) rules. See "Checks" below.

## Adversarial review

Before a large change goes live, five separate reviews read the live site. Each review only reports. A separate pull request makes the fixes.

| Review | What it asks |
|---|---|
| Facts | Does each figure match its source, word for word? Is the source still the latest? Is the arithmetic right? |
| Expert gaps | What would a disaster, health or finance expert expect to see that is not here? |
| Hostile reader | How would an official or a journalist attack each claim? Does any text state an opinion as a finding? |
| Legal and tone | Could any text be read as an allegation against a named person, company or office? Does each named finding quote its source? Is the wording neutral? |
| Technical | Does the site work on phones, with a keyboard and a screen reader, and when a feed fails? |

Rules that keep the site fair:

- State what the record shows, with the date and the source. Do not state why it happened.
- Quote audit and court findings in their own words, and name the body that made them.
- Name a person only as the holder of an office, with the posting date. A name is not a finding of fault.
- Grey (not in public record) is never red. Absence from the record is not proof of absence.
- Show both figures when official figures do not agree, and log every correction on the Sources tab.

## Corrections

Open an issue at https://github.com/Ashwask/gba-war-room/issues and attach a document. Each correction goes into the log on the Sources tab (`corrections` in `data/data.js`).

## How it works

The site is static. There is no build step for the page.

| Path | Purpose |
|---|---|
| `index.html`, `app.js`, `style.css` | Page, rendering, charts (plain SVG), maps (MapLibre GL 4.7.1, OpenFreeMap dark basemap, no API key) |
| `data/data.js` | All content and the source list (`SRC`) |
| `data/live.json` | Feed snapshot written by `tools/fetch_feeds.py` |
| `geo/*.geojson`, `geo/meta.json` | Map layers and point counts written by `tools/build_geo.py` |
| `tools/build_geo.py` | Makes wards valid, rebuilds corporation outlines from wards, removes points outside GBA, joins points to wards by location, computes ward area, 2011 density and distance to the nearest listed fire station (needs shapely) |
| `tools/fetch_feeds.py` | Fetches NDMA SACHET alerts (Karnataka, with an English keyword summary), CPCB air quality and, when the `OAQ_API_KEY` secret is set, OAQ hyperlocal sensor summaries for Bengaluru (oaq.notf.in, CC BY-NC-SA 4.0) into `data/live.json` (standard library only) |
| `tools/check_links.py` | Checks every source URL |
| `check.py` | Pre-publish checks (see below) |
| `research/01` to `research/12` | Research notes behind every figure |
| `research/reviews/` | Four adversarial reviews (facts, expert gaps, framing, technical) and their findings |

### Workflows

| Workflow | When | What it does |
|---|---|---|
| `check` | Each push and pull request | Runs `check.py` |
| `pages` | Push to `main`, every 6 hours, manual | Fetches feeds, runs `check.py`, deploys only the site files (`index.html`, `app.js`, `style.css`, `data`, `geo`) to GitHub Pages |
| `links` | Mondays 09:00 IST | Runs `tools/check_links.py`; fails on 404, 410 or DNS errors. A dead page with an archived copy is replaced by that copy. A source marked `removed` (taken down, no archived copy) is listed, not failed |

### Checks

`python3 check.py` (needs node) fails if:

- a text file has an em or en dash (the feed snapshot `data/live.json` is exempt; the fetcher replaces dashes)
- `data/live.json` is not strict JSON (for example it has NaN)
- the death count in the first key number does not match the event list
- a source id in `data/data.js` or `app.js` is not in `SRC`
- `app.js` or `data/data.js` does not parse
- `geo/meta.json` is missing or its counts do not add up
- less than 70% of sentences pass the Simplified Technical English check

The STE check tests four writing rules on each sentence of six or more words: 25 words or fewer, active voice, no unapproved words, no noun clusters. It does not check the full STE dictionary. Run `python3 check.py -v` to list the sentences that fail.

## How to update

1. Make a branch.
2. Edit `data/data.js`. Give each new figure a source id in `SRC`.
3. If you change map layers, run `python3 -I tools/build_geo.py`.
4. Run `python3 check.py`.
5. Open a pull request. Merge when the `check` workflow passes.

## Map layers and licences

| File | Source | Licence |
|---|---|---|
| `gba_wards`, `gba_corporations`, `gba_boundary` | GBA ward delimitation 2025 via OpenCity, through bharatlas (Urban Morph) | CC0 label on bharatlas; the upstream body is the authority |
| `assembly_ac` | Local Government Directory via bharatlas | CC0 |
| `lakes`, `drains_osm` | OpenStreetMap contributors | ODbL. Drains are a stand-in, not the official raja kaluve map |
| `flood_prone_points`, `flood_vulnerable_points`, `fire_stations`, `lakes_bbmp_points` | BBMP lists on OpenCity, via the Janaagraha ward-info-dashboard | Licence not confirmed. Shown for reference; we remove a layer on request |

Points outside GBA are removed. The source had 21 fire stations (18 inside GBA) and 207 lake points (183 inside GBA).

Code: MIT (see `LICENSE`). The PM2.5 middle value computed from OAQ data is shared under CC BY-NC-SA 4.0, like its source.

## Open items

- OAQ data uses the repository secret `OAQ_API_KEY`. Without it the air card only links to OAQ.
- The CPCB air quality feed does not answer GitHub's servers. The live strip keeps the last good reading for 48 hours and says so.
- GitHub stops scheduled workflows on a public repository after 60 days with no commits. The page says when a build is over 12 hours old.
- NCRB city tables (ADSI) give two groups only: forces of nature and other causes. The site shows 2018 and 2019 from the NCRB report. The 2020 to 2024 city rows did not load from NCRB or the open data portal.
- Some figures rest on official documents that are now offline at the source. The site links an archived copy and says so.
- Licence of the BBMP point layers (OpenCity) is not checked.
- Some news figures come from search snippets, because Deccan Herald and other sites blocked automated reading. Check them in a browser. The research notes mark each one.
- The election commission results site was down, so the MP list comes from news.
- Not yet researched: earthquake preparedness. Not found: industrial hazard units and the district off-site plan, lists of hospitals and schools in flood zones, any damage and needs assessment, corporation control room numbers, official full-year dengue counts for the city, city heatstroke counts, slums near drains, disaster data by sex, an official log of service loss, Sahaaya counts by type.
