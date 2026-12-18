# 11. Exposure, assets and losses (Topic A): GBA Disaster War Room

Compiled 2026-12-18. Transparency only. P = primary (government, Census, CAG, statutory body). N = news. "Computed" = arithmetic by us on sourced inputs; both inputs are cited.
Limits on this research: the WebSearch budget ran out partway through. deccanherald.com, data.opencity.in, theprint.in, business-standard.com, scroll.in and mohua.gov.in returned 403 or a bot check to the fetch tool. These blocks were not bypassed. Any fact seen only in a search-result snippet from a blocked page is marked "snippet" and should be read as weaker than a fetched source.

Local raw files (untrusted, read with python -I; scripts in gba/geo/scripts/):
- `gba/geo/raw/exposure/census_slum_pca/slum_data_census_2011.xls`: Census 2011 PCA Slum, town level (ORGI catalog 6190). Government of India open data; no explicit licence text on the catalog page (NF).
- `gba/geo/raw/exposure/census_pca_blr/PCA_TV_2918.xlsx`: PCA town/village/ward, Bangalore district (catalog 6763).
- `gba/geo/raw/exposure/census_pca_blr/PCA_SC2918.xlsx`: PCA SC, Bangalore district (catalog 41834). Not used for headline figures.
- `gba/geo/raw/exposure/census_age_dis/C13_KA.xls`: C-13 single-year age, Karnataka (catalog 1453).
- `gba/geo/raw/exposure/census_age_dis/C20_KA.xlsx`: C-20 disabled by type, age and sex, Karnataka (catalog 43398).
- Scripts: `read_slum_xls.py`, `read_pca_tv.py`, `c13_60.py`, `read_c13_c20.py`.
- None of these files are geospatial. No slum, valley or flood-spot GeoJSON with a clear licence could be downloaded (see section 6 and the NF list).

## 1. Slums

| Fact | Value | Source URL | Date | P/N |
|---|---|---|---|---|
| Census 2011 slum households, "BBMP (M Corp. + OG) (Part)", town code 803162 | 165,341 | https://censusindia.gov.in/nada/index.php/catalog/6190 (file slum_data_census_2011.xls) | Census 2011; file saved 2013-10-01 | P |
| Census 2011 slum population, same row | 712,801 (male 363,166; female 349,635) | same | Census 2011 | P |
| Census 2011 slum population, same row: SC / ST | 265,900 / 16,449 | same | Census 2011 | P |
| Census 2011 slum population, Karnataka (all towns) | 3,291,434 in 707,662 households | same | Census 2011 | P |
| Caveat on the BBMP row | The slum file has only one BBMP row, labelled "(Part)". The PCA has four BBMP parts (see section 2), so this row may not cover all four. Treat 712,801 as a floor. | same | n/a | P |
| Slum share of BBMP population, 2011 (computed) | 8.39% (712,801 / 8,495,492) | computed from rows above and section 2 | Census 2011 | Computed |
| DH report: BBMP slum population per Census 2011 | about 7.21 lakh (does not match the 712,801 file row; unreconciled) | https://www.deccanherald.com/india/karnataka/3291-people-lakh-reside-urban-2288654 (snippet; page 403) | NF (article on Census 2011 release) | N |
| KSDB-attributed count: slums in Bengaluru city | 597 slums; 435 recognised; KSDB Chief Engineer quoted as saying 413 of these declared | https://deccanherald.com/india/slums-that-arent-called-slums-3114445 (snippet; page 403) | NF (2024 article id) | N |
| KSDB-attributed share | Bengaluru has 21% of Karnataka's 2,804 slums | same (snippet) | NF | N |
| Older KSDB figure via a third-party deck | 576 slums, 724,441 people, 164,786 households (KSDB 2014) | https://pt.slideshare.net/roopachikkalgi/urban-housing-45565529 | 2014 data | N (secondary; do not use as headline) |
| Notified vs non-notified split, official, current | NF. The only figure found (310 notified, 287 non-notified) sits in a MoHUA PDF that returned 403 and may not be Bengaluru-only. | https://mohua.gov.in/upload/uploadfiles/files/5_10th_Karnataka-8_cities.pdf (403) | NF | NF |
| Slums on raja kaluve banks or in flood-prone areas, official count | NF | n/a | n/a | NF |
| Slum flooding example, 2026 | GBA said it received many complaints after the 29 April 2026 rain; houses in the slum area of Chalavadipalya ward inundated | search snippet only (Asianet/GBA); not fetched | 2026-04-29 | N (snippet) |

Slum geodata:
- OpenCity "Bengaluru Slums Map" is KML, derived from a CNN research paper on slum deprivation. It is not an official notification list. Licence NF because the page returned 403. Not downloaded.
- OpenCity "List of Slums in Bengaluru Urban 2011" is CSV/PDF with no coordinates. Licence NF (403). Not downloaded.
- The Bangalore slum household survey (Krishna et al., Scientific Data 2018; 36 slums, 1,107 households) is held at UK Data Service as safeguarded data under an End User Licence. Not open; not downloaded. https://pmc.ncbi.nlm.nih.gov/articles/PMC5759370/ (P, academic, 2018).

## 2. Population, density, elderly, disability

| Fact | Value | Source URL | Date | P/N |
|---|---|---|---|---|
| BBMP (M Corp. + OG), Census 2011, main part (subdistrict 99999) | 8,443,675 persons; 2,101,831 households | https://censusindia.gov.in/nada/index.php/catalog/6763 (DDW_PCA2918_2011_MDDS with UI.xlsx) | Census 2011 | P |
| BBMP parts in Bangalore North / South / East subdistricts | 23,723 / 19,951 / 8,143 persons; 5,668 / 5,423 / 1,854 households | same | Census 2011 | P |
| BBMP (M Corp. + OG) total, all four parts (computed) | 8,495,492 persons; 2,114,776 households | computed from rows above | Census 2011 | Computed |
| Cross-check of the total | 8,495,492 (2011); 5,688,985 (2001) | https://citypopulation.de/en/india/karnataka/bangalore/2942009000__bengaluru/ | 2011 | N (secondary; matches) |
| Bangalore (Urban) district, Census 2011 | 9,621,551 persons (urban 8,749,944; rural 871,607); 2,393,845 households | catalog 6763 file | Census 2011 | P |
| BBMP area used by CAG | 741 sq km, 8 zones | https://cag.gov.in/webroot/uploads/download_audit_report/2021/3. Chapter 1-061430463a19235.19681089.pdf (CAG Report No. 2 of 2021, PA on Management of Storm Water in Bengaluru Urban Area, ch. 1) | 2021 | P |
| BBMP density, 2011 population over the 741 sq km CAG area (computed) | about 11,465 persons per sq km | computed | mixed (2011 population, 2021 area) | Computed |
| Census 2011 area of BBMP | NF (not in files fetched) | n/a | n/a | NF |
| GBA area and population | NF in this file (see other GBA research files) | n/a | n/a | NF |
| Persons 60+, Bangalore district (computed; ages 60 to 99 plus 100+ summed from C-13) | 722,578 (urban 656,785; rural 65,793) | https://censusindia.gov.in/nada/index.php/catalog/1453 (DDW-2900C-13.xls) | Census 2011 | P (sum computed) |
| Share 60+, Bangalore district (computed) | 7.51% (722,578 / 9,621,551) | computed | Census 2011 | Computed |
| Age not stated, Bangalore district | 12,115 | C-13 | Census 2011 | P |
| Persons with disability, Bangalore district | 274,230 (male 147,155; female 127,075); urban 255,760 | https://censusindia.gov.in/nada/index.php/catalog/43398 (DDW-C20-2900.xlsx) | Census 2011 | P |
| Disability prevalence, Bangalore district (computed) | 2.85% (274,230 / 9,621,551) | computed | Census 2011 | Computed |
| Persons with disability aged 60+, Bangalore district (computed) | 28,586 (60-69: 16,568; 70-79: 7,844; 80-89: 3,145; 90+: 1,029) | C-20 | Census 2011 | P (sum computed) |
| Projected Karnataka urban population, 1 July 2026 | 31,783 thousand (2011: 23,805 thousand) | https://nhm.gov.in/New_Updates_2018/Report_Population_Projection_2019.pdf (Technical Group on Population Projections, NCP/MoHFW, Nov 2019; Table 12) | 2019 | P |
| Projected Karnataka total population, 1 July 2026 | 69,074 thousand | same, Table 11 | 2019 | P |
| Karnataka urban share 2026 (computed) | about 46.0% | computed from the two rows above | 2019 projection | Computed |
| Official 2026 projection for Bengaluru city, BBMP, GBA or Bengaluru Urban district | NF. The Technical Group projects only India and states, not districts or cities. | same | n/a | NF |

## 3. Critical assets in flood zones

| Fact | Value | Source URL | Date | P/N |
|---|---|---|---|---|
| BBMP flood-prone areas, May 2025 | 209 total; measures taken at 166; 43 remaining (BBMP Administrator Tushar Giri Nath, meeting on 6 May 2025) | https://www.thenewsminute.com/karnataka/bengalurus-infra-fails-crucial-rain-test-crumbles-before-monsoon-arrives | 2025-05-20 | N |
| Earlier BBMP classification | 209 areas, split 153 sensitive and 56 hypersensitive | DH snippet (870826; page 403) | circa 2020 | N (snippet) |
| Official published list of the flood-prone locations (names, coordinates) | NF (an OpenCity "BBMP Low Lying Areas" resource exists but returned 403) | https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban/resource/bbmp-low-lying-areas (403) | NF | NF |
| KR Circle underpass death | 21 May 2023: a 22-year-old Infosys employee (Bhanurekha) drowned when the car she was in was trapped in the flooded KR Circle underpass. CM announced Rs 5 lakh. FIR under IPC 304A against the driver and BBMP officials. | https://www.business-standard.com/india-news/infosys-techie-dies-after-car-gets-stuck-in-flooded-bengaluru-underpass-123052100714_1.html ; https://www.businesstoday.in/latest/trends/story/infosys-techie-dies-in-bengaluru-after-car-drowns-in-underpass-382205-2023-05-22 (both seen via search; age is reported as 22 or 23) | 2023-05-21/22 | N |
| BBMP underpass audit after the 2023 death | BBMP readied an audit of 41 underpasses | DH snippet (1223485; page 403) | May 2023 | N (snippet) |
| Underpasses closed in rain (examples) | KR Circle, Nehru Circle, Shivananda Circle (central); Sahakarnagar, Thindlu, Bhoopasandra (north); Panathur RUB and Ayyappa underpass, Madiwala, reported flooding | DH snippets (1223735; page 403); TNM and Oneindia snippets | 2023 to 2026 | N (snippet) |
| BTP waterlogging list | 65 locations, later 113 waterlogging spots reported | DH snippets (page 403) | undated | N (snippet) |
| Official BTP or GBA list of flood-prone underpasses or RUBs | NF | n/a | n/a | NF |
| Bowring and Lady Curzon Hospital, Shivajinagar | Compound wall collapsed in heavy rain, killing 7, including a minor girl | https://www.thenewsminute.com/karnataka/bowring-hospital-wall-collapse-triggers-building-safety-audit-in-karnataka | article 2026-05-06; collapse 2026-04-29 (date from search snippets) | N |
| Post-Bowring audit order | Karnataka Health Department ordered a joint inspection of all dilapidated buildings under its control (sub-centres, PHCs, CHCs, taluk hospitals) and a review of electrical hazards. Vulnerable wards to be shifted. District status report due in 15 days. Follows Chief Secretary instructions of 30 April. | same | 2026-05-06 | N |
| Post-Bowring audit outcome (buildings found unsafe, repaired, demolished) | NF. No published audit report found. A gktoday snippet says an inquiry recommended action against four Health Dept engineers (not verified). | https://www.gktoday.in/bowring-hospital-wall-collapse-inquiry-recommends-action/ (snippet) | 2026 | NF / N (snippet) |
| Lokayukta case on Bowring | Lokayukta registered a case and formed an SIT (5 May per snippet) | TNM / Lokmat snippets | 2026-05 | N (snippet) |
| State safety audit of houses and infrastructure against flood | Karnataka SDMPs mention safety audits only for earthquake and tsunami. Government accepted the safety-audit concept at the exit conference (January 2024). | https://cag.gov.in/uploads/download_audit_report/2025/Chapter---V-Flood-and-rain-hazard-0694513dd5f7181.15355983.pdf (CAG, PA on Disaster Management in Karnataka, ch. V, para 5.4.3) | 2025 | P |
| Lists of hospitals, schools, BESCOM substations, BWSSB pumping stations or metro stations inside flood-prone zones | NF | n/a | n/a | NF |
| NDMA school safety and hospital safety audit status for Bengaluru | NF (not reached before the search budget ran out) | n/a | n/a | NF |

## 4. Losses and recovery per event (Sendai C/D)

| Event | Fact | Value | Source URL | Date | P/N |
|---|---|---|---|---|---|
| 2019-11-24 Hulimavu lake bund breach | Houses flooded | "nearly 900 houses and apartments" (Hulimavu, Arekere, BTM); BBMP AROs flagged 319 houses as worst hit; Rs 10,000 per family announced | TNM / DH / IBTimes snippets (TNM 112869) | 2019-11-24 | N (snippet; counts conflict) |
| 2022-08-30 ORR flooding | Industry loss claim | about Rs 225 crore, ORR Companies Association letter to CM (4 Sept 2022). Industry estimate, not official. | https://www.udayavani.com/english-news/aug-30-flood-in-bluru-led-to-a-loss-of-rs-225-crore-it-companies-to-cm-bommai (seen via search) | 2022-09 | N |
| 2022 Sept floods | Homes inundated | "nearly 4,000 homes and apartment complexes", at least 75 places, water from 6 overflowing lakes | search snippet (Gulf News/Reuters) | 2022-09 | N (snippet) |
| 2022 Sept floods | Insurance | Bajaj Allianz: Bengaluru property claims up almost 100% and motor claims up by double digits | Gulf News/Reuters snippet | 2022-09 | N (snippet) |
| 2023-05-21 | Deaths | 1 (KR Circle underpass; see section 3) | see section 3 | 2023-05-21 | N |
| 2024-10-22 rain | Houses inundated | 1,079 (CMO statement); waterlogging in 30 regions | https://www.siasat.com/1079-houses-inundated-as-heavy-rain-wrecks-havoc-in-bengaluru-3118215/ | 2024-10-23 | N (quotes CMO) |
| 2024-10-22 rain | Evacuated | about 600 families or 2,500 people from Kendriya Vihar, Yelahanka (603-unit complex); 1 NDRF battalion, 3 SDRF teams, 16 boats | same | 2024-10-23 | N |
| 2024-10-22 rain | Deaths | 9 (Babusapalya under-construction building collapse during heavy rain) | https://thenewsminute.com/amp/story/karnataka/bengaluru-building-collapse-final-missing-body-found-death-toll-rises-to-9 | 2024-10-25 | N |
| 2024-10 Yelahanka | Compensation announced | Rs 10,000 (water entered house), Rs 1 lakh (damaged), Rs 5 lakh (destroyed) | TNM 157968 snippet | 2024-10 | N (snippet) |
| 2025-05-18/19 rain | Rainfall | 105.5 mm in 24 h to 08:30 IST on 19 May (IMD, as cited) | https://watchers.news/2025/05/21/bengaluru-flooding-three-dead-500-homes-damaged/ | 2025-05-21 | N (secondary aggregator) |
| 2025-05-18/19 rain | Deaths | 3 in Bengaluru (2 electrocuted in BTM Layout basement; 1 wall collapse in Whitefield) | same | 2025-05-21 | N |
| 2025-05-18/19 rain | Houses | more than 500 flooded; about 300 partly submerged in Sai Layout; about 100 in Kengeri; 44 cars and 93 two-wheelers swept away | same | 2025-05-21 | N |
| 2025-05 | BBMP initial count | over 150 houses (about 100 in Kengeri) | DH snippet (3548361) | 2025-05 | N (snippet) |
| 2026-04-29 rain and hail | Deaths | 7 at the Bowring hospital wall (TNM). A Business Standard URL slug says the rain "kills 10"; page 403, not verified. | TNM link in section 3; https://www.business-standard.com/india-news/bengaluru-rain-wreaks-havoc-kills-10-wall-collapse-flood-126043000493_1.html (403) | 2026-04-29/30 | N |
| 2026-04-29 rain | Trees | over 170 trees fell; 77 mm in several localities (snippet) | Asianet snippet | 2026-04-30 | N (snippet) |
| Any event | Houses damaged, official GBA/BBMP/Revenue tally per event | NF | n/a | n/a | NF |
| Any event | Official economic loss estimate | NF. CAG: the state "was not in possession of the details of either incident-wise or disaster-wise expenditure". | CAG 2025 ch. V, para 5.5.1 (URL in section 3) | 2025 | P (absence confirmed) |
| Any event | PDNA for a Bengaluru event | NF (none found) | n/a | n/a | NF |
| Any event | Power outage hours, metro closure hours, water-supply interruption hours | NF as official figures. News reports BESCOM complaint surges of 3,000 to 14,000 per storm (undated) and a Purple Line disruption (undated). | DH/TNM/Oneindia snippets | undated | N (snippet) |
| Any event | Parametric or public insurance cover for GBA/BBMP | NF | n/a | n/a | NF |
| State norm | House damage compensation (Karnataka categories) | A (more than 75%): Rs 5,00,000; B2 (25 to 75%, rebuild): Rs 5,00,000; B1 (25 to 75%, repair): Rs 3,00,000; C (15 to 25%): Rs 50,000. SDRF part is Rs 95,100 or Rs 5,200; the state adds the rest. No GPS-verified inspection mechanism. | CAG 2025 ch. V, Table 5.4, para 5.5.2 | 2025 | P |
| Early warning assets | KSNDMC water level sensors on BBMP SWDs: 49 of 100 non-functional, and no data for 5 street sensors (audit verification, Dec 2023). DST-funded Bengaluru urban flood model: Rs 1.61 crore spent (90% on salaries), no forecast model produced. | CAG 2025 ch. V, paras 5.3.3.3 to 5.3.3.4 | 2025 | P |

## 5. Sendai outcome indicators

- **A-1, deaths per 100,000.** No sourced annual count of disaster deaths for Bengaluru or GBA was found (NF). The figure below is event-level and illustrative only. It is not a Sendai annual rate.
  - 29 April 2026 Bowring wall: 7 deaths / 8,495,492 (BBMP Census 2011) x 100,000 = **0.082 per 100,000 (computed)**.
  - Caveats: the denominator is 15 years old and covers BBMP, not GBA, so the 2026 rate is overstated. Deaths elsewhere in the city that day are not verified.
- **Event deaths found (N, not a complete series):** 2023: 1 (21 May); 2024: 9 (22 Oct, building collapse in rain); 2025: 3 (18 to 19 May); 2026: 7 (29 April, Bowring). Other deaths in these years are not counted, so do not sum these as annual totals.
- **B-1, people affected.** NF officially. The only official-sourced partial figure is about 2,500 evacuated from Kendriya Vihar (CMO, Oct 2024, via Siasat).
- **C, direct economic loss.** NF officially. The industry claim of Rs 225 crore for ORR on 30 Aug 2022 is not an official loss figure.
- **D, critical infrastructure and service disruption.** NF officially.

## 6. Valleys, tank cascades, upstream lakes

| Fact | Value | Source URL | Date | P/N |
|---|---|---|---|---|
| Watersheds | Bengaluru sits on ridges delineating four watersheds: Hebbal, Koramangala, Challaghatta, Vrishabhavathi | CAG Report No. 2 of 2021, ch. 1 (URL in section 2) | 2021 | P |
| Valley outflows | K&C and Hebbal valleys join at Nagondanahalli and flow to the Dakshina Pinakini. Vrishabhavathi joins the Arkavathi (a Cauvery tributary). | same | 2021 | P |
| Water yield by valley | Vrishabhavathi 49.5%, K&C 35.2%, Hebbal 15.3%; total about 14.80 TMC per year | same (citing IISc ENVIS TR 114, 2016) | 2021 | P |
| Drain network | 842 km primary and secondary (BBMP SWD records); 856.74 km in the drain master plan, including drains outside BBMP used for hydraulic analysis. BBMP holds no record of tertiary drain length. | same | 2021 | P |
| Water bodies | 1,452 water bodies, 35 TMC (early 1800s), down to 194 (2016), 5 TMC, with current capacity 1.2 TMC because of siltation (741 sq km extent) | same (citing IISc 2016) | 2021 | P |
| Valley catchment areas | Hebbal 207 sq km, Vrishabhavathi 165 sq km, K&C 255 sq km | search summary of IISc ENVIS pages (wgbis.ces.iisc.ac.in ETR 114/123); not fetched | 2016/2017 | P (academic) unverified |
| Drain length lost | K&C and Vrishabhavathi valleys lost close to 50% of drain length (CAG, as reported) | DH snippet (1146869; page 403) | 2022 | N (snippet) |
| Flood spots mapped to valleys from an official source | NF | n/a | n/a | NF |
| Upstream lakes outside GBA (BMRDA) feeding GBA flooding | NF (no official list found) | n/a | n/a | NF |
| Lake breach: Hulimavu | 24 Nov 2019, bund breach; see section 4 | snippets | 2019 | N |
| Lake overflow: Yelahanka / Kendriya Vihar | Oct 2024. Reports link it to Yelahanka lake water and a collapsed compound wall. Some outlets link it to other lakes, so the cause is not settled. Not confirmed as a waste weir failure. | TNM / DH snippets; Siasat (evacuation) | 2024-10 | N |
| Open valley or watershed GeoJSON | NF as a downloadable licensed vector. OpenCity lists a "Koramangala-Challaghatta Valley Watershed Map" as CC BY-NC-SA 4.0 (Dec 2022), but it appears to be a PDF map and the site returned 403, so it was not downloaded. data.gov.in has national watershed shapefiles (would need clipping; licence not checked). | https://data.opencity.in/dataset/hydrology-and-rivers-maps-for-bengaluru ; https://www.data.gov.in/resource/shape-watershed-boundaries-india | 2022 / NF | NF |

## 7. Candidate watch indicators (document-based targets only)

| Indicator | Target | Basis document | Status / data |
|---|---|---|---|
| Flood-prone locations with mitigation completed | 209 of 209 (the BBMP Administrator said the remaining 43 "must be addressed immediately") | TNM 2025-05-20, reporting the BBMP meeting of 6 May 2025 | 166 of 209 (May 2025). 2026 status NF. |
| KSNDMC SWD water-level sensors functional | 100 of 100, plus data from the 5 street sensors (CAG Recommendation 11: ensure proper functioning) | CAG PA Disaster Management in Karnataka 2025, ch. V | 51 of 100 functional (Dec 2023 audit). Current NF. |
| Bengaluru urban flood forecast model delivered | Model in operation (DST-funded project scope) | CAG 2025, para 5.3.3.3 | Not delivered as of Dec 2023 |
| Safety audit of houses and infrastructure in flood-vulnerable areas | Audit carried out (the government accepted the concept in Jan 2024) | CAG 2025, para 5.4.3 | NF |
| Incident-wise disaster expenditure published | Maintained and published per incident | CAG 2025, para 5.5.1 | Not maintained (per CAG) |
| Post-Bowring health building inspection report | Status report filed in 15 days (due about mid-May 2026) and published | Health Dept order, via TNM 2026-05-06 | Report or findings NF |
| Underpass closure protocol (barriers) | No vehicle entry when flooded. Target wording in an official SOP is NF. | BBMP boom-barrier plan after 2023 death (DH snippet) | NF |
| Disaster deaths per 100,000 (Sendai A-1) | Reduce (Sendai Target A). No local numeric target found. | Sendai Framework | Annual numerator NF |

## 8. NF list (not found or not verifiable)

1. Current official KSDB count of notified and non-notified slums in GBA, with population and households.
2. Any official count of slums on raja kaluve banks or in flood-prone areas.
3. An openly licensed slum-location GeoJSON or CSV with coordinates.
4. Census 2011 BBMP area in sq km. Official 2026 population projection for Bengaluru, BBMP, GBA or the district.
5. Official lists of hospitals, schools, BESCOM substations, BWSSB pumping stations or metro stations in flood zones.
6. Official BTP or GBA list of flood-prone underpasses and RUBs.
7. NDMA school safety and hospital safety audit status for Bengaluru.
8. Findings of the post-Bowring hospital building audit.
9. Official per-event houses damaged, people affected and economic loss for 2022, 2024, 2025 and 2026.
10. Any PDNA for a Bengaluru event.
11. Official power-outage hours, metro closure hours and water-supply interruption hours per event.
12. Parametric or public insurance cover held by GBA, BBMP or the state for Bengaluru.
13. Annual disaster deaths for Bengaluru, and therefore an annual Sendai A-1 rate.
14. An official mapping of flood spots to valleys.
15. An official list of upstream BMRDA lakes feeding GBA flooding.
16. A recorded waste-weir failure at Yelahanka lake (cause disputed in reporting).
17. A downloadable, licensed valley or watershed GeoJSON (OpenCity blocked; KC map likely PDF, CC BY-NC-SA 4.0).
18. The CAG 2025 Disaster Management report number (chapter PDF fetched; report number not confirmed).
