// GBA Disaster War Room: verified fact base.
// Every figure carries a source id (see SRC). Type: P = primary record, N = news report.
// Gaps are written as NF (not found). Edit this file, then run `python3 check.py`.
window.WR = {
asOf: "18 Dec 2026",
headline: "2,330 drain encroachments removed, about 120 a year. About 630 a year were added to the list since 2022. The list grows faster than it shrinks.",
headlineCalc: {text:"Removed or resolved since 2016-17: 1,999 (13 Sep 2022, High Court filing) and 2,326 (20 May 2025, officials). That is 327 in 2.68 years, about 122 a year (computed). From the Oct 2022 filing (2,052) the rate is about 107 a year. Officials added 556 cases from Sep 2022 to Aug 2023 and 1,134 after that: about 1,690 in 2.68 years, about 630 a year (computed). Known total in May 2025: about 4,300, with about 1,970 still in place. With no new cases, 1,970 at 107 to 122 a year takes 16 to 18 years. The record does not say how much of the rise is new encroachment and how much is new survey. By the status rule of this site, this duty is Behind (54% removed).", s:["dh_hc2022","hc_2022","tnm_may25"]},
headlineDraft: false,

// ---------- Sources ----------
SRC: {
  gba_act:   ["Greater Bengaluru Governance Act 2024 (Karnataka Act 36 of 2025)", "https://prsindia.org/files/bills_acts/acts_states/karnataka/2025/Act36of2025KA.pdf", "P", "24 Apr 2025"],
  dm_act:    ["Disaster Management Act 2005", "https://ndma.gov.in/sites/default/files/PDF/DM_act2005.pdf", "P", "2005"],
  dm_amend:  ["Disaster Management (Amendment) Bill 2024, PRS (s.41A text)", "https://prsindia.org/billtrack/the-disaster-management-amendment-bill-2024", "P", "2025"],
  pib_udma:  ["Rajya Sabha reply, MoS Home: only Karnataka has constituted a UDMA", "https://pib.gov.in/PressReleasePage.aspx?PRID=2226438", "P", "11 Feb 2026"],
  dh_udma:   ["Deccan Herald: Govt constitutes new DM authority under BBMP", "https://www.deccanherald.com/india/karnataka/bengaluru/govt-constitutes-new-disaster-management-authority-under-bbmp-3619805", "N", "8 Jul 2025"],
  cag25_2:   ["CAG Report 08 of 2025, Disaster Management in Karnataka, Ch II", "https://cag.gov.in/uploads/download_audit_report/2025/Chapter---II-Institutional-framework-and-Capacity-building-0694513dd279ce7.24138137.pdf", "P", "17 Dec 2025"],
  cag25_3:   ["CAG Report 08 of 2025, Ch III Financial resources", "https://cag.gov.in/uploads/download_audit_report/2025/Chapter---III-Financial-resources-and-Utilisation-0694513dd546d02.17872728.pdf", "P", "17 Dec 2025"],
  cag25_5:   ["CAG Report 08 of 2025, Ch V Flood and rain hazard", "https://cag.gov.in/uploads/download_audit_report/2025/Chapter---V-Flood-and-rain-hazard-0694513dd5f7181.15355983.pdf", "P", "17 Dec 2025"],
  cag25_es:  ["CAG Report 08 of 2025, Executive Summary", "https://cag.gov.in/uploads/download_audit_report/2025/Preface-and-Executive-summary-0694513dcca0704.22562094.pdf", "P", "17 Dec 2025"],
  cag21:     ["CAG Report 2 of 2021, Storm water management in Bengaluru, Executive Summary", "https://cag.gov.in/uploads/download_audit_report/2021/2.%20Executive%20Summary-061430463965e68.70381499.pdf", "P", "15 Sep 2021"],
  ksndmc_uf: ["KSNDMC, Urban Flood Monitoring note", "https://ksndmc.org/Content/Documents/General/Urban%20Flood%20Monitoring.pdf", "P", "undated"],
  ksndmc_24: ["KSNDMC Annual district-wise report 2024 (via OpenCity)", "https://data.opencity.in/dataset/add12285-3c75-41f0-b035-7ca5f216a2cd/resource/afbc50ef-a0a0-47aa-b802-2e0dd8df632e/download/annual-district-wise-reports_2024.pdf", "P", "2024"],
  hap26:     ["Karnataka Heat Action Plan 2026", "https://ksndmc.org/Content/Documents/General/Karnataka_HAP_2026.pdf", "P", "2026"],
  ndma_uf:   ["NDMA Guidelines: Management of Urban Flooding", "https://ndma.gov.in/sites/default/files/PDF/Guidelines/management_urban_flooding.pdf", "P", "Sep 2010"],
  pib_sdrf:  ["MHA/PIB annexure: SDRF and NDRF allocations and releases by state", "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc202684944601.pdf", "P", "4 Aug 2026"],
  fc16v1:    ["16th Finance Commission Report Vol I, Table 11.2", "https://www.indiabudget.gov.in/doc/16fcvol1.pdf", "P", "Feb 2026"],
  fc16v2:    ["16th Finance Commission Report Vol II, Annexure 11.2", "https://www.indiabudget.gov.in/doc/16fcvol2.pdf", "P", "Feb 2026"],
  wb_pr:     ["World Bank press release, Karnataka Water Security and Resilience Program", "https://www.worldbank.org/en/news/press-release/2025/06/24/new-world-bank-program-to-improve-water-security-for-over-4-million-people-in-india-s-tech-hub-bengaluru", "P", "24 Jun 2025"],
  wb_pid:    ["World Bank Program Information Document P506272", "https://documents1.worldbank.org/curated/en/099011525012540896/pdf/P5062721e44aa1081befb1821964896c6a.pdf", "P", "15 Jan 2025"],
  wb_api:    ["World Bank projects registry, P506272 (status Pipeline, commitment 0 on 18 Dec 2026)", "https://search.worldbank.org/api/v2/projects?format=json&id=P506272", "P", "18 Dec 2026"],
  dh_ndmf:   ["Deccan Herald: Armed with Rs 238 crore NDMF grant, BBMP plans 47 works", "https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Farmed-with-rs-238-crore-ndmf-grant-bbmp-plans-47-flood-mitigation-works-3457632", "N", "2025"],
  dh_tender: ["Deccan Herald: BBMP flood project tenders scrapped over graft allegations", "https://www.deccanherald.com/india/karnataka/bengaluru/bbmps-flood-project-tenders-scrapped-over-graft-allegations-3660015", "N", "Aug 2025"],
  tnm_bud26: ["The News Minute: Karnataka Budget 2026, what is in it for Bengaluru", "https://www.thenewsminute.com/karnataka/karnataka-budget-2026-what-is-in-it-for-bengaluru", "N", "6 Mar 2026"],
  tnm_bud25: ["The News Minute: Bengaluru gets Rs 7,000 cr in budget", "https://www.thenewsminute.com/karnataka/bengaluru-gets-rs-7000-cr-in-budget-new-special-purpose-vehicle-to-monitor-funds", "N", "7 Mar 2025"],
  tnm_gbabud:["The News Minute: GBA budget 2026, East and Central corporations", "https://www.thenewsminute.com/karnataka/gba-budget-2026-how-bengalurus-east-and-central-corporations-plan-to-reshape-the-city", "N", "27 Mar 2026"],
  dh_bud22:  ["Deccan Herald: Govt sanctions 359 works to strengthen SWDs", "https://www.deccanherald.com/india/karnataka/bengaluru/karnataka-govt-sanctions-359-works-to-strengthen-swds-1118534.html", "N", "2022"],
  dh_bud23:  ["Deccan Herald: Rs 3,000 crore allocated for Bengaluru flood control", "https://www.deccanherald.com/india/karnataka/bengaluru/rs-3000-crore-allocated-for-bengaluru-flood-control-1192489.html", "N", "Feb 2023"],
  tnm_bbmp23:["The News Minute: BBMP budget 2023, funds to make Bengaluru flood resistant", "https://www.thenewsminute.com/karnataka/bbmp-budget-2023-funds-allotted-make-bengaluru-flood-resistant-174002", "N", "2 Mar 2023"],
  dh_bbmp25: ["Deccan Herald: Govt approves BBMP budget after Rs 1,806.66 cr cut", "https://www.deccanherald.com/india/karnataka/bengaluru/karnataka-government-approves-bbmp-budget-after-rs-180666-cr-cut-3477254", "N", "2025"],
  dh_comp22: ["Deccan Herald: Flood-hit residents get Rs 26.74 crore from BBMP", "https://www.deccanherald.com/india/karnataka/bengaluru/flood-hit-residents-get-rs-2674-crore-from-bbmp-1136751.html", "N", "2022"],
  sdrf_norm: ["MHA SDRF/NDRF norms 2022-26 (circular copy)", "https://wbiwd.gov.in/uploads/circular/circ_1667547155.pdf", "P", "10 Oct 2022"],
  print_8l:  ["ThePrint: disaster death compensation doubled to Rs 8 lakh", "https://theprint.in/india/uttarakhand-disaster-death-compensation-doubled-to-rs-8-lakh-aid-for-damaged-houses-hiked/3096413/", "N", "2026"],
  tnm_apr26: ["The News Minute: Bengaluru logs highest ever April rain, storms kill 10", "https://www.thenewsminute.com/karnataka/bengaluru-logs-highest-ever-april-rain-as-storms-unleash-flooding-and-kill-10", "N", "30 Apr 2026"],
  siasat_may26:["Siasat: auto driver killed after compound wall collapses", "https://www.siasat.com/bengaluru-auto-driver-killed-after-compound-wall-collapses-during-heavy-rain-3479496/", "N", "29 May 2026"],
  kk_may26: ["Kerala Kaumudi: child dies of electrocution after power line snaps (single source; archived copy)", "http://web.archive.org/web/20260519144705/https://keralakaumudi.com/en/india/general/bengaluru-rain-horror-child-dies-of-electrocution-after-power-line-snaps-onto-road-1749897", "N", "19 May 2026"],
  fed_may25: ["The Federal: Bengaluru floods toll rises to 3", "https://thefederal.com/category/states/south/karnataka/bengaluru-floods-toll-rises-to-3-child-elderly-man-electrocuted-more-rain-187800", "N", "20 May 2025"],
  tnm_may25: ["The News Minute: May 2025 rain and city infrastructure", "https://www.thenewsminute.com/karnataka/bengalurus-infra-fails-crucial-rain-test-crumbles-before-monsoon-arrives", "N", "20 May 2025"],
  may25_rec: ["Asianet Newsable: highest ever May rainfall 307.9 mm", "https://newsable.asianetnews.com/karnataka-news/bengaluru-records-highest-ever-may-rainfall-at-307-9-mm-breaks-2023-record/articleshow-5igw5zp", "N", "26 May 2025"],
  dh_babu:   ["Deccan Herald: Babusapalya building collapse toll rises to 9", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-death-toll-in-babusapalya-building-collapse-rises-to-9-3248506", "N", "25 Oct 2024"],
  tnm_oct24: ["The News Minute: building collapse as record rain lashes city", "https://www.thenewsminute.com/karnataka/bengaluru-building-collapse-one-dead-five-missing-as-record-rain-lashes-city", "N", "22 Oct 2024"],
  dh_kengeri:["Deccan Herald: Rs 5 lakh to kin of children drowned in Bengaluru lake", "https://deccanherald.com/india/karnataka/karnataka-govt-announces-rs-5-lakh-compensation-to-kin-of-children-who-drowned-in-bengaluru-lake-3245858", "N", "Oct 2024"],
  tnm_stamp: ["The News Minute: stampede commission finds fault with police, RCB, organisers", "https://www.thenewsminute.com/karnataka/bengaluru-stampede-commission-finds-fault-with-police-rcb-organisers", "N", "Jul 2025"],
  sf_cunha:  ["South First: Cabinet accepts D'Cunha panel report", "https://thesouthfirst.com/karnataka/karnataka-cabinet-accepts-dcunha-panel-report-on-chinnaswamy-stampede-rcb-ksca-police-officials-held-liable", "N", "24 Jul 2025"],
  dte_2022: ["Down To Earth: why Bengaluru is flooding repeatedly", "https://downtoearth.org.in/climate-change/multiple-troughs-la-nina-why-bengaluru-is-flooding-repeatedly-this-monsoon-84742", "N", "Sep 2022"],
  quint_akh: ["The Quint: woman electrocuted on a waterlogged road, Sep 2022", "https://www.thequint.com/news/india/bengaluru-woman-akhila-electrocuted-dead-after-two-wheeler-slips-on-waterlogged-road", "N", "Sep 2022"],
  orrca:     ["Udayavani: Aug 30 flood led to Rs 225 crore loss, IT companies to CM (archived copy)", "https://web.archive.org/web/20220904024335/https://www.udayavani.com/english-news/aug-30-flood-in-bluru-led-to-a-loss-of-rs-225-crore-it-companies-to-cm-bommai", "N", "1 Sep 2022"],
  wx_2022: ["Weather.com: Bengaluru received record 1,958 mm in 2022 (archived copy)", "http://web.archive.org/web/20231001210550/https://weather.com/en-IN/india/news/news/2023-01-10-bengaluru-received-record-rainfall-of-1958-mm-in-2022", "N", "10 Jan 2023"],
  tnm_2017:  ["The News Minute: record rainfall within 24 hours, Aug 2017", "https://www.thenewsminute.com/article/184-cm-rain-bengaluru-breaks-its-record-highest-rainfall-received-within-24-hours-66812", "N", "Aug 2017"],
  bs_jun24:  ["Business Standard: wettest June day in 133 years", "https://www.business-standard.com/india-news/bengaluru-rains-break-133-yr-old-record-city-registers-wettest-june-day-124060300279_1.html", "N", "3 Jun 2024"],
  tnm_kv:    ["The News Minute: Kendriya Vihar floods for the third time in a month", "https://www.thenewsminute.com/karnataka/bengalurus-kendriya-vihar-apartments-in-yelahanka-flood-for-the-third-time-in-a-month", "N", "Oct 2024"],
  heat24:    ["Deccan Herald: Bengaluru hit 38.5 C on Sunday", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-maximum-temperature-hit-385-degree-celsius-on-sunday-imd-2998652", "N", "29 Apr 2024"],
  water24:   ["Oneindia: 6,900 borewells dry, CM", "https://oneindia.com/bengaluru/bengaluru-battles-water-shortage-6-900-borewells-dry-karnataka-cm-siddaramaiah-announces-emergency-3777429.html", "N", "Mar 2024"],
  fire25:    ["Tribune: 5 killed in Nagarthpete fire", "https://www.tribuneindia.com/news/india/5-killed-as-fire-breaks-out-at-plastic-articles-manufacturing-unit-in-bengaluru", "N", "Aug 2025"],
  dh_fire24: ["Deccan Herald: is Bengaluru prepared for fire emergencies", "https://www.deccanherald.com/india/karnataka/bengaluru/is-bengaluru-prepared-for-fire-emergencies-3428002", "N", "2024"],
  quake26:   ["News Karnataka: M3.0 earthquake near Bengaluru, no damage", "https://newskarnataka.com/bengaluru/magnitude-3-0-earthquake-strikes-near-bengaluru-no-damage-expected/23102026/", "N", "23 Oct 2026"],
  bmtpc:     ["BMTPC Vulnerability Atlas, Karnataka earthquake map", "https://vai.bmtpc.org/map/eqmap/EQ_KARNATAKA.pdf", "P", "2019"],
  hc_2022:   ["Udayavani/PTI: 2,052 encroachments cleared, BBMP tells HC (archived copy)", "https://web.archive.org/web/20221013043310/https://www.udayavani.com/english-news/2052-encroachments-cleared-bbmp-tells-hc", "N", "Oct 2022"],
  dh_hc2022: ["Deccan Herald: nearly 2k violations cleared, BBMP tells HC", "https://www.deccanherald.com/india/karnataka/bengaluru/nearly-2k-violations-cleared-since-2016-17-bbmp-tells-karnataka-hc-1145522.html", "N", "Sep 2022"],
  nie_lakes: ["New Indian Express: 472 acres of lake land encroached, 17 acres reclaimed", "https://www.newindianexpress.com/cities/bengaluru/2025/Jul/29/472-acres-of-lake-land-encroached-in-bengaluru-but-only-17-acres-reclaimed", "N", "29 Jul 2025"],
  tnm_koliwad:["The News Minute: Bengaluru has lost more than 10,000 acres of water bodies", "https://www.thenewsminute.com/karnataka/bengaluru-has-lost-more-10000-acres-water-bodies-encroachments-72052", "N", "2017"],
  iisc_lakes:["IISc ENVIS: wetlands of Greater Bangalore (207 to 93 water bodies)", "https://wgbis.ces.iisc.ac.in/energy/water/paper/ETR95/wetlands.html", "P", "2010 to 2016"],
  iisc_lc:   ["IISc ENVIS: land cover change 1973 to 2016", "https://wgbis.ces.iisc.ac.in/energy/water/paper/ETR114/section5.html", "P", "2016"],
  dh_182:    ["Deccan Herald: BBMP identifies 182 flood-critical spots", "https://www.deccanherald.com/india/karnataka/bengaluru/bbmp-identifies-182-flood-critical-spots-753332.html", "N", "2019"],
  dh_209:    ["Deccan Herald: 209 areas in city flood prone, says BBMP", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-209-areas-in-city-flood-prone-says-bbmp-870826.html", "N", "2020"],
  oi_198:    ["Oneindia: 198 places identified as flood prone", "https://www.oneindia.com/bengaluru/bengaluru-flood-areas-198-places-identified-as-flood-prone-spots-3826041.html", "N", "2023"],
  oi_sep26:  ["Oneindia: roads flooded, 15 Sep 2026", "https://www.oneindia.com/bengaluru/bengaluru-rains-roads-flooded-traffic-hit-but-who-will-answer-8206067.html", "N", "15 Sep 2026"],
  dks_166:   ["Asianet Newsable: 70% of flood prone areas fixed, says DK Shivakumar", "https://newsable.asianetnews.com/amp/karnataka-news/bengaluru-rain-70-of-flood-prone-areas-fixed-says-dk-shivakumar-as-city-braces-for-more-rain-kmv/articleshow-dg49t36", "N", "20 May 2025"],
  nk_apr26:  ["News Karnataka: finish flood works by May or face suspension", "https://newskarnataka.com/bengaluru/finish-flood-works-by-may-or-face-suspension-bengaluru-warns-engineers/13042026/", "N", "13 Apr 2026"],
  week_kbg:  ["The Week/PTI: complete most road projects by Feb 2027, Minister Gowda", "https://www.theweek.in/wire-updates/national/2026/11/25/complete-most-bengaluru-road-projects-by-feb-2027-minister-gowda-to-civic-bodies.html", "N", "25 Nov 2026"],
  air_cm:    ["All India Radio: D K Shivakumar sworn in as Karnataka CM", "https://newsonair.gov.in/d-k-shivakumar-sworn-in-as-karnataka-chief-minister/", "P", "3 Jun 2026"],
  sf_port:   ["South First: portfolio allocation, Krishna Byre Gowda in charge of Bengaluru", "https://thesouthfirst.com/karnataka/portfolio-allocation-dk-shivakumar-keeps-finance-krishna-byre-gowda-in-charge-of-bengaluru/", "N", "Jun 2026"],
  outlook_port:["Outlook: portfolios for Karnataka cabinet announced", "https://www.outlookindia.com/national/portfolios-for-karnataka-cabinet-announced-cm-shivakumar-keeps-finance-kharge-gets-home", "N", "Jun 2026"],
  tnm_gba:   ["The News Minute: GBA to replace BBMP from Sept 2", "https://www.thenewsminute.com/karnataka/gba-to-replace-bbmp-from-sept-2-maheshwar-rao-will-be-new-commissioner", "N", "27 Aug 2025"],
  im_nov26:  ["Indian Masterminds: Karnataka IAS reshuffle, Anjum Parwez Revenue", "https://indianmasterminds.com/news/karnataka-ias-reshuffle-anjum-parwez-revenue-253965/", "N", "28 Nov 2026"],
  elets_lp:  ["eGov: Lakshmipriya GBA Special Commissioner (Disaster Management)", "https://egov.eletsonline.com/2026/11/lakshmipriya-gba-special-commissioner/", "N", "7 Nov 2026"],
  igv_jun26: ["Indian Grapevine: Karnataka IAS transfers, Bengaluru Urban, BWSSB", "https://indiangrapevine.com/karnataka-ias-transfers-bengaluru-urban-bwssb-kptcl", "N", "8 Jun 2026"],
  sec_dsr:   ["The Secretariat: D S Ramesh profile", "https://thesecretariat.in/bureautrack/d-s-ramesh-01kn914002", "N", "2025"],
  sec_psk:   ["The Secretariat: Pommala Sunil Kumar profile", "https://thesecretariat.in/bureautrack/pommala-sunil-kumar-01kn110k04", "N", "2025"],
  sec_knr:   ["The Secretariat: K N Ramesh profile", "https://thesecretariat.in/bureautrack/k-n-ramesh-01kn815023", "N", "2025"],
  im_oct26:  ["Indian Masterminds: six officers reshuffled, Shilpa Nag to West", "https://indianmasterminds.com/news/karnataka-ias-transfers-2026-six-officers-reshuffle-246953/", "N", "31 Oct 2026"],
  im_bda:    ["Indian Masterminds: Manivannan appointed BDA Commissioner", "https://indianmasterminds.com/news/karnataka-ias-manivannan-p-appointed-bda-commissioner-with-concurrent-charge-amidst-crucial-infrastructure-push-120702/", "N", "31 May 2025"],
  im_pol:    ["Indian Masterminds: R Hithendra, five police commissionerates", "https://indianmasterminds.com/news/karnataka-ips-transfers-r-hithendra-bengaluru-five-police-commissionerates-251460/", "N", "18 Nov 2026"],
  kla:       ["Karnataka Legislative Assembly, list of members as on 01-09-2026", "https://kla.kar.nic.in/assembly/member/16membersaddress_eng.pdf", "P", "1 Sep 2026"],
  cm_mps:    ["Citizen Matters: Bengaluru MPs 2024", "https://citizenmatters.in/lok-sabha-elections-2024-mps-bjp-tejasvi-surya-shobha-karandlaje-pc-mohan-cn-manjunath", "N", "6 Jun 2024"],
  tnm_sc1:   ["The News Minute: hold Bengaluru municipal polls by June 30, SC", "https://www.thenewsminute.com/karnataka/hold-bengaluru-municipal-polls-by-june-30-supreme-court-tells-karnataka", "N", "12 Jan 2026"],
  tnm_sc2:   ["The News Minute: polls postponed till August 31", "https://www.thenewsminute.com/karnataka/bengaluru-city-corporation-elections-postponed-till-august-31", "N", "20 May 2026"],
  verd_sc3:  ["Verdictum: deadline extended to December 2026", "https://www.verdictum.in/amp/supreme-court/deadline-for-bengaluru-five-city-corporation-election-extended-1617929", "N", "17 Jul 2026"],
  siasat_sec:["Siasat: SEC seeks SC nod to extend GBA polls deadline", "https://www.siasat.com/karnataka-sec-seeks-sc-nod-to-extend-gba-civic-polls-deadline-3576594/amp/", "N", "13 Nov 2026"],
  dc_sc4:    ["Deccan Chronicle: SC slams SEC over delay, seeks schedule", "https://www.deccanchronicle.com/amp/legalnews/sc-slams-karnataka-sec-over-delay-in-bengaluru-civic-polls-seeks-schedule-2013783", "N", "14 Dec 2026"],
  tnm_sc5:   ["The News Minute: all kinds of delaying tactics, SC rebukes SEC", "https://www.thenewsminute.com/karnataka/all-kinds-of-delaying-tactics-sc-rebukes-karnataka-sec-over-bengaluru-civic-polls", "N", "16 Dec 2026"],
  dh_369:    ["Deccan Herald: five corporations to have 369 wards", "https://www.deccanherald.com/india/karnataka/bengaluru/greater-bengaluru-areas-five-corporations-to-have-369-wards-3803924", "N", "Nov 2025"],
  ll_hc2022: ["LiveLaw: Karnataka HC on SWD encroachments", "https://www.livelaw.in/news-updates/karnataka-high-court-storm-water-drains-encroachments-lakes-pollution-209118", "N", "13 Sep 2022"],
  hc_2023:   ["Karnataka HC, Avenue Supermarts v BBMP, NC 2023:KHC:42431 (judgment)", "https://www.livelaw.in/pdf_upload/drains-508713.pdf", "P", "23 Nov 2023"],
  dh_loka25: ["Deccan Herald: Lokayukta slams BBMP, BWSSB over floods", "https://www.deccanherald.com/india/karnataka/bengaluru/lokayukta-slams-bbmp-bwssb-over-floods-3555305", "N", "24 May 2025"],
  dh_lokakr: ["Deccan Herald: Lokayukta names top officials in KR Circle underpass case", "https://www.deccanherald.com/india/karnataka/bengaluru/karnataka-lokayukta-names-top-officials-in-kr-circle-underpass-case-3992516", "N", "30 Apr 2026"],
  dh_lokabow: ["Deccan Herald: Bowring wall collapse, Lokayukta to register suo motu case against senior officials", "https://www.deccanherald.com/india/karnataka/bengaluru/bowring-hospital-wall-collapse-lokayukta-to-book-chief-secretary-gba-chief-commissioner-and-top-officials-in-suo-motu-case-3986274", "N", "30 Apr 2026"],
  nk_loka250:["News Karnataka: Lokayukta raids 13 sites in Rs 250 crore civil works case", "https://newskarnataka.com/bengaluru/lokayukta-raids-13-sites-in-%e2%82%b9250-crore-civil-works-scam-in-bengaluru/12112025/", "N", "12 Nov 2025"],
  ktcda_bill:["KTCDA (Amendment) Bill 2025, LA Bill 33 of 2025", "https://prsindia.org/files/bills_acts/bills_states/karnataka/2025/Bill33of2025KA.pdf", "P", "2025"],
  hans_wp:   ["Hans India: HC notices over amendments diluting protection of lakes and drains", "https://www.thehansindia.com/news/cities/bengaluru/karnataka-hc-issues-notices-to-centre-state-over-amendments-diluting-protection-of-lakes-stormwater-drains-1151248", "N", "14 Dec 2026"],
  dh_swdbuf: ["Deccan Herald: buffer zones around stormwater drains halved, final notification", "https://www.deccanherald.com/india/karnataka/bengaluru-reduces-buffer-zones-around-stormwater-drains-by-half-final-notification-issued-3767043", "N", "2025"],
  mongabay_buf:["Mongabay: concern over size-based buffer zones", "https://india.mongabay.com/2025/12/environmentalists-concerned-over-size-based-buffer-zones-for-water-bodies/", "N", "2 Dec 2025"],
  ngt2016:   ["NGT order, Forward Foundation v State of Karnataka", "https://indiaenvironmentportal.org.in/in-court/order-of-the-national-green-tribunal-regarding-construction-projects-coming-around-lakes-and-wetlands-karnataka-04052016", "P", "4 May 2016"],
  ll_sc2019: ["LiveLaw: SC sets aside NGT order enlarging buffer zones", "https://www.livelaw.in/top-stories/sc-sets-aside-ngt-order-enlarging-buffer-zones-around-bengaluru-water-bodies-143346", "N", "5 Mar 2019"],
  prs_crowd: ["PRS: Karnataka Crowd Control Bill 2025", "https://prsindia.org/bills/states/the-karnataka-crowd-control-management-of-crowds-at-events-and-places-of-assembly-bill-2025", "P", "2025"],
  bb_stamp:  ["Bar and Bench: HC closes suo motu PIL on stampede", "https://www.barandbench.com/news/karnataka-high-court-closes-suo-motu-pil-on-chinnaswamy-stadium-stampede", "N", "23 Feb 2026"],
  prs_pp26:  ["Karnataka Public Property Bill 2026, LA Bill 45 of 2026", "https://prsindia.org/files/bills_acts/bills_states/karnataka/2026/Bill45of2026KA.pdf", "P", "2026"],
  ll_pp26:   ["LiveLaw: bills passed regulating use of public property", "https://www.livelaw.in/news-updates/bills-passed-regulating-use-govt-premises-public-property-compulsory-registration-associations-562125", "N", "11 Dec 2026"],
  prs_fire23:["Karnataka Fire Force (Amendment) Bill 2023", "https://prsindia.org/files/bills_acts/bills_states/karnataka/2023/Bill3of2023Karnataka.pdf", "P", "2023"],
  hc_tree:   ["Karnataka HC WP 17877/2023 (tree officer SOP cited)", "https://www.livelaw.in/pdf_upload/wp17877-23-09-11-2023-509465.pdf", "P", "2023"],
  ll_pothole:["LiveLaw: Karnataka HC pothole crisis", "https://www.livelaw.in/high-court/karnataka-high-court/karnataka-high-court-pothole-crisis-bbmp-claims-potholes-545776", "N", "14 Aug 2026"],
  udaya_rules: ["Udayavani: HC raps state for failing to frame rules under the DM Act", "https://english.udayavani.com/article/ktaka-hc-raps-state-govt-for-failing-to-frame-rules-under-disaster-management-act/724782", "N", "Oct 2019"],
  imd_pr22:  ["IMD press release, 5 Sep 2022 (archived copy)", "https://web.archive.org/web/20260306044200/https://internal.imd.gov.in/press_release/20220905_pr_1808.pdf", "P", "5 Sep 2022"],
  rti: ["Right to Information Act 2005 (CIC copy)", "https://cic.gov.in/sites/default/files/RTI-Act_English.pdf", "P", "2005"],
  clpr_cag:  ["Karnataka HC, Citizens Action Group v State, WP 38401/2014 (CLPR)", "https://clpr.org.in/wp-content/uploads/2022/11/SUBSTANTIVE-Citizens-Action-Group.pdf", "P", "2022"],
  esg_lakes: ["Karnataka HC, ESG v State, WP 817/2008 (lakes)", "https://indiaenvironmentportal.org.in/reports-and-documents/preservation-of-lakes-in-the-city-of-bangalore", "P", "11 Apr 2012"],
  ndma_heat: ["NDMA heat wave action plan guidelines", "https://ndma.gov.in/sites/default/files/PDF/Guidelines/heatwaveguidelines.pdf", "P", "2019"],
  bharatlas: ["bharatlas (Urban Morph), open India layers", "https://bharatlas.com", "P", "17 Dec 2026"],
  opencity_w:["OpenCity: GBA wards delimitation 2025", "https://data.opencity.in/dataset/gba-wards-delimitation-2025", "P", "Nov 2025"],
  jana:      ["Janaagraha ward-info-dashboard (mirror of OpenCity flood, lake, fire layers)", "https://github.com/janaonline/ward-info-dashboard", "P", "2025"],
  osm:       ["OpenStreetMap contributors (ODbL)", "https://www.openstreetmap.org/copyright", "P", "Dec 2026"],
  tlap:      ["Karnataka State Thunderstorm and Lightning Action Plan 2025-26 (KSNDMC, Revenue DM)", "https://ksndmc.org/Content/Documents/General/LIGHTNING-ACTION%20PLAN-English-2025-26.pdf", "P", "2025"],
  cag25_7:   ["CAG Report 08 of 2025, Ch VII Other disasters (lightning)", "https://cag.gov.in/uploads/download_audit_report/2025/Chapter---VII-Other-disasters-affecting-the-state-0694513dd67e743.67166520.pdf", "P", "17 Dec 2025"],
  ndma_tlsd: ["NDMA Guidelines: Thunderstorm and Lightning, Squall, Dust, Hailstorm and Strong Winds (GIDM copy; may need a browser)", "https://gidm.gujarat.gov.in/sites/default/files/educate_your_self_document/3Guidelines%20on%20Prevention%20%26%20Management%20of%20Thunderstorm%20%26%20Lightning-Squall-Dust-Hailstorm%20%26%20Strong%20Winds.pdf", "P", "2019"],
  nk_949:    ["News Karnataka: Bengaluru loses 949 trees and over 2,000 branches to rain and storms (GBA)", "https://newskarnataka.com/bengaluru/bengaluru-loses-949-trees-and-over-2000-branches-to-rain-and-storms/31052026/", "N", "31 May 2026"],
  nk_asm:    ["News Karnataka: 8 deaths in 9,894 tree and branch falls in three years (Assembly answer)", "https://newskarnataka.com/bengaluru/bengaluru-records-8-deaths-in-9894-tree-and-branch-falls-in-three-years/10122026/", "N", "10 Dec 2026"],
  dh_bescom: ["Deccan Herald: 118 deaths in 6 months due to electrical mishaps under BESCOM (KERC filing)", "https://www.deccanherald.com/india/karnataka/bengaluru/shocking-statistics-118-deaths-in-6-months-due-to-electrical-mishaps-under-bescom-3481013", "N", "7 Apr 2025"],
  dte_hl:    ["Down To Earth: India updates disaster list to include heatwaves and lightning", "https://www.downtoearth.org.in/climate-change/india-updates-disaster-list-to-include-heatwaves-and-lightning-after-finance-commission-push", "N", "7 Aug 2026"],
  hap2425:   ["Karnataka State Heat Wave Action Plan 2024-25 (KSDMA)", "https://ksndmc.org/Content/Documents/General/Heat%20Wave%20Action%20Plan%202024-25.pdf", "P", "Mar 2024"],
  hap2526:   ["Karnataka State Heat Wave Action Plan 2025-26 (KSDMA)", "https://ksndmc.org/Content/Documents/General/English-Heat%20Wave%20Action%20Plan%202025-26.pdf", "P", "Mar 2025"],
  imd_ext:   ["IMD Bengaluru climatological normals and extremes", "https://mausam.imd.gov.in/bengaluru/mcdata/Extremes.pdf", "P", "1991 to 2020"],
  oi_2016:   ["Oneindia: Bengaluru sizzles at 39.2 C, breaks 85-year record", "https://www.oneindia.com/bengaluru/bengaluru-sizzles-at-39-2-degrees-celsius-breaks-85-yr-old-record-2079769.html", "N", "Apr 2016"],
  lst_fr:    ["Sarif et al., Frontiers in Ecology and Evolution: Bengaluru land surface temperature 1989 to 2019", "https://www.frontiersin.org/articles/10.3389/fevo.2022.901156/full", "P", "18 May 2022"],
  lst_isprs: ["Jyothi and Mesapam, ISPRS Archives: Bengaluru LST hotspots 2004 to 2024", "https://isprs-archives.copernicus.org/articles/XLVIII-M-10-2025/155/2026/isprs-archives-XLVIII-M-10-2025-155-2026.pdf", "P", "2026"],
  mausam_tr: ["Dhanya et al., MAUSAM 76(2): temperature trends Bengaluru Urban 1980 to 2022", "https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/view/6620", "P", "1 Apr 2025"],
  ncrb_heat: ["Lok Sabha reply (PIB): NCRB heat/sun stroke deaths by state 2018 to 2022", "https://pib.gov.in/PressReleasePage.aspx?PRID=2158403", "P", "2025"],
  an_hs26:   ["Asianet Newsable: ten suspected heatstroke cases in Bengaluru", "https://newsable.asianetnews.com/karnataka-news/bengaluru-heatwave-alert-ten-suspected-heatstroke-cases-reported-health-department-warns-articleshow-svh989h", "N", "18 Apr 2026"],
  print_hs:  ["ThePrint: Karnataka health dept mandates heatstroke units across hospitals", "https://theprint.in/india/karnataka-health-dept-mandates-heat-stroke-units-across-hospitals/2913606/", "N", "24 Apr 2026"],
  ndma_cool: ["NDMA Guidelines for Cooling Centres", "https://ghhin.org/wp-content/uploads/NDMA-Cooling-centre-guidelines.pdf", "P", "May 2025"],
  cm_hap:    ["Citizen Matters: no city heat action plan", "https://citizenmatters.in/bengaluru-failed-to-beat-the-heat-how-localised-approach-could-help-in-the-future/", "N", "undated"],
  wri_bcap:  ["WRI India: Bengaluru Climate Action and Resilience Plan (BCAP)", "https://wri-india.org/initiatives/bengaluru-climate-action-and-resilience-plan-bcap", "P", "read 18 Dec 2026"],
  wri_rel:   ["WRI India release: Bengaluru's first climate action plan launched", "http://wri-india.org/media/release-bengalurus-first-ever-climate-action-plan-launched", "P", "30 Nov 2023"],
  cm_cac:    ["Citizen Matters: interview with Climate Action Cell chair", "https://citizenmatters.in/?p=81869", "N", "11 Mar 2025"],
  dh_bcap:   ["Deccan Herald: Bengaluru's climate plan takes off amid familiar challenges", "https://deccanherald.com/india/karnataka/bengaluru/bengalurus-climate-plan-takes-off-amid-familiar-challenges-3095000", "N", "2024"],
  mg_wcap:   ["Mongabay: ward-level plans bring climate action closer to communities", "https://india.mongabay.com/2026/03/ward-level-plans-bring-climate-action-closer-to-communities/", "N", "18 Mar 2026"],
  tbi_wcap:  ["The Better India: Bengaluru ward-level climate action plans", "https://thebetterindia.com/governance/bengaluru-ward-level-climate-action-plans-drainage-urban-greening-12822275", "N", "19 Nov 2026"],
  cm_wcap:   ["Citizen Matters: Bengaluru is building ward-level climate action plans", "https://citizenmatters.in/bengaluru-is-building-ward-level-climate-action-plans-here-is-how/", "N", "18 Dec 2025"],
  dh_gba28:  ["Deccan Herald: GBA outlines Rs 28 crore plan focused on climate action", "https://www.deccanherald.com/india/karnataka/bengaluru/gba-outlines-rs-28-crore-plan-focused-on-climate-action-in-bengaluru-3980225", "N", "2026"],
  ksapcc:    ["Karnataka State Action Plan on Climate Change, Version 2 (EMPRI)", "https://napccindia.moef.gov.in/resources/pdfs/karnataka-sapcc-2.0.pdf", "P", "2021"],
  dte_ksapcc:["Down To Earth: Centre greenlights Karnataka climate action plan after 3-year wait", "https://www.downtoearth.org.in/climate-change/centre-finally-greenlights-karnataka-climate-action-plan-after-3-year-wait-but-implementation-is-key-96244", "N", "20 May 2024"],
  wb_essa:   ["World Bank P506272 draft Environmental and Social Systems Assessment (DLI table)", "https://documents1.worldbank.org/curated/en/099120224110573098/pdf/P5062721141ccc071a2a617e03bf8e0910.pdf", "P", "2 Dec 2024"],
  oi_works:  ["Oneindia: Manyata to HBR Layout, new steps to tackle chronic waterlogging", "https://www.oneindia.com/bengaluru/manyata-to-hbr-layout-bengaluru-takes-new-steps-to-tackle-chronic-waterlogging-8222985.html", "N", "2 Oct 2026"],
  oi_hebbal: ["Oneindia: Hebbal and Nagawara lake projects reclaim 21 acres", "https://www.oneindia.com/bengaluru/hebbal-nagawara-lake-projects-reclaim-21-acres-of-encroached-land-for-wetlands-and-walking-tracks-8089311.html", "N", "2026"],
  nk_kv25:   ["News Karnataka: how drainage upgrades saved some parts of Bangalore", "https://newskarnataka.com/bengaluru/how-drainage-upgrades-saved-some-parts-of-bangalore-from-recent-flood/22052025/", "N", "22 May 2025"],
  dh_saivent:["Deccan Herald: Sai Layout faces flood risk again as railway vent work drags on", "https://www.deccanherald.com/india/karnataka/bengaluru/sai-layout-faces-flood-risk-again-as-railway-vent-work-drags-on-3549917", "N", "May 2025"],
  dh_sluice: ["Deccan Herald: only 10 of 100 proposed lakes get sluice gates in two years", "https://deccanherald.com/india/karnataka/bengaluru/bengalurus-monsoon-prep-falls-short-only-10-out-of-100-proposed-lakes-get-sluice-gates-in-two-years-2974694", "N", "11 Apr 2024"],
  dh_sluice13:["Deccan Herald: BBMP revives sluice gate plan (13 lakes have gates)", "https://www.deccanherald.com/india/karnataka/bengaluru/bbmp-revives-sluice-gate-plan-to-tackle-lake-flooding-3558403", "N", "May 2025"],
  dh_nagawara:["Deccan Herald: Nagawara flooding is a man-made disaster, official report", "https://www.deccanherald.com/india/karnataka/bengaluru/bengalurus-nagawara-flooding-is-a-man-made-disaster-official-report-3597966", "N", "2025"],
  cm_k100:   ["Citizen Matters: all about the K100 citizens' waterway", "https://citizenmatters.in/all-about-k100-stormwater-drain-citizens-waterway-project/", "N", "undated"],
  nk_cool:   ["News Karnataka: cool roof paint lowers heat in Bengaluru health clinics", "https://newskarnataka.com/bengaluru/cool-roof-paint-lowers-heat-in-bengaluru-health-clinics/05062026/", "N", "5 Jun 2026"],
  dh_swdaud: ["Deccan Herald: audit flags lapses in BBMP SWD department", "https://www.deccanherald.com/india/karnataka/bengaluru/audit-flags-lapses-in-bbmps-swd-department-1231205.html", "N", "2023"],
  nk_rkroad: ["News Karnataka: GBA plans road status for 318 km buffer stretch", "https://newskarnataka.com/bengaluru/gba-plans-road-status-for-318-km-buffer-stretch-in-city/08052026/", "N", "8 May 2026"],
  nk_gbawb:  ["News Karnataka: GBA takes charge of water resilience project", "https://newskarnataka.com/bengaluru/greater-bengaluru-authority-takes-charge-of-water-resilience-project/15092025/", "N", "15 Sep 2025"],
  census_pca:["Census 2011 Primary Census Abstract, Bangalore district wards (catalog 6763)", "https://censusindia.gov.in/nada/index.php/catalog/6763", "P", "2011"],
  census_slum:["Census 2011 PCA Slum, town level (catalog 6190)", "https://censusindia.gov.in/nada/index.php/catalog/6190", "P", "2011"],
  census_c13:["Census 2011 C-13 single-year age, Karnataka (catalog 1453)", "https://censusindia.gov.in/nada/index.php/catalog/1453", "P", "2011"],
  census_c20:["Census 2011 C-20 persons with disability, Karnataka (catalog 43398)", "https://censusindia.gov.in/nada/index.php/catalog/43398", "P", "2011"],
  nhm_proj:  ["Technical Group on Population Projections 2011 to 2036 (NCP, MoHFW)", "https://nhm.gov.in/New_Updates_2018/Report_Population_Projection_2019.pdf", "P", "Nov 2019"],
  siasat_oct24:["Siasat: 1,079 houses inundated as heavy rain wrecks havoc in Bengaluru", "https://www.siasat.com/1079-houses-inundated-as-heavy-rain-wrecks-havoc-in-bengaluru-3118215/", "N", "23 Oct 2024"],
  bs_krc:    ["Business Standard: techie dies after car gets stuck in flooded Bengaluru underpass", "https://www.business-standard.com/india-news/infosys-techie-dies-after-car-gets-stuck-in-flooded-bengaluru-underpass-123052100714_1.html", "N", "21 May 2023"],
  dh_slums:  ["Deccan Herald: slums that aren't called slums (KSDB count)", "https://deccanherald.com/india/slums-that-arent-called-slums-3114445", "N", "2024"],
  udaya_fire:["Udayavani: 52 more fire stations needed in Bengaluru (page removed by the publisher; no archived copy found)", "https://udayavani.com/english-news/52-more-fire-stations-needed-in-bengaluru", "N", "2023", "removed"],
  dh_fire79: ["Deccan Herald: fire station norm and count (SFAC norm, 79 stations)", "https://www.deccanherald.com/india/karnataka/bengaluru/fire-forces-nightmare-2240555", "N", "2023"],
  sachet_ka: ["NDMA SACHET public alert feed, Karnataka", "https://sachet.ndma.gov.in/cap_public_website/rss/rss_karnataka.xml", "P", "live"],
  cpcb_pm:   ["CPCB National AQI: PM2.5 breakpoints (24-hour)", "https://cpcb.nic.in/National-Air-Quality-Index/", "P", "2014"],
  cpcb_cat:  ["CPCB National Air Quality Index: categories and health impacts", "https://cpcb.nic.in/National-Air-Quality-Index/", "P", "2014"],
  oaq:       ["OAQ: Open Air Quality, India's air measured by its people (NOTF, Rainmatter Foundation; data CC BY-NC-SA 4.0)", "https://oaq.notf.in/", "P", "live"],
  cpcb_aqi:  ["CPCB CAAQMS hourly AQI feed", "https://airquality.cpcb.gov.in/caaqms/rss_feed", "P", "live"],
  cm_megha:  ["Citizen Matters: Bengaluru's flood alert system good for rescue, not prevention", "https://citizenmatters.in/bengalurus-flood-alert-system-good-for-rescue-not-prevention/", "N", "2025"],
  print_108: ["ThePrint: Karnataka launches command centre for emergency ambulances", "https://theprint.in/india/karnataka-launches-centralised-command-and-control-centre-for-emergency-ambulance-services/2941051/", "N", "May 2026"],
  dh_112:    ["Deccan Herald: Namma 112 handles 5.2 lakh calls in 2025", "https://www.deccanherald.com/india/karnataka/bengaluru/bengalurus-namma-112-handles-52-lakh-calls-in-2025-tech-upgrades-cut-hurt-cases-by-9-3879463", "N", "Jan 2026"],
  cgwb25:    ["CGWB Dynamic Ground Water Resources of India 2025 (national compilation)", "https://cgwb.gov.in/cgwbpnm/download/1741", "P", "2025"],
  cm_cauvery:["Citizen Matters: promise of Cauvery Stage V", "https://citizenmatters.in/promise-of-cauvery-stage-v-bengalureans-to-be-worry-free/", "N", "Oct 2024"],
  dh_dengue: ["Deccan Herald: take preventive measures for dengue, BBMP chief", "https://www.deccanherald.com/india/karnataka/bengaluru/take-preventive-measures-for-dengue-bbmp-chief-instructs-officials-3477243", "N", "Apr 2025"],
  nk_lepto:  ["News Karnataka: leptospirosis cases rise to 2,042 in Karnataka", "https://newskarnataka.com/karnataka/bengaluru/leptospirosis-cases-rise-to-2042-in-karnataka-by-mid-november-say-health-officials/16112025/", "N", "16 Nov 2025"],
  udaya_alp: ["Udayavani: Bengaluru second city with 90 m aerial ladder platform", "https://english.udayavani.com/article/bengaluru-becomes-second-city-in-india-to-have-90-metre-aerial-ladder-platform-for-fire-services/1368831", "N", "Oct 2022"],
  ncrb_adsi: ["NCRB: Accidental Deaths and Suicides in India (yearly; city tables for 53 mega cities)", "https://www.ncrb.gov.in/accidental-deaths-suicides-in-india-adsi.html", "P", "yearly"],
  ncrb19:    ["NCRB ADSI 2019, Tables 1.2 and 1.3, city-wise accidental deaths (NCRB report; copy hosted by Citizen consumer and civic Action Group)", "https://www.cag.org.in/sites/default/files/database/Accidental%20Deaths%20%26%20Suicides%20in%20India%202019.pdf", "P", "2020"],
  hans_ncrb23:["The Hans India: Bengaluru accidental and suicide deaths, NCRB 2023", "https://assets.thehansindia.com/karnataka/capital-ranks-third-in-accidental-and-suicide-deaths-ncrb-1011811", "N", "4 Oct 2025"],
  ncvbdc:    ["NCVBDC (MoHFW): dengue cases and deaths by state, 2021 to 2026 (2026 provisional to 30 Apr)", "https://ncvbdc.mohfw.gov.in/Doc/Dengue-Cases-deaths-2021-2026-till-April.pdf", "P", "Jun 2026"],
  ls_dengue24:["Lok Sabha Unstarred Question 831, MoHFW reply: dengue in Bengaluru and the rest of Karnataka", "https://eparlib.sansad.in/bitstream/123456789/2983510/1/AU831_Prehwr.pdf", "P", "29 Nov 2024"],
  idsp_wk:   ["IDSP weekly outbreak reports (MoHFW), 2022 to week 41 of 2026", "https://idsp.mohfw.gov.in/index4.php?lang=1&level=0&linkid=406&lid=3689", "P", "Oct 2026"],
  ngt_kspcb: ["KSPCB counter affidavit to the National Green Tribunal, OA 1219 of 2024 (Kodichikkanahalli drain)", "https://www.greentribunal.gov.in/sites/default/files/news_updates/COUNTER%20AFFIDAVIT%20BY%20KARNATAKA%20SPCB%20IN%20OA%20NO.%201219%20of%202024%20News%20Item%20titled%20KPSCB%20directs%20BBMP%20to%20redirect%20sewage%20flow%20in%20Kodichikkanahalli%20appearing%20in%20The%20Hindu%20dated%2018.09.2024.pdf", "P", "29 Aug 2025"],
  dte_chol24:["Down To Earth: how Karnataka is trying to prevent a cholera outbreak", "https://www.downtoearth.org.in/amp/story/health/24x7-makeshift-clinics-testing-food-water-at-gatherings-how-karnataka-is-trying-prevent-cholera-outbreak-amid-rising-heat-95815", "N", "26 Apr 2024"],
  imd_ka:    ["IMD: Climate of Karnataka (Bengaluru Urban district chapter)", "https://imdpune.gov.in/library/public/Climate%20of%20Karnataka.pdf", "P", "2025"],
  adb_metro: ["ADB: Bengaluru Metro Rail Project climate change assessment (quotes the 2011 state climate plan)", "https://www.adb.org/sites/default/files/linked-documents/ind-53326-001-ld-11.pdf", "P", "Nov 2020"],
  ndmp19:    ["NDMA: National Disaster Management Plan 2019", "https://ndma.gov.in/sites/default/files/PDF/ndmp-2019.pdf", "P", "Nov 2019"],
  fc15_ch8:  ["XV Finance Commission report 2021-26, Ch 8 Disaster Risk Management (UP SDMA copy)", "https://sdma.up.gov.in/front/assets/img/upsdma/fc_recommendation3.pdf", "P", "2020"],
  air_oct24: ["All India Radio News: civic agencies, NDRF and SDRF teams working in Bengaluru", "https://www.newsonair.gov.in/bengaluru-civic-agencies-ndrf-and-sdrf-teams-working-to-ease-the-situation", "N", "22 Oct 2024"],
  ll_shelter:["LiveLaw: High Court on night shelters for homeless people in Bengaluru", "https://www.livelaw.in/news-updates/ensure-night-shelters-for-homeless-are-operational-in-bengaluru-within-3-months-karnataka-high-court-177974", "N", "22 Jul 2021"],
  cm_shelter:["Citizen Matters: Bengaluru homeless shelters after DAY-NULM", "https://citizenmatters.in/bengaluru-homeless-shelters-condition-post-day-nulm/", "N", "7 Jul 2025"],
  tnm_homeless:["The News Minute: Bengaluru's homeless citizens", "https://www.thenewsminute.com/karnataka/invisible-in-plain-sight-how-bengaluru-erases-its-homeless-citizens", "N", "1 Sep 2025"],
  tnm_vend:  ["The News Minute: Bengaluru street vendors and the 2024 survey", "https://www.thenewsminute.com/karnataka/bengaluru-street-vendors-are-being-cleared-out-but-is-bbmp-bending-laws-for-it-2", "N", "14 Jun 2025"],
  cag_bocw:  ["CAG: Welfare of building and other construction workers, Karnataka, Executive Summary", "https://cag.gov.in/uploads/download_audit_report/2025/Preface-and-Executive-summary-068a5aa5cc0eb63.76959782.pdf", "P", "2025"],
  gig_act:   ["Karnataka Platform Based Gig Workers (Social Security and Welfare) Act 2025, Act 72 of 2025 (PRS copy)", "https://prsindia.org/files/bills_acts/acts_states/karnataka/2025/Act72of2025KA.pdf", "P", "2025"],
  tnm_migr:  ["The News Minute: Census 2011 migration data for south India", "https://www.thenewsminute.com/news/andhra-has-highest-no-migrants-south-india-reveals-census-migration-data-106449", "N", "31 Jul 2019"],
  tnm_school:["The News Minute: holiday for schools as IMD issues orange alert", "https://www.thenewsminute.com/karnataka/bengaluru-rainfall-govt-declares-holiday-as-imd-issues-orange-alert", "N", "21 Oct 2024"],
  cp_bescom: ["Country and Politics: BESCOM storm damage, 29 Apr 2026", "https://www.countryandpolitics.in/?p=129958", "N", "1 May 2026"],
  tnm_tkh:   ["The News Minute: water supply hit as pumping station floods", "https://www.thenewsminute.com/karnataka/bengaluru-water-supply-be-affected-pumping-station-flooded-list-areas-167547", "N", "5 Sep 2022"],
  an_tkh:    ["Asianet Newsable: drinking water supply hit by flooded pumping station", "https://newsable.asianetnews.com/india/bengalurus-drinking-water-supply-to-be-affected-due-to-flooded-pumping-station-adt-rhqge3", "N", "5 Sep 2022"],
  tnm_metro24:["The News Minute: 206 trees uprooted, metro disrupted", "https://thenewsminute.com/karnataka/heavy-rains-in-bengaluru-206-trees-uprooted-metro-disrupted", "N", "3 Jun 2024"],
  nk_metro24:["News Karnataka: metro services disrupted by fallen tree", "https://newskarnataka.com/bengaluru/bengaluru-metro-services-disrupted-by-fallen-tree-operations-restored/16102024/", "N", "16 Oct 2024"],
  oi_metro26:["Oneindia: Purple Line disruption in heavy rain", "https://www.oneindia.com/bengaluru/namma-metro-purple-line-towards-challaghatta-faces-disruption-amid-heavy-bengaluru-rain-8099831.html", "N", "26 May 2026"],
  gba_web:   ["Greater Bengaluru Authority website (helpline 1533; Sahaaya 2.0)", "https://gba.karnataka.gov.in", "P", "20 Dec 2026"],
  bwssb_web: ["BWSSB website (call centre 1916)", "https://bwssb.karnataka.gov.in/english", "P", "20 Dec 2026"],
  tnm_112:   ["The News Minute: Karnataka launches emergency number 112", "https://www.thenewsminute.com/karnataka/karnataka-govt-launches-new-emergency-helpline-number-112-111544", "N", "1 Nov 2019"],
  bl_rain26: ["The Bengaluru Live: civic body on rain complaints after 77 mm", "https://thebengalurulive.com/bengaluru-rains-civic-body-promises-resolution-of-complaints-within-3-hours-77-mm-downpour-triggers-flooding-tree-falls/", "N", "29 Apr 2026"],
  nk_sahaaya:["News Karnataka: single platform for civic complaints", "https://newskarnataka.com/karnataka/bengaluru/bengaluru-to-launch-single-platform-for-all-civic-complaints/16072026/", "N", "16 Jul 2026"],
  nk_premon: ["News Karnataka: GBA pre-monsoon directions to engineers", "https://newskarnataka.com/bengaluru/finish-flood-works-by-may-or-face-suspension-bengaluru-warns-engineers/13042026/", "N", "13 Apr 2026"],
  pw_east:   ["Property World: East City Corporation sub-division flood teams", "https://propertyworldglobal.com/formation-of-sub-division-level-urban-flood-management-teams-for-monsoon-preparedness-d-s-ramesh/", "N", "1 May 2026"],
  ncdc_heat26:["NCDC: heat advisory for State Health Departments, Summer 2026", "https://ncdc.mohfw.gov.in/uploads/pdf/4.%20Heat%20wave%20advisory%20for%20State%20Health%20department_2026.pdf", "P", "2026"],
  sapcchh:   ["Karnataka State Action Plan on Climate Change and Human Health 2022-27 (NCDC; archived copy)", "https://web.archive.org/web/20250318231001/https://ncdc.mohfw.gov.in/wp-content/uploads/2025/01/13_SAPCCHH_Karnataka_21-10-24.pdf", "P", "Oct 2024"],
  npcchh24:  ["NCDC: Report of heat-related activities 2024, NPCCHH (archived copy)", "https://web.archive.org/web/20260204011453/https://ncdc.mohfw.gov.in/wp-content/uploads/2024/12/Report-of-Heat-Related-Activities-2024_NPCCHH.pdf", "P", "Dec 2024"],
  tnm_hs26:  ["The News Minute: heatstroke cases by state, Lok Sabha reply", "https://thenewsminute.com/telangana/telangana-tops-indias-heatstroke-cases-heatwaves-explained", "N", "5 Aug 2026"],
  ndma_hosp: ["NDMA Guidelines: Hospital Safety (NHSRC copy)", "https://nhsrcindia.org/sites/default/files/2021-05/Guidelines-Hospital-Safety.pdf", "P", "Feb 2016"],
  cag24_health:["CAG Report 8 of 2024, Public health infrastructure and health services, Karnataka", "https://cag.gov.in/uploads/download_audit_report/2024/Report-No.-8,-2024,-Karnataka-06a2bce5ec213d0.88550062.pdf", "P", "2024"],
  md_fire25: ["Medical Dialogues: Karnataka hospitals with fire safety approval (Health Minister in the Council)", "https://medicaldialogues.in/news/health/hospital-diagnostics/shocking-only-329-of-8728-hospitals-meet-have-fire-safety-approval-in-karnataka-153290", "N", "12 Aug 2025"],
  undrr:     ["UNDRR: Sendai Framework for Disaster Risk Reduction 2015 to 2030", "https://www.undrr.org/publication/sendai-framework-disaster-risk-reduction-2015-2030", "P", "2015"],
  dh_bcapt:  ["Deccan Herald: action plan to help Bengaluru become carbon neutral by 2050", "https://www.deccanherald.com/india/karnataka/bengaluru/govt-action-plan-to-help-bengaluru-become-carbon-neutral-by-2050-2772580", "N", "Dec 2023"]
},

// ---------- End goal and watch list ----------
goal: "Every disaster duty in law has a named owner, a working instrument and a public number.",
goalLayers: [
  {k:"Duty in law", v:"Mostly written", d:"DM Act, GBA Act s.270, NDMA guidelines and court orders assign almost every duty."},
  {k:"Working instrument", v:"Often missing or not found", d:"Plans, sensors, the forecast model, response staff and elected councils are often missing, not working or not found in the record."},
  {k:"Public number", v:"Often not published", d:"Deaths for each event, relief paid, money reaching Bengaluru and works completed are not published as a city series."}
],
// target = what a law, guideline, court order or the government's own commitment says. status: critical | warning | good
// st: good = meets the written target; warning = at least half way, or the target is advisory ("should");
// critical = under half way, shown by an official or primary record; nf = not found in any public record (not proof of absence).
statusRule: "At target: the record meets the written target. Behind: at least half way, or the target is advisory. Far from target: under half way, shown by an official or primary record. Not in public record: no verifiable public source either way; this may mean unpublished, not absent.",
watch: [
  {stage:1, L:"Answerability", holder:"State and State Election Commission (matter before the Supreme Court)", w:"Elected councils in the five corporations", now:"0 of 5", asof:"Dec 2026", tgt:"5 of 5", basis:"GBA Act; Supreme Court order of 17 Jul 2026 (polls in Dec 2026)", st:"critical", next:"Supreme Court hearings", s:["verd_sc3","dc_sc4","gba_act"]},
  {stage:1, L:"Answerability", holder:"Corporations", w:"Corporation disaster plans gazetted this year", now:"None found", asof:"Dec 2026", tgt:"5 of 5, every year", basis:"GBA Act s.270(3)", st:"nf", next:"Karnataka Gazette", s:["gba_act"]},
  {stage:1, L:"Answerability", holder:"State", w:"Urban DM Authority for the GBA area with an Urban Plan", now:"The State set one up for BBMP in Jul 2025. The 2026 heat plan names a GBA-area authority. We found no gazette notice and no Urban Plan.", asof:"2026", tgt:"Notified, with an Urban Plan approved by KSDMA", basis:"DM Act s.41A", st:"nf", next:"Gazette notification", s:["dh_udma","hap26","pib_udma","dm_amend"]},
  {stage:1, L:"Warning", holder:"State (KSNDMC)", w:"Drain water-level sensors working", now:"51 of 100", asof:"Dec 2023 (CAG)", tgt:"100 of 100", basis:"KSNDMC project scope (SDRF funded)", st:"warning", next:"Next CAG or KSNDMC report", s:["cag25_5"]},
  {stage:1, L:"Warning", holder:"State (KSNDMC)", w:"Automatic rain gauge density", now:"1 per 7.1 sq km (100 gauges over about 712 sq km, computed)", asof:"KSNDMC note, undated", tgt:"1 per 4 sq km (about 178 gauges)", basis:"NDMA Urban Flooding Guidelines 2010", st:"warning", next:"KSNDMC network updates", s:["ksndmc_uf","ndma_uf"]},
  {stage:1, L:"Warning", holder:"State (KSNDMC)", w:"Urban flood forecast model for Bengaluru", now:"CAG found the model absent after Rs 1.61 crore spent; KSNDMC's own note describes a model under development", asof:"Dec 2023 (CAG)", tgt:"Operational", basis:"DST-funded project; World Bank programme result", st:"critical", next:"World Bank progress reports", s:["cag25_5","ksndmc_uf","wb_pid"]},
  {stage:1, L:"Warning", holder:"State (KSNDMC)", w:"Public rain, flood and lightning alert service running", now:"Varunamitra portal, Megha Sandesha app, SIDILU lightning app and SMS nowcasts running", asof:"2025", tgt:"Early warning service in place", basis:"NDMA Urban Flooding Guidelines 2010", st:"good", next:"KSNDMC", s:["ksndmc_uf","tlap"]},
  {stage:1, L:"Exposure", holder:"GBA, corporations", w:"Flood-prone spots mitigated", now:"166 of 209 (43 pending), per BBMP Administrator", asof:"May 2025", tgt:"209 of 209", basis:"Government's own mitigation list", st:"warning", next:"Pre-monsoon review, Apr to May 2027", s:["tnm_may25"]},
  {stage:1, L:"Exposure", holder:"Corporations", w:"Drain encroachments cleared", now:"About 2,330 of about 4,300 (official figures, May 2025)", asof:"May 2025", tgt:"All", basis:"Karnataka HC, WP 38401/2014", st:"warning", next:"High Court status reports", s:["tnm_may25","ll_hc2022"]},
  {stage:1, L:"Exposure", holder:"Corporations, KTCDA", w:"Encroached lake land reclaimed", now:"17.38 of 472 acres (official figures)", asof:"Jul 2025", tgt:"472 acres", basis:"Government's own encroachment survey", st:"critical", next:"Corporation lake reports", s:["nie_lakes"]},
  {stage:1, L:"Exposure", holder:"Corporations", w:"Pre-monsoon desilting completed by 31 March", now:"2026 deadline for critical works set at end of May", asof:"Apr 2026", tgt:"By 31 March every year", basis:"NDMA Urban Flooding Guidelines 2010", st:"warning", next:"31 Mar 2027", s:["nk_apr26","ndma_uf"]},
  {stage:1, L:"Response", holder:"State (Fire and Emergency)", w:"State Disaster Response Force posts filled", now:"67 to 96% vacant", asof:"CAG audit period 2017 to 2023", tgt:"All sanctioned posts (127 per unit)", basis:"Sanctioned strength", st:"critical", next:"Next CAG report", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"State (KSDMA)", w:"State DM Authority meeting and staffed", now:"3 meetings in 2017 to 2023; no staff or office as of Sep 2024", asof:"Sep 2024 (CAG)", tgt:"Regular meetings, staff and office", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"KSDMA records", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"High Court, State", w:"Crowd safety SOP for mass gatherings in force", now:"High Court SOP of 13 Jan 2026 operative until a law passes", asof:"Feb 2026", tgt:"SOP or law in force", basis:"Karnataka HC, WP 16530/2025", st:"good", next:"Crowd Control Bill", s:["bb_stamp"]},
  {stage:1, L:"Money", holder:"State (Revenue)", w:"World Bank loan signed and disbursing", now:"The Bank approved USD 426 m on 23 Jun 2025. Signing and payments are not public. The registry still shows Pipeline.", asof:"18 Dec 2026", tgt:"Signed and disbursing", basis:"Board approval 23 Jun 2025", st:"nf", next:"World Bank registry", s:["wb_pr","wb_api"]},
  {stage:3, L:"Money", holder:"Union", w:"Heatwave and lightning eligible for SDRF and NDRF", now:"Added to the notified list for 2026 to 2031", asof:"Aug 2026", tgt:"Eligible", basis:"16th Finance Commission recommendation", st:"good", next:"MHA guidelines", s:["dte_hl","hap26"]},
  {stage:3, L:"Money", holder:"State (Revenue)", w:"Bengaluru share of state disaster funds published", now:"None found", asof:"Dec 2026", tgt:"Published every year", basis:"In the spirit of RTI Act s.4(1)(b) proactive disclosure (no rule names a city share)", st:"nf", next:"Revenue Dept (DM) disclosures", s:["rti","pib_sdrf"]},
  {stage:3, L:"Money", holder:"State, GBA", w:"Relief paid per event published", now:"Payment record found for the 2022 floods only (Rs 26.74 crore). Ex gratia was announced after later events (for example Kengeri, Oct 2024); payment records not found", asof:"Dec 2026", tgt:"Every event", basis:"In the spirit of RTI Act s.4(1)(b)", st:"nf", next:"After each event", s:["dh_comp22","rti"]},
  {stage:1, L:"Heat", holder:"State (KSDMA)", w:"State heat plan covers the Greater Bengaluru area", now:"Heat Action Plan 2026 has a Greater Bengaluru section", asof:"2026", tgt:"State plan covering all districts and GBA", basis:"NDMA heat wave guidelines", st:"good", next:"Heat Action Plan 2027", s:["hap26"]},
  {stage:1, L:"Heat", holder:"GBA, State", w:"Bengaluru heat action plan with a heat nodal officer", now:"None found; state plan names the GBA Chief Commissioner as DM lead only", asof:"Dec 2026", tgt:"City or megacity heat plan", basis:"The 2024-25 and 2025-26 state heat plans call for a megacity plan for Bengaluru (advisory)", st:"warning", next:"Before heat season, 1 Mar 2027", s:["hap2425","hap2526","hap26"]},
  {stage:2, L:"Heat", holder:"State (Health)", w:"Suspected heat deaths investigated, coded and published", now:"No Bengaluru figure found", asof:"Dec 2026", tgt:"Every suspected death coded (ICD-10 T67, X30) and reported", basis:"Karnataka Heat Action Plan 2026 s.6.5", st:"nf", next:"Heat season Mar to Jun 2027", s:["hap26"]},
  {stage:1, L:"Heat", holder:"Corporations", w:"Cooling centres near heat hotspots", now:"None found", asof:"Dec 2026", tgt:"Within 0.5 km of hotspots, 20 L water per person per day", basis:"NDMA Guidelines for Cooling Centres 2025", st:"nf", next:"Heat season Mar to Jun 2027", s:["ndma_cool"]},
  {stage:2, L:"Heat", holder:"State (KSNDMC, KSDMA)", w:"Heat plan post-season review published", now:"None found for 2024, 2025 or 2026", asof:"Dec 2026", tgt:"Post-season report to an external expert review committee", basis:"Karnataka Heat Action Plan 2026, monitoring chapter", st:"nf", next:"Jun to Jul 2027", s:["hap26"]},
  {stage:2, L:"Storms", holder:"State (KSNDMC)", w:"Lightning deaths published by district", now:"Published for 2011 to 2024 in the state lightning plan", asof:"2025", tgt:"Published every year", basis:"State Lightning Action Plan 2025-26", st:"good", next:"Plan 2026-27", s:["tlap"]},
  {stage:1, L:"Storms", holder:"Corporations", w:"Lightning conductors on buildings of ground plus two floors and above", now:"No GBA or BBMP audit found", asof:"Dec 2026", tgt:"Mandatory on all such buildings", basis:"State Lightning Action Plan 2025-26 (repeating NDMA 2019)", st:"nf", next:"Corporation building audits", s:["tlap","ndma_tlsd"]},
  {stage:1, L:"Storms", holder:"Corporations", w:"Pre-monsoon tree, hoarding and old-structure safety drive reported", now:"No drive report found. Tree falls reported to the Assembly: 351, 1,121 and 1,430 (2026-27 so far); counting method not stated", asof:"Dec 2026", tgt:"Drive conducted and reported each season", basis:"NDMA Thunderstorm and Lightning Guidelines 2019, as repeated in the state plan", st:"nf", next:"Pre-monsoon Apr to May 2027", s:["tlap","nk_asm"]},
  {stage:2, L:"Storms", holder:"State (Revenue)", w:"Reliable record of lightning and storm losses", now:"CAG: state lightning death data unreliable", asof:"2025 (CAG)", tgt:"IT system collating human and animal losses", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"Next CAG report", s:["cag25_7"]},
  {stage:1, L:"Climate", holder:"Corporations", w:"Climate cells in the five corporations", now:"None found (one cell in GBA)", asof:"Nov 2026", tgt:"A climate cell in each implementing body, city corporations included", basis:"Karnataka State Action Plan on Climate Change v2, Ch 8", st:"nf", next:"Corporation orders", s:["ksapcc","tbi_wcap"]},
  {stage:1, L:"Climate", holder:"GBA", w:"Climate action plan progress published", now:"Launched Nov 2023; no adoption order or progress report found", asof:"Dec 2026", tgt:"Progress dashboard", basis:"Climate Action Cell chair's statement, Mar 2025 (news)", st:"nf", next:"GBA", s:["wri_rel","cm_cac"]},
  {stage:1, L:"Response", holder:"State (Revenue)", w:"Incident Response System notified, with a Responsible Officer", now:"CAG: \"yet to activate\"; no notification found", asof:"CAG, tabled Dec 2025", tgt:"Notified", basis:"NDMA IRS Guidelines; Revenue Dept reply, May 2023", st:"critical", next:"Karnataka Gazette", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"State (Revenue)", w:"State Emergency Operations Centre equipped and linked to 112 and public alerts", now:"Sep 2023 check: 4 desktops, 2 landlines, no call logs; move to KSNDMC promised", asof:"Sep 2023 (CAG)", tgt:"Integrated with emergency calls (ERSS) and public alerts (CAP)", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"Next CAG report", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"State (Revenue)", w:"Disaster plans available in Kannada", now:"Only the 2019-20 state plan and 2020 policy", asof:"CAG, tabled Dec 2025", tgt:"All plans in Kannada", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"KSDMA", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"State (Revenue)", w:"Trained community volunteers (Aapda Mitra) given kits", now:"0 of 3,400 trained in 2022 (11 districts)", asof:"CAG, tabled Dec 2025", tgt:"All trained volunteers", basis:"NDMA Aapda Mitra scheme", st:"critical", next:"KSDMA", s:["cag25_2"]},
  {stage:1, L:"Response", holder:"State (Fire and Emergency)", w:"Fire stations in Bengaluru against the planning norm", now:"20 stations (Fire department annual report 2022-23, as reported)", asof:"2023", tgt:"About 79 (advisory norm, news)", basis:"Standing Fire Advisory Council norm (advisory)", st:"warning", next:"KSFES annual report", s:["udaya_fire","dh_fire79"]},
  {stage:1, L:"Exposure", holder:"State (Revenue)", w:"Flood safety audit of houses and infrastructure in vulnerable areas", now:"Not done; government accepted the idea in Jan 2024", asof:"CAG, tabled Dec 2025", tgt:"Audit carried out", basis:"Government's own acceptance at the CAG exit conference, Jan 2024", st:"critical", next:"Next CAG report", s:["cag25_5"]},
  {stage:1, L:"Exposure", holder:"Corporations", w:"Lakes with sluice gates", now:"13 lakes (2025); a 2022 plan named 100", asof:"May 2025", tgt:"100 lakes (2022 plan); all tanks (2023 budget)", basis:"BBMP 2022 plan; State Budget 2023-24", st:"critical", next:"Corporation lake reports", s:["dh_sluice13","dh_sluice"]},
  {stage:1, L:"Exposure", holder:"State, BWSSB", w:"Groundwater extraction, Bengaluru Urban district", now:"177% of the annual recharge; all 6 units over-exploited", asof:"CGWB 2025", tgt:"70% or less (CGWB \"Safe\" category)", basis:"CGWB groundwater categories", st:"critical", next:"CGWB 2026 assessment", s:["cgwb25"]},
  {stage:2, L:"Money", holder:"State (Revenue)", w:"Disaster spending recorded per incident", now:"Not maintained", asof:"CAG, tabled Dec 2025", tgt:"Recorded and published per incident", basis:"CAG 2025 finding and recommendation", st:"critical", next:"Next CAG report", s:["cag25_5"]},
  {stage:2, L:"Outcome", holder:"State, GBA", w:"Sendai outcome measures published for Bengaluru (deaths per 100,000; people affected; economic loss; service disruption)", now:"None found", asof:"Dec 2026", tgt:"Reported every year", basis:"Sendai Framework targets A to D (India adopted 2015)", st:"nf", next:"Revenue Dept or GBA", s:["undrr"]},
  {stage:2, L:"Outcome", holder:"State, GBA", w:"Official toll of deaths in rain and storm events", now:"No official 2026 total found (news reports: 11, plus 1 single-source)", asof:"Dec 2026", tgt:"Published official count", basis:"No rule requires it. MHA norms pay SDRF ex gratia for each death.", st:"nf", next:"Revenue Dept or GBA", s:["tnm_apr26","sdrf_norm"]},
  {stage:4, L:"Recovery", holder:"State (Revenue)", w:"Houses rebuilt after the State paid damage relief (Karnataka)", now:"Rebuilding not started in 22,496 of 1,10,407 paid cases (about 80% started)", asof:"2019 to 2023 (CAG)", tgt:"All paid cases rebuilt", basis:"SDRF house damage assistance is for rebuilding", st:"warning", next:"Next CAG report", s:["cag25_es"]},
  {stage:4, L:"Recovery", holder:"State, corporations", w:"Alternative housing for poor families moved off drains and lakes", now:"No record found of families moved or rehoused", asof:"Dec 2026", tgt:"Alternative housing for each family that the city moves", basis:"NDMA Urban Flooding Guidelines 2010", st:"nf", next:"Corporation and slum board records", s:["ndma_uf"]}
],

// ---------- Status strip ----------
status: [
  {k:"Elected council", v:"None", d:"DAYS_SINCE:2020-09-10", tone:"neutral", s:["tnm_sc1","tnm_sc5"]},
  {k:"Civic polls", v:"Ordered for Dec 2026", d:"Supreme Court; 16 Dec outcome not found (checked 18 Dec)", tone:"warning", s:["verd_sc3","dc_sc4","tnm_sc5"]},
  {k:"Urban DM Authority", v:"No gazette notice", d:"Set up for BBMP, Jul 2025", tone:"warning", s:["dh_udma","pib_udma"]},
  {k:"Corporation DM plans", v:"0 of 5 found", d:"Required every year (s.270)", tone:"nf", s:["gba_act"]},
  {k:"Drain desilting due", v:"31 Mar 2027", d:"DAYS_UNTIL:2027-03-31", tone:"neutral", s:["ndma_uf"]}
],
// ---------- KPI tiles ----------
kpis: [
  {v:"43", k:"deaths in 9 disaster events, 2022 to 2026", n:"DEATHS_BY_HAZARD", s:["tnm_apr26","dh_babu","tnm_stamp","fire25","fed_may25","dh_kengeri","kk_may26","siasat_may26","quint_akh"], t:"N"},
  {v:"0 of 5", k:"corporation disaster plans found (GBA Act s.270)", n:"Each corporation must prepare a plan every year. We found none in the public record. This is not proof that none exists. State plans cover flood, heat and lightning.", s:["gba_act"], t:"P"},
  {v:"Yet to activate", k:"Incident Response System (CAG audit to 2023)", n:"CAG report tabled Dec 2025. We found no later notification.", s:["cag25_2"], t:"P"},
  {v:"20", k:"fire stations (2022-23, news); advisory norm about 79", n:"Fire department annual report 2022-23, as reported in news. The Standing Fire Advisory Council norm is advisory.", s:["udaya_fire","dh_fire79"], t:"N"},
  {v:"177%", k:"groundwater use against recharge", n:"CGWB 2025. Safe is 70% or less. All 6 units over-exploited.", s:["cgwb25"], t:"P"},
  {v:"51 of 100", k:"drain flood sensors working", n:"CAG check, Dec 2023.", s:["cag25_5"], t:"P"}
],

// ---------- Risk frame: hazard, exposure, vulnerability, capacity ----------
riskFrame: [
  {k:"Hazard", d:"What can strike", items:[
    {v:"10", k:"hazards tracked", s:[]},
    {v:"43", k:"deaths in 9 events, 2022 to 2026 (news)", s:["tnm_apr26","dh_babu","tnm_stamp","fire25","fed_may25","dh_kengeri","kk_may26","siasat_may26","quint_akh"]},
    {v:"111.5 mm", k:"heaviest April day of rain, 2026", s:["tnm_apr26"]},
    {v:"41.8 C", k:"highest reading, 2024", s:["hap2526"]}]},
  {k:"Exposure", d:"Who and what is in the way", items:[
    {v:"84.95 lakh", k:"people, BBMP area (2011)", s:["census_pca"]},
    {v:"20,741", k:"people per sq km, median ward (2011 count given to 2025 wards, computed)", s:["opencity_w"]},
    {v:"1,079", k:"houses flooded on 22 Oct 2024", s:["siasat_oct24"]}]},
  {k:"Vulnerability", d:"Who is hit hardest", items:[
    {v:"7.13 lakh", k:"slum residents, at least (2011)", s:["census_slum"]},
    {v:"7.5%", k:"aged 60 and over", s:["census_c13"]},
    {v:"2.9%", k:"with a disability", s:["census_c20"]}]},
  {k:"Capacity", d:"Warning, response, plans, money", items:[
    {v:"0 of 5", k:"corporation disaster plans found (s.270)", s:["gba_act"]},
    {v:"15", k:"wards with a centre over 5 km in a straight line from a station in an incomplete list (computed; not a response time)", s:["jana"]},
    {v:"Under 1%", k:"of disaster releases went to preparedness", s:["cag25_3"]}]}
],

// ---------- Corporations ----------
corps: [
  {c:"Central", full:"Bengaluru Central City Corporation", hq:"Hudson Circle", wards:63, area:78, pop:"1.5 m", comm:"Jagadeesha G", since:"Jun 2026", s:["igv_jun26"]},
  {c:"North", full:"Bengaluru North City Corporation", hq:"Yelahanka", wards:72, area:158, pop:"1.8 m", comm:"Pommala Sunil Kumar", since:"3 Sep 2025", s:["sec_psk"]},
  {c:"South", full:"Bengaluru South City Corporation", hq:"Jayanagar", wards:72, area:147, pop:"1.7 m", comm:"K N Ramesh", since:"3 Sep 2025", s:["sec_knr"]},
  {c:"East", full:"Bengaluru East City Corporation", hq:"Mahadevapura", wards:50, area:168, pop:"0.9 m", comm:"D S Ramesh", since:"3 Sep 2025", s:["sec_dsr"]},
  {c:"West", full:"Bengaluru West City Corporation", hq:"RR Nagar", wards:112, area:161, pop:"2.6 m", comm:"Shilpa Nag C T", since:"30 Oct 2026", s:["im_oct26"]}
],
corpNote: "Ward counts from the final delimitation of 19 Nov 2025 (369 wards). December 2026 Supreme Court reporting refers to 336 wards; not reconciled. Populations are news figures without a base year. We found no official population for each corporation.",

// ---------- Event timeline ----------
events: [
  {d:"2017-08-15", y:2017, h:"Flood", p:"Koramangala, Indiranagar, HSR", deaths:null, x:"IMD: 180 mm in 3 hours, beating the August day record of 1890", s:["tnm_2017"]},
  {d:"2022-08-30", y:2022, h:"Flood", p:"Outer Ring Road IT corridor", deaths:null, x:"ORR companies claimed Rs 225 crore loss for one day (industry claim)", s:["orrca"]},
  {d:"2022-09-05", y:2022, h:"Flood", p:"Marathahalli, Bellandur, Yemalur, Varthur", deaths:1, x:"IMD City 131.6 mm in 24 h; HAL 271.2 mm over the spell. 2022 became the wettest year on record (1,958.6 mm)", s:["imd_pr22","dte_2022","quint_akh","wx_2022"]},
  {d:"2024-03-15", y:2024, h:"Water", p:"Citywide", deaths:null, x:"6,900 of about 14,000 government borewells dry (CM). BWSSB chair gave 1,214 of 10,955 fully dry", s:["water24"]},
  {d:"2024-04-28", y:2024, h:"Heat", p:"City (IMD)", deaths:null, x:"38.5 C, second hottest day in 50 years; April record is 39.2 C (2016)", s:["heat24"]},
  {d:"2024-06-02", y:2024, h:"Rain", p:"City (IMD)", deaths:null, x:"111.1 mm, wettest June day in 133 years", s:["bs_jun24"]},
  {d:"2024-10-15", y:2024, h:"Flood", p:"Yelahanka (Kendriya Vihar), Kodigehalli, Manyata", deaths:null, x:"Kendriya Vihar flooded three times in a month; about 1,000 residents evacuated by boat", s:["tnm_kv"]},
  {d:"2024-10-22", y:2024, h:"Collapse", p:"Babusapalya, Hennur", deaths:9, x:"An under-construction building collapsed. IMD recorded 186.2 mm in 24 h, an October record", s:["dh_babu","tnm_oct24"]},
  {d:"2024-10-23", y:2024, h:"Flood", p:"Kengeri lake", deaths:2, x:"Two children drowned; Rs 5 lakh each announced", s:["dh_kengeri"]},
  {d:"2025-05-19", y:2025, h:"Flood", p:"Sai Layout, BTM Layout, Mahadevapura", deaths:3, x:"IMD 105.5 mm; about 500 homes flooded; May 2025 the wettest May on record (307.9 mm)", s:["fed_may25","may25_rec"]},
  {d:"2025-06-04", y:2025, h:"Crowd", p:"M Chinnaswamy Stadium", deaths:11, x:"Crowd crush at victory celebration; 56 to 70 injured. Per news summaries of the public extract, the D'Cunha commission named policing failure as a main cause", s:["tnm_stamp","sf_cunha"]},
  {d:"2025-08-15", y:2025, h:"Fire", p:"Nagarthpete", deaths:5, x:"Fire in a plastic goods unit. Police said an electric spark may have caused it (news)", s:["fire25"]},
  {d:"2026-04-29", y:2026, h:"Storm", p:"Shivajinagar (Bowring Hospital wall), Chamarajpet, Bannerghatta Rd", deaths:10, x:"IMD 111.5 mm, highest April day ever; 7 died in one wall collapse; GBA counted 170 trees down", s:["tnm_apr26"]},
  {d:"2026-05-19", y:2026, h:"Storm", p:"Bengaluru", deaths:1, single:true, x:"Child electrocuted by snapped power line (single source, archived)", s:["kk_may26"]},
  {d:"2026-05-29", y:2026, h:"Collapse", p:"Vijayanagar", deaths:1, x:"Compound wall fell on a parked auto", s:["siasat_may26"]},
  {d:"2026-09-15", y:2026, h:"Flood", p:"Electronic City, Richmond Circle, Domlur, MG Road", deaths:null, x:"Waterlogging within hours at known spots", s:["oi_sep26"]},
  {d:"2026-10-23", y:2026, h:"Quake", p:"Near Doddaballapur (outside GBA)", deaths:0, x:"M3.0, no damage (KSNDMC). Bengaluru is in seismic Zone II", s:["quake26","bmtpc"]}
],

// ---------- Rain records (IMD Bengaluru City unless noted) ----------
rainRecords: [
  {m:"Apr", mm:111.5, y:2026, note:"old record 108.6 mm (2011)", s:["tnm_apr26"]},
  {m:"May", mm:153.9, y:1909, note:"May 2025 total 307.9 mm was the wettest May", s:["fed_may25"]},
  {m:"Jun", mm:111.1, y:2024, note:"wettest June day in 133 years", s:["bs_jun24"]},
  {m:"Oct", mm:186.2, y:2024, note:"old record 178.9 mm (1997); station not named in source", s:["tnm_oct24"]}
],
annualRain: [
  {k:"Normal, Bengaluru Urban district (KSNDMC)", mm:845.6, s:["ksndmc_24"], t:"P"},
  {k:"2024 actual, Bengaluru Urban district (KSNDMC)", mm:933.8, s:["ksndmc_24"], t:"P"}
],

// ---------- Flood-prone spot counts ----------
floodSpots: [
  {y:"2019", n:182, done:null, s:["dh_182"]},
  {y:"2020", n:209, done:null, s:["dh_209"]},
  {y:"2023", n:198, done:null, s:["oi_198"]},
  {y:"May 2025", n:209, done:166, s:["tnm_may25"]},
  {y:"Sep 2026", n:210, done:null, s:["oi_sep26"]}
],

// ---------- Drain encroachments ----------
swd: {
  length:[{k:"CAG 2021 (primary + secondary)", v:842, s:["cag21"]},{k:"Officials, May 2025", v:860, s:["tnm_may25"]}],
  enc:[
    {d:"Sep 2022 (HC filing)", id:2626, cl:1999, s:["dh_hc2022"]},
    {d:"Oct 2022 (HC filing)", id:2666, cl:2052, s:["hc_2022"]},
    {d:"May 2025 (all surveys)", id:4300, cl:2330, s:["tnm_may25"]}
  ],
  cag:"CAG 2021: BBMP had taken no action on 714 of 2,626 identified encroachments, and none of the test-checked drains had buffer boundary marks."
},

// ---------- Lakes ----------
lakes: [
  {k:"Water bodies, Greater Bangalore, 1973", v:207, s:["iisc_lakes"], t:"P"},
  {k:"Water bodies, Greater Bangalore, 2010", v:93, s:["iisc_lakes"], t:"P"},
  {k:"Live lakes in BBMP custody, 2025", v:183, s:["nie_lakes"], t:"N"},
  {k:"Lake acres found encroached, BBMP, 2025", v:472, s:["nie_lakes"], t:"N"},
  {k:"Lake acres reclaimed, BBMP, 2025", v:17.38, s:["nie_lakes"], t:"N"},
  {k:"Acres encroached, Bengaluru Urban and Rural (Koliwad committee)", v:10785, s:["tnm_koliwad"], t:"N"}
],
landcover:"IISc: built-up area rose from 8% to 77% of Greater Bangalore between 1973 and 2016; water bodies fell 79%, vegetation 88%.",

// ---------- Conflicts ----------
conflicts: [
  ["Ward count","369 (final delimitation, Nov 2025)","336 (Supreme Court reporting, Dec 2026)"],
  ["May 2025 city deaths","3 (Federal)","5 (Tribune, wider area)"],
  ["29 Apr 2026 deaths","10 (TNM)","9 (Free Press Journal)"],
  ["Flood-prone spots","209 with 166 mitigated (May 2025)","210, 211, 198, 182 in other years"],
  ["Lake count","183 live lakes (BBMP)","187 (Minister); others up to about 300"],
  ["Karnataka heatstroke deaths, 2024","0 (state report in the NCDC 2024 report)","5 in MoHFW data (Down To Earth table, search result only)"],
  ["Dengue, Bengaluru, 2024","15,282 in BBMP limits (news; also reported as a Karnataka total)","15,565 from 1 Jan to 20 Nov (Lok Sabha reply)"],
  ["Drain length","842 km (CAG 2021)","about 860 km (2025)"],
  ["Lake encroachment","10,785 acres (Koliwad)","10,472 acres (earlier figure)"],
  ["2024 water shortfall","500 MLD (CM)","1,680 MLD (BWSSB, per news)"],
  ["Stampede injured","56","over 50 to 70"]
],

// ---------- Structure: tiers ----------
tiers: [
  {t:"National", items:[
    {n:"NDMA", r:"Guidelines (Urban Flooding 2010, Heat 2019)", s:["ndma_uf"]},
    {n:"MHA", r:"SDRF/NDRF norms and releases; NDMF urban flood programme", s:["pib_sdrf","fc16v1"]},
    {n:"NDRF", r:"National response force; Bengaluru deployment record NF", st:"nf", s:[]},
    {n:"IMD", r:"Observatories: City, HAL, KIA", s:["tnm_apr26"]}
  ]},
  {t:"State", items:[
    {n:"KSDMA", r:"Chair: CM. Approves state and district plans. Met 3 times in 2017 to 2023", s:["cag25_2"]},
    {n:"Revenue Dept (DM)", r:"Runs SDRF claims; coordinates the World Bank programme", s:["cag25_3","wb_pid"]},
    {n:"KSNDMC", r:"100 rain gauges, 12 weather stations, 26 drain level sensors; Varunamitra, Megha Sandesha app", s:["ksndmc_uf"]},
    {n:"Fire and Emergency Services", r:"Rescue; administers SDRF units (67 to 96% vacant)", s:["cag25_2"]},
    {n:"KTCDA", r:"Lakes and buffers; GBA special invitee", s:["gba_act"]},
    {n:"Urban Development Dept", r:"Zoning, drain buffer notification", s:["dh_swdbuf"]}
  ]},
  {t:"District", items:[
    {n:"Bengaluru Urban DDMA", r:"Chair: Deputy Commissioner. District plan and EOC", s:["cag25_2","dm_act"]},
    {n:"Urban DM Authority (s.41A)", r:"Constituted for BBMP Jul 2025; HAP 2026 names a GBA-area authority under the Chief Commissioner; no gazette found", st:"nf", s:["dh_udma","pib_udma","hap26"]}
  ]},
  {t:"Metropolitan", items:[
    {n:"Greater Bengaluru Authority", r:"Chair: CM. Plans and coordinates; binding directions to BDA, BWSSB, BESCOM, BMRCL (s.14)", s:["gba_act"]},
    {n:"GBA Chief Commissioner", r:"Emergency action without prior sanction (s.10(4)(b))", s:["gba_act"]},
    {n:"BWSSB, BESCOM, BDA, BMRCL, Traffic Police", r:"Members or invitees of GBA", s:["gba_act"]}
  ]},
  {t:"City Corporation (x5)", items:[
    {n:"Commissioner", r:"Emergency powers (s.85(5)(b)); drains and raja kaluves belong to corporations, which execute GBA's plan (s.15(1))", s:["gba_act"]},
    {n:"Annual DM plan", r:"Must be prepared and gazetted every year (s.270(3)). None found", st:"nf", s:["gba_act"]},
    {n:"Standing Committee, public health and DM", r:"Needs an elected council. None since 2020", st:"miss", s:["gba_act","tnm_sc5"]}
  ]},
  {t:"Ward (369)", items:[
    {n:"Ward Committee", r:"Function: maintain relief centres (Schedule)", s:["gba_act"]}
  ]}
],

// ---------- Flood duty map ----------
duties: [
  ["Rain and flood monitoring, SMS alerts to agencies, public app","KSNDMC","KSNDMC note","ksndmc_uf"],
  ["Annual DM or fire hazard plan; relief centres","Each City Corporation","GBA Act s.270, Schedule","gba_act"],
  ["Emergency action without prior sanction","GBA Chief Commissioner","GBA Act s.10(4)(b)","gba_act"],
  ["Prepare Urban DM Plan, identify disaster-prone areas","Urban DM Authority","DM Act s.41A","dm_amend"],
  ["Approve state, department and district plans","KSDMA","DM Act; CAG","cag25_2"],
  ["District plan and district EOC","Bengaluru Urban DDMA (DC)","DM Act s.30, s.31","dm_act"],
  ["Search and rescue, boats","Fire and Emergency Services; SDRF units","CAG 2025","cag25_2"],
  ["Drains and raja kaluves belong to corporations; GBA sets the plan","City Corporations, GBA","GBA Act s.15(1)","gba_act"],
  ["Lakes and buffers","KTCDA; corporations","KTCDA Act s.12","ktcda_bill"],
  ["Hydrological survey; drain data online; monitoring committee","GBA (was BBMP); Chief Secretary","Karnataka HC, 23 Nov 2023","hc_2023"],
  ["Tree felling in danger","Tree Officer (GBA forest cell)","Tree Act s.8; SOP","hc_tree"]
],

// ---------- Plans ----------
plans: [
  {p:"State DM Plan", st:"partial", d:"Prepared yearly but skipped 2017-18 and 2018-19; latest year named by CAG is 2021-22", s:["cag25_2"]},
  {p:"State DM Rules under DM Act", st:"missing", d:"None notified; HC criticised the gap in 2019", s:["udaya_rules"]},
  {p:"State Flood Action Plan", st:"partial", d:"Issued 2021; floodplain zoning law not enacted as of the CAG report", s:["cag25_5"]},
  {p:"Karnataka Heat Action Plan 2026", st:"partial", d:"The PDF file properties say draft. The Greater Bengaluru section is 4 lines (counted) and names no officer or city actions", s:["hap26"]},
  {p:"Karnataka Lightning Action Plan 2025-26", st:"exists", d:"Repeats NDMA duty: lightning conductors on ground plus two and above", s:["tlap"]},
  {p:"Bengaluru Climate Action and Resilience Plan", st:"partial", d:"Launched Nov 2023 with a Disaster Management sector; no adoption order; no progress report", s:["wri_rel","dh_bcap"]},
  {p:"Karnataka State Action Plan on Climate Change v2", st:"exists", d:"Approved by Centre 2024; no Bengaluru-specific action", s:["ksapcc","dte_ksapcc"]},
  {p:"Ward climate action plans (5 pilot wards)", st:"partial", d:"One ward per corporation; awaiting corporation budget approval", s:["mg_wcap","tbi_wcap"]},
  {p:"Bengaluru Urban district DM plan", st:"unknown", d:"Current year and text not found", s:[]},
  {p:"Urban DM Plan (s.41A)", st:"missing", d:"Not found", s:["dm_amend"]},
  {p:"Corporation DM plans x5 (s.270)", st:"missing", d:"None found gazetted", s:["gba_act"]},
  {p:"Bengaluru urban flood SOP", st:"missing", d:"No official document found", s:[]},
  {p:"Bengaluru city heat action plan", st:"missing", d:"Only the state plan", s:["hap26"]},
  {p:"Urban flood forecast model", st:"missing", d:"CAG, Dec 2023: Rs 1.61 crore spent (90% salaries); model absent. KSNDMC describes one under development", s:["cag25_5"]}
],

// ---------- Money ----------
sdrf: [
  {y:"2021-22", alloc:843.20, rel:632.40, s:["cag25_3"]},
  {y:"2022-23", alloc:885.33, rel:664.00, s:["cag25_3"]},
  {y:"2023-24", alloc:929.60, rel:697.60, s:["pib_sdrf"]},
  {y:"2024-25", alloc:976.00, rel:732.00, s:["pib_sdrf"]},
  {y:"2025-26", alloc:1024.80, rel:768.80, s:["pib_sdrf"]},
  {y:"2026-27", alloc:1239, rel:null, s:["fc16v2"]},
  {y:"2027-28", alloc:1301, rel:null, s:["fc16v2"]},
  {y:"2028-29", alloc:1366, rel:null, s:["fc16v2"]},
  {y:"2029-30", alloc:1434, rel:null, s:["fc16v2"]},
  {y:"2030-31", alloc:1507, rel:null, s:["fc16v2"]}
],
sdrfNote:"Karnataka totals. 2021-23 are receipts in state accounts (CAG); 2023-26 are allocation and Centre release (MHA). 2026-31 are 16th Finance Commission allocations. No public source shows how much reaches Bengaluru.",
pipes: [
  {n:"NDMF Urban Flood programme, Bengaluru", u:"Rs crore", st:[
    {k:"Earmarked (7 cities)", v:2500, s:["fc16v1"], t:"P"},
    {k:"Released (7 cities, to 31 Jul 2025)", v:709.54, s:["fc16v1"], t:"P"},
    {k:"Sanctioned, Bengaluru (47 works)", v:238.72, s:["dh_ndmf"], t:"N"},
    {k:"Spent, Bengaluru", v:null, s:[], t:"NF"}
  ]},
  {n:"World Bank P506272 (USD million)", u:"USD m", st:[
    {k:"Programme size at appraisal", v:677, s:["wb_pid"], t:"P"},
    {k:"IBRD loan approved", v:426, s:["wb_pr"], t:"P"},
    {k:"Signed and disbursed (registry not updated)", v:null, s:["wb_api"], t:"NF"}
  ]},
  {n:"SDMF (mitigation), Karnataka", u:"Rs crore", st:[
    {k:"Unused or not released, 2020 to 2023", v:421.60, s:["cag25_3"], t:"P"},
    {k:"16th FC allocation 2026 to 2031", v:1712, s:["fc16v2"], t:"P"}
  ]}
],
announce: [
  {y:"2022", k:"Drain remodelling, 171 km, 359 works", v:1500, st:"sanctioned", s:["dh_bud22"]},
  {y:"2023-24", k:"Flood control project (state budget)", v:3000, st:"allocated", s:["dh_bud23"]},
  {y:"2023-24", k:"BBMP drains budget line", v:1643.72, st:"allocated", s:["tnm_bbmp23"]},
  {y:"2025-26", k:"Comprehensive Flood Management System (state budget)", v:2000, st:"allocated", s:["tnm_bud25"]},
  {y:"2025-26", k:"BBMP drains plus contaminated water (after state cut)", v:586, st:"allocated", s:["dh_bbmp25"]},
  {y:"2026-27", k:"Five-year flood programme for Bengaluru", v:5000, st:"allocated", s:["tnm_bud26"]},
  {y:"2026-27", k:"Drain works under World Bank programme", v:2000, st:"allocated", s:["tnm_bud26"]},
  {y:"2026-27", k:"Primary drains and lakes", v:273, st:"allocated", s:["tnm_bud26"]},
  {y:"2026-27", k:"East Corporation drain works (World Bank)", v:629, st:"allocated", s:["tnm_gbabud"]}
],
announceNote:"Do not add these up. Sources do not say whether the 2025-26 and 2026-27 Rs 2,000 crore lines are the state's share of the World Bank programme. Actual spending for any year: NF.",
cagMoney: [
  {k:"SDMF mitigation money not used or not released, 2020 to 2023 (CAG)", v:421.60, s:["cag25_3"]},
  {k:"Central (JNNURM) drain assistance lapsed, per CAG", v:83.59, s:["cag21"]},
  {k:"\"Undue benefit\" to drain contractors: risk and cost clause not used (CAG 2021)", v:35.31, s:["cag21"]},
  {k:"Fire dept SDRF rescue funds unspent in bank", v:7.69, s:["cag25_es"]},
  {k:"Flood sensors project outlay (49 of 100 not working)", v:2.36, s:["cag25_5"]},
  {k:"Urban flood model money spent; no model in place (CAG)", v:1.61, s:["cag25_5"]}
],
prepShare:"Preparedness and capacity building got Rs 107.84 crore of Rs 18,699.88 crore in disaster releases, 2017 to 2023: under 1%.",
comp: [
  ["Death (ex gratia)","Rs 4 lakh","Rs 8 lakh (news)","Rs 5 lakh paid in Bengaluru events"],
  ["House fully damaged","Rs 1.2 lakh","Rs 1.6 lakh (news, varies)","Rs 5 lakh (2022 top-up)"],
  ["House partly damaged","Rs 6,500","NF","Rs 50,000 (2022 top-up)"],
  ["Flooded household","Rs 2,500 clothing + Rs 2,500 utensils","NF","Rs 25,000 cap (2022); Rs 10,000 (2024, 2025 announced)"]
],
paid:"We found only one city payout record: Rs 26.74 crore to 10,699 households in 2022. Totals paid for the 2024, 2025 and 2026 events: NF.",

// ---------- Laws ----------
laws: [
  {n:"Disaster Management Act 2005", y:"2005", ty:"Act", body:"Parliament", key:"s.14 SDMA; s.25 DDMA; s.31 district plan; s.41 local authority duties", who:"KSDMA, DDMA, corporations", st:"in force", s:["dm_act"]},
  {n:"DM (Amendment) Act 2025, s.41A", y:"2025", ty:"Act", body:"Parliament", key:"State may notify an Urban DM Authority; Municipal Commissioner chairs; prepares Urban Plan", who:"State; Commissioner", st:"in force", s:["dm_amend","pib_udma"]},
  {n:"Greater Bengaluru Governance Act 2024", y:"2025", ty:"Act", body:"Karnataka Legislature", key:"s.9 GBA; s.10(4)(b) emergency; s.15(1) drains to corporations; s.98(1)(d) DM committee; s.270 annual DM plan", who:"GBA, 5 corporations", st:"in force", s:["gba_act"]},
  {n:"BBMP Act 2020", y:"2020", ty:"Act", body:"Karnataka Legislature", key:"Had a DM chapter", who:"BBMP", st:"repealed", s:["gba_act"]},
  {n:"State DM Rules", y:"NF", ty:"Rules", body:"Govt of Karnataka", key:"Not framed", who:"Revenue (DM)", st:"missing", s:["udaya_rules"]},
  {n:"KTCDA Act 2014, s.12", y:"2014", ty:"Act", body:"Karnataka Legislature", key:"No construction within 30 m of lakes (original)", who:"KTCDA", st:"amended", s:["ktcda_bill"]},
  {n:"KTCDA (Amendment) Act 2025", y:"2025", ty:"Act", body:"Karnataka Legislature", key:"Lake buffer 0 to 30 m by lake size; utilities allowed in buffer", who:"KTCDA", st:"challenged", s:["ktcda_bill","hans_wp"]},
  {n:"UDD notification on drain buffers", y:"2025", ty:"Regulation", body:"Urban Development Dept", key:"Buffers 15 / 10 / 5 m (from 30 / 15 / 10 m)", who:"UDD, GBA", st:"challenged", s:["dh_swdbuf","mongabay_buf"]},
  {n:"NGT, Forward Foundation", y:"2016", ty:"Court", body:"NGT", key:"75 m lake buffer; 50 / 35 / 25 m drain buffers", who:"BBMP, BDA", st:"set aside", s:["ngt2016"]},
  {n:"SC, Mantri Techzone v Forward Foundation", y:"2019", ty:"Court", body:"Supreme Court", key:"Set aside NGT buffer enlargement; upheld encroachment penalties", who:"n/a", st:"final", s:["ll_sc2019"]},
  {n:"Building Bye-laws 2003 (draft 2020)", y:"2003", ty:"Bye-law", body:"BBMP", key:"Rainwater harvesting; 2020 revision final notification NF", who:"Corporations", st:"in force", s:["gba_act"]},
  {n:"BWSSB Act s.72A", y:"2009", ty:"Act", body:"Karnataka Legislature", key:"Rainwater harvesting obligation; penalty on water bill", who:"BWSSB, owners", st:"in force", s:["cag21"]},
  {n:"Karnataka Fire Force (Amendment) Act 2023", y:"2023", ty:"Act", body:"Karnataka Legislature", key:"Fire NOC for buildings 21 m and above", who:"Fire and Emergency Services", st:"in force", s:["prs_fire23"]},
  {n:"Karnataka Preservation of Trees Act 1976, s.8", y:"1976", ty:"Act", body:"Karnataka Legislature", key:"Felling needs Tree Officer permission; emergency SOP", who:"Tree Officer", st:"in force", s:["hc_tree"]},
  {n:"Crowd Control Bill 2025", y:"2025", ty:"Bill", body:"Karnataka Legislature", key:"Permission for 5,000+ gatherings; organiser liability", who:"Organisers, Police", st:"pending", s:["prs_crowd"]},
  {n:"HC SOP on mass gatherings (WP 16530/2025)", y:"2026", ty:"Court", body:"Karnataka HC", key:"SOP of 13 Jan 2026 operative until a law passes", who:"State, Police", st:"in force", s:["bb_stamp"]},
  {n:"Public Property Bill 2026", y:"2026", ty:"Bill", body:"Karnataka Legislature", key:"Gatherings over 1,000 need approval and SOP compliance", who:"Competent authority", st:"pending", s:["prs_pp26","ll_pp26"]},
  {n:"NDMA Urban Flooding Guidelines", y:"2010", ty:"Guideline", body:"NDMA", key:"Desilt drains before 31 Mar. Install 1 rain gauge per 4 sq km. Map all drains. Give early warning.", who:"States, ULBs", st:"in force", s:["ndma_uf"]},
  {n:"NDMA Heat Wave Guidelines", y:"2019", ty:"Guideline", body:"NDMA", key:"City and state heat action plans", who:"SDMA, ULBs", st:"in force", s:["ndma_heat"]},
  {n:"HC: Avenue Supermarts v BBMP", y:"2023", ty:"Court", body:"Karnataka HC", key:"Hydrological survey; drain data online; monitoring committee", who:"GBA, Chief Secretary", st:"compliance NF", s:["hc_2023"]},
  {n:"HC: Citizens Action Group (WP 38401/2014)", y:"2014", ty:"Court", body:"Karnataka HC", key:"Remove drain encroachments. In 2022 the court said the situation 'has arisen as the BBMP has failed to perform its statutory duties of removal of encroachments'", who:"GBA, Revenue", st:"pending", s:["clpr_cag","ll_hc2022"]},
  {n:"HC: ESG v State (WP 817/2008)", y:"2012", ty:"Court", body:"Karnataka HC", key:"Lake protection committees", who:"State, KTCDA", st:"disposed", s:["esg_lakes"]},
  {n:"HC: Vijayan Menon (potholes)", y:"2015", ty:"Court", body:"Karnataka HC", key:"14 Aug 2026: report FIRs on pothole deaths", who:"GBA, State", st:"pending", s:["ll_pothole"]},
  {n:"Lokayukta: KR Circle underpass", y:"2026", ty:"Lokayukta", body:"Karnataka Lokayukta", key:"The GBA Chief Commissioner's office is named as a respondent. A Lokayukta case is not a finding of fault. Outcome: NF", who:"GBA, Central Corp, UDD", st:"pending", s:["dh_lokakr"]},
  {n:"Lokayukta: Bowring wall collapse", y:"2026", ty:"Lokayukta", body:"Karnataka Lokayukta", key:"The Lokayukta decided to register a suo motu case. It named senior offices, including the Chief Secretary and the GBA Chief Commissioner (news, 30 Apr 2026). A Lokayukta case is not a finding of fault. Registration and outcome: NF", who:"GBA, State", st:"pending", s:["dh_lokabow"]},
  {n:"RTI Act s.4(1)(b)", y:"2005", ty:"Act", body:"Parliament", key:"Proactive disclosure of functions, budgets, norms", who:"All public authorities", st:"in force", s:["rti"]}
],
lakeBuffer: [
  {k:"up to 0.05 acre", old:30, nw:0},{k:"0.05 to 1 acre", old:30, nw:3},{k:"1 to 10 acres", old:30, nw:6},
  {k:"10 to 25 acres", old:30, nw:12},{k:"25 to 100 acres", old:30, nw:24},{k:"over 100 acres", old:30, nw:30}
],
drainBuffer: [
  {k:"Primary drain", ngt:50, old:30, nw:15},{k:"Secondary drain", ngt:35, old:15, nw:10},{k:"Tertiary drain", ngt:25, old:10, nw:5}
],
lawGaps: [
  {g:"No State DM Rules about 19 years after the DM Act", s:["udaya_rules"]},
  {g:"KSDMA met 3 times in 2017 to 2023 (CAG); no office or staff as of Sep 2024", s:["cag25_2"]},
  {g:"Floodplain zoning law promised in 2021, not enacted", s:["cag25_5"]},
  {g:"No buffer boundary marks on any drain CAG checked", s:["cag21"]},
  {g:"Two conflicting official drain maps (BDA and BBMP)", s:["cag21"]},
  {g:"Over 40% of BWSSB properties without mandatory rainwater harvesting", s:["cag21"]},
  {g:"Lake and drain buffers were cut in 2025. A High Court petition challenges the cuts. The court issued notices on 14 Dec 2026", s:["hans_wp"]}
],

// ---------- Accountability ----------
offices: [
  {o:"Chief Minister; Chair of GBA and KSDMA", h:"D K Shivakumar", since:"3 Jun 2026", duty:"GBA Act s.9(3)(a); heads KSDMA", s:["air_cm","cag25_2"]},
  {o:"Bengaluru Development Minister; Vice-Chair of GBA", h:"Krishna Byre Gowda", since:"Jun 2026", duty:"GBA Act s.9(3)(b)", s:["sf_port"]},
  {o:"Revenue Minister (disaster portfolio)", h:"G Parameshwara", since:"Jun 2026", duty:"Revenue Dept (DM) runs SDRF/NDRF", s:["outlook_port"]},
  {o:"GBA Chief Commissioner; Member Secretary", h:"M Maheshwar Rao", since:"2 Sep 2025", duty:"s.10(3) executive; s.10(4)(b) emergency powers", s:["tnm_gba","im_nov26"]},
  {o:"GBA Special Commissioner (Disaster Management)", h:"K Lakshmipriya", since:"6 Nov 2026", duty:"Holds the DM subject in GBA", s:["elets_lp"]},
  {o:"Commissioner, Central Corporation", h:"Jagadeesha G", since:"Jun 2026", duty:"s.270 annual DM plan; drains", s:["igv_jun26"]},
  {o:"Commissioner, North Corporation", h:"Pommala Sunil Kumar", since:"3 Sep 2025", duty:"s.270 annual DM plan; drains", s:["sec_psk"]},
  {o:"Commissioner, South Corporation", h:"K N Ramesh", since:"3 Sep 2025", duty:"s.270 annual DM plan; drains", s:["sec_knr"]},
  {o:"Commissioner, East Corporation", h:"D S Ramesh", since:"3 Sep 2025", duty:"s.270 annual DM plan; drains", s:["sec_dsr"]},
  {o:"Commissioner, West Corporation", h:"Shilpa Nag C T", since:"30 Oct 2026", duty:"s.270 annual DM plan; drains", s:["im_oct26"]},
  {o:"Deputy Commissioner, Bengaluru Urban; DDMA Chair", h:"Kantharaju P S", since:"Jun 2026", duty:"DM Act s.25, s.31 district plan", s:["igv_jun26"]},
  {o:"Chair, BWSSB", h:"Dr Manjula N", since:"Jun 2026", duty:"GBA member; World Bank implementing agency", s:["igv_jun26","wb_pid"]},
  {o:"Commissioner, BDA", h:"P Manivannan", since:"31 May 2025", duty:"GBA member; RMP 2015 drain maps", s:["im_bda"]},
  {o:"Additional Chief Secretary, Revenue", h:"Anjum Parwez", since:"26 Nov 2026", duty:"Coordinates the World Bank programme", s:["im_nov26"]},
  {o:"Chief Commissioner of Police, Bengaluru", h:"R Hithendra", since:"18 Nov 2026", duty:"GBA member s.9(3)(m); five commissionerates", s:["im_pol"]},
  {o:"Secretary, Revenue (DM); KSDMA Member Secretary", h:"NF", since:"NF", duty:"Member Secretary of KSDMA", s:["cag25_2"]},
  {o:"Director, KSNDMC", h:"NF", since:"NF", duty:"Flood early warning", s:["ksndmc_uf"]},
  {o:"Director, Fire and Emergency Services", h:"NF", since:"NF", duty:"GBA member s.9(3)(s) (the Act names the Director)", s:["gba_act"]}
],
mlas: {150:["Yelahanka","S R Vishwanath","BJP"],151:["K R Pura","B A Basavaraja","BJP"],152:["Byatarayanapura","Krishna Byregowda","INC"],153:["Yeshvanthapura","S T Somashekhar","Unattached"],154:["Rajarajeshwari Nagar","Munirathna","BJP"],155:["Dasarahalli","S Muniraju","BJP"],156:["Mahalakshmi Layout","Gopalaiah K","BJP"],157:["Malleshwaram","Dr Ashwath Narayan C N","BJP"],158:["Hebbal","B S Suresha (Byrathi)","INC"],159:["Pulakeshinagar (SC)","A C Srinivasa","INC"],160:["Sarvagnanagar","K J George","INC"],161:["C V Raman Nagar (SC)","S Raghu","BJP"],162:["Shivajinagar","Rizwan Arshad","INC"],163:["Shantinagar","N A Haris","INC"],164:["Gandhinagar","Dinesh Gundu Rao","INC"],165:["Rajajinagar","S Suresh Kumar","BJP"],166:["Govindrajnagar","Priya Krishna","INC"],167:["Vijaynagar","M Krishnappa","INC"],168:["Chamrajpet","B Z Zameer Ahmed Khan","INC"],169:["Chickpet","Uday B Garudachar","BJP"],170:["Basavanagudi","Ravisubramanya L A","BJP"],171:["Padmanabhanagar","R Ashoka","BJP"],172:["B T M Layout","Ramalinga Reddy","INC"],173:["Jayanagar","C K Rama Murthy","BJP"],174:["Mahadevapura (SC)","Manjula S","BJP"],175:["Bommanahalli","Satish Reddy M","BJP"],176:["Bengaluru South","M Krishnappa","BJP"],177:["Anekal (SC)","B Shivanna","INC"]},
mps: [["Bangalore North","Shobha Karandlaje","BJP"],["Bangalore Central","P C Mohan","BJP"],["Bangalore South","Tejasvi Surya","BJP"],["Bangalore Rural","Dr C N Manjunath","BJP"]],
council: [
  {d:"10 Sep 2020", e:"Elected BBMP council term ends; administrator appointed", s:["tnm_sc1"]},
  {d:"4 Dec 2020", e:"High Court directs polls; Supreme Court stays it on 18 Dec 2020", s:["tnm_sc1"]},
  {d:"24 Apr 2025", e:"GBA Act published", s:["gba_act"]},
  {d:"2 Sep 2025", e:"GBA and five corporations replace BBMP", s:["tnm_gba"]},
  {d:"19 Nov 2025", e:"Final delimitation: 369 wards", s:["dh_369"]},
  {d:"12 Jan 2026", e:"SC: polls before 30 Jun 2026 in all circumstances", s:["tnm_sc1"]},
  {d:"20 May 2026", e:"SC extends to 31 Aug 2026", s:["tnm_sc2"]},
  {d:"17 Jul 2026", e:"SC extends to December 2026", s:["verd_sc3"]},
  {d:"13 Nov 2026", e:"SEC seeks 31 Jan 2027", s:["siasat_sec"]},
  {d:"14 Dec 2026", e:"In court, the SC declined a two-month extension (oral remarks, news). It asked orally for polls by 31 Dec. Written order: NF. It wants a schedule by 16 Dec. It asks if polls can end by 15 Feb 2027.", s:["dc_sc4","tnm_sc5"]},
  {d:"16 Dec 2026", e:"Hearing listed; outcome NF", s:["tnm_sc5"]}
],
findings: [
  {b:"CAG Report 08 of 2025", d:"17 Dec 2025", f:"KSDMA met thrice in 2017 to 2023; no staff or office as of Sep 2024; local authorities had not prepared DM plans", w:"State, KSDMA", s:["cag25_2"]},
  {b:"CAG Report 08 of 2025", d:"17 Dec 2025", f:"49 of 100 drain sensors not working; flood model absent after Rs 1.61 crore; recommends fixing responsibility", w:"KSNDMC, Revenue (DM)", s:["cag25_5"]},
  {b:"CAG Report 2 of 2021", d:"15 Sep 2021", f:"Conflicting drain maps; no action on 714 encroachments; Rs 83.59 crore central aid lost; Rs 35.31 crore undue benefit; 780 MLD sewage in drains", w:"BBMP, BDA", s:["cag21"]},
  {b:"Karnataka High Court", d:"12 Sep 2022", f:"The situation 'has arisen as the BBMP has failed to perform its statutory duties of removal of encroachments'; 2019 directions 'have not been complied with'", w:"BBMP, State", s:["ll_hc2022"]},
  {b:"Karnataka High Court", d:"23 Nov 2023", f:"Drain blockage a perennial problem; ordered survey, online drain data, monitoring committee. Compliance NF", w:"BBMP, Chief Secretary", s:["hc_2023"]},
  {b:"D'Cunha Commission", d:"11 Jul 2025", f:"Per news summaries of the public extract (full report not public): policing failure named as a main cause; stadium unsuitable for mass gatherings", w:"RCB, KSCA, DNA; five police officers. The State said it will take legal action. A commission finding is not a court verdict. Court outcome: NF", s:["tnm_stamp","sf_cunha"]},
  {b:"Karnataka Lokayukta", d:"May 2025", f:"Rebuked BBMP and BWSSB over recurring floods; action-taken report sought. Status NF", w:"BBMP, BWSSB", s:["dh_loka25"]},
  {b:"Karnataka Lokayukta", d:"Nov 2025", f:"Raids over alleged Rs 250 crore civil works irregularities; nine officials named in an FIR (an FIR is not a finding of guilt)", w:"BBMP engineers", s:["nk_loka250"]},
  {b:"Legislature (Koliwad committee)", d:"2016 to 2017", f:"10,785 acres of lake area encroached across 1,547 lakes; 30% by government agencies", w:"Developers, BDA and other agencies", s:["tnm_koliwad"]}
],
promises: [
  {st:"Polls concluded before 30 Jun 2026 in all circumstances", by:"Supreme Court", d:"12 Jan 2026", ev:"The Court extended the date twice in 2026", tone:"warning", s:["tnm_sc1","tnm_sc2","verd_sc3"]},
  {st:"Polls for all five corporations in December 2026", by:"Supreme Court", d:"17 Jul 2026", ev:"SEC sought Jan 2027; no poll schedule found as of 18 Dec", tone:"warning", s:["siasat_sec","tnm_sc5"]},
  {st:"Flooding fixed in 166 of 210 localities (reported as 70%)", by:"D K Shivakumar (then Deputy CM)", d:"20 May 2025", ev:"The report gives 166 of 210 as 70%. 166 of 210 is 79% (computed). News in Sep 2026 still cites 210 spots", tone:"warning", s:["dks_166","oi_sep26"]},
  {st:"Critical flood works done by end of May 2026 or suspension", by:"GBA review", d:"13 Apr 2026", ev:"Completion data NF; NDMA date is 31 Mar; known spots flooded 15 Sep 2026", tone:"warning", s:["nk_apr26","oi_sep26","ndma_uf"]},
  {st:"Most road projects done by Feb 2027", by:"Krishna Byre Gowda", d:"24 Nov 2026", ev:"Not yet due; no drain desilting date given", tone:"neutral", s:["week_kbg"]},
  {st:"Rs 5,000 crore five-year flood programme", by:"State Budget 2026-27", d:"6 Mar 2026", ev:"Release and spending NF", tone:"neutral", s:["tnm_bud26"]},
  {st:"Committee to monitor drains every monsoon", by:"Karnataka HC direction", d:"23 Nov 2023", ev:"Constitution or meetings NF", tone:"warning", s:["hc_2023"]},
  {st:"Strengthen KSDMA with staff and regular meetings", by:"State reply to CAG", d:"Aug 2024", ev:"CAG: no office or staff as of Sep 2024", tone:"critical", s:["cag25_2"]}
],

// ---------- Priorities and alignment ----------
ndmaCheck: [
  {g:"Pre-monsoon desilting done before 31 March every year", now:"GBA set end of May 2026 for critical works", st:"behind", s:["ndma_uf","nk_apr26"]},
  {g:"Automatic rain gauges at 1 per 4 sq km", now:"100 gauges for about 712 sq km: 1 per 7.1 sq km (computed)", st:"behind", s:["ndma_uf","ksndmc_uf"]},
  {g:"Urban flood early warning system", now:"Flood forecast model absent (CAG, Dec 2023); 49 of 100 drain sensors not working", st:"behind", s:["cag25_5"]},
  {g:"GIS inventory of all drains", now:"CAG found two maps that do not agree. The High Court ordered a survey and online data in 2023. Compliance: NF.", st:"unknown", s:["cag21","hc_2023"]},
  {g:"Rainwater harvesting in every building", now:"Over 40% of BWSSB properties non-compliant (CAG 2021)", st:"behind", s:["cag21"]},
  {g:"Remove encroachments on drains and floodplains", now:"About 4,300 identified, about 2,330 removed (May 2025)", st:"partial", s:["tnm_may25"]},
  {g:"Urban Flooding Cell in state and ULBs", now:"Not found", st:"unknown", s:["ndma_uf"]},
  {g:"Catchment basis for drain design", now:"CAG: BBMP did not adhere to NDMA and IRC design norms", st:"behind", s:["cag21"]}
],
priorities: [
  {doc:"Karnataka Budget 2026-27", d:"6 Mar 2026", p:"Rs 5,000 crore for floods over five years. Rs 2,000 crore for World Bank drain works. Rs 273 crore for drains and lakes.", s:["tnm_bud26"]},
  {doc:"World Bank P506272", d:"23 Jun 2025", p:"183 lakes hold flood water. 173 km of new drain walls. 8 zonal drain maintenance units. A working KSDMA with a risk financing unit. Flood models and early warning.", s:["wb_pr","wb_pid"]},
  {doc:"GBA corporation budgets 2026-27", d:"Mar 2026", p:"East: Rs 629 crore for drains (World Bank). Central: Rs 10 crore for blue-green corridors. South: Rs 2 crore for sponge parks.", s:["tnm_gbabud"]},
  {doc:"GBA pre-monsoon directions", d:"13 Apr 2026", p:"Critical works by end May; drone surveys of drains; seven watch areas incl. Kendriya Vihar, Hebbal, Sai Layout", s:["nk_apr26"]},
  {doc:"Karnataka Heat Action Plan 2026", d:"2026", p:"Heatwave added to SDRF notified calamities; GBA DM authority led by Chief Commissioner coordinates", s:["hap26"]},
  {doc:"NDMA Urban Flooding Guidelines", d:"2010", p:"Desilt by 31 Mar. Install 1 gauge per 4 sq km. Give early warning. Map all drains. Use the Incident Response System.", s:["ndma_uf"]}
],
alignment: [
  {a:"State DM Plan", b:"National DM Plan 2019", r:"aligned", t:"State adopted the NDMP format (CAG)", s:["cag25_2"]},
  {a:"World Bank programme", b:"State climate plan, Bengaluru Climate Action Plan, state DRM plan", r:"aligned", t:"Named as the programme boundary", s:["wb_pid"]},
  {a:"BBMP drain design", b:"NDMA 2010 and IRC", r:"not aligned", t:"CAG: did not adhere", s:["cag21"]},
  {a:"Local authority DM plans", b:"NDMA, SDMA, DDMA guidelines", r:"not aligned", t:"None prepared in test-checked districts", s:["cag25_2"]},
  {a:"GBA Act s.270 plans", b:"NDMP or Sendai Framework", r:"no reference", t:"The Act text names neither", s:["gba_act"]},
  {a:"State DRR Road Map 2025-30", b:"Sendai Framework", r:"reported", t:"News only; document not found", s:[]}
],

// ---------- Gaps ----------
// ---------- Expert gaps (added 20 Dec 2026) ----------
// Outbreaks the State reported to IDSP, Bengaluru Urban. Place is the area, not the building.
outbreaks: [
  ["31 May 2022","Ward 150, Bellandur (Mahadevapura zone)","Cholera",169,1,"No water result given; all 5 stool samples had cholera"],
  ["26 Nov 2022","Kannuru (East taluk)","Diarrhoea",104,0,"All water samples not fit to drink"],
  ["19 Jan 2023","Varthur (Mahadevapura zone)","Diarrhoea",44,0,"Water result awaited at report"],
  ["8 Feb 2023","Bengaluru Urban","Chickenpox",29,0,"Not applicable"],
  ["19 Apr 2023","Bidarahalli (East taluk)","Diarrhoea",297,0,"Four water samples not fit to drink"],
  ["7 Jun 2023","Ward 191, Singasandra (Bommanahalli)","Diarrhoea",99,0,"5 of 10 water samples not fit to drink"],
  ["24 Aug 2023","Ward 11, Byatarayanapura","Chikungunya",8,0,"Not applicable"],
  ["30 Aug 2023","Palace Guttahalli","Diarrhoea",16,0,"1 water sample had E. coli"],
  ["28 Mar 2024","Kadugondanahalli","Diarrhoea",5,0,"1 water sample not fit to drink"],
  ["6 Apr 2024","A medical college hostel","Cholera",47,0,"Water sample fit to drink"],
  ["27 Nov 2025","GBA South area","Diarrhoea",26,0,"5 of 34 water samples not fit to drink"],
  ["16 Mar 2026","Agrahara (Yelahanka)","Diarrhoea",83,0,"1 tap sample had faecal contamination"],
  ["22 Jun 2026","Bengaluru South taluk","Diarrhoea",36,0,"2 water samples not fit to drink"],
  ["25 Jun 2026","Shantala Nagar","Diarrhoea",14,0,"4 of 6 water samples not fit to drink"],
  ["30 Jul 2026","Kengeri (Bengaluru South)","Dengue",10,0,"Not applicable"],
  ["3 Sep 2026","Hunasamaranahalli (Yelahanka)","Gastroenteritis",41,0,"1 of 3 water samples not fit to drink"]
],
outbreakNote:"Outbreaks in Bengaluru Urban district that the State reported to IDSP. We read the weekly reports for 2022 to week 41 of 2026, except 2022 week 31, 2023 weeks 26 to 32, 39 to 41, 43 and 47 to 52, and 2025 weeks 1 to 13. So 16 is the count we found, not a full count. The district is larger than the GBA area. IDSP lists outbreaks that states report, not all cases. In 10 of the 13 diarrhoea, gastroenteritis and cholera outbreaks, at least one water sample was not fit to drink. The reports for 2022 weeks 36 to 40 (Sep 2022 floods) and 2025 weeks 20 to 22 (May 2025 rain) have no Bengaluru Urban entry. This does not show whether outbreaks happened in those weeks.",

// NCRB city table: two groups only
ncrbCity: [
  {k:"Accidental deaths, Bengaluru city (NCRB)", v:"3,643 (2018); 4,016 (2019; 47.2 for each 1 lakh people); 4,414 (2023, news)", s:["ncrb19","hans_ncrb23"]},
  {k:"Of these, deaths from forces of nature (flood, lightning, heat and others)", v:"0 (2018); 0 (2019). NCRB counts drowning, electrocution, falls and collapse as other causes, not as forces of nature", s:["ncrb19"]},
  {k:"City deaths by cause (drowning, electrocution, collapse, fire)", v:"NF: the printed city table (Table 1.2) gives two groups only. NCRB says more city tables are on its website (Additional Tables for ADSI); we could not open them", s:["ncrb19"]},
  {k:"City rows for 2020 to 2024", v:"NF: the NCRB and data.gov.in tables could not be opened (Dec 2026)", s:["ncrb_adsi"]}
],

// Climate: projections and the observed record
rainDays: [
  {k:"100+ mm, past", v:2, past:1},
  {k:"100+ mm, RCP4.5", v:31},
  {k:"100+ mm, RCP8.5", v:47},
  {k:"51-100 mm, past", v:33, past:1},
  {k:"51-100, RCP4.5", v:87},
  {k:"51-100, RCP8.5", v:89}
],
rainDaysNote:"Days of 51 to 100 mm and of over 100 mm rain, from the state climate plan (Version 2, Figure 3.13), Bengaluru Urban district. Past is 1987 to 2016 (grey); projections are 2021 to 2050 (blue). In the plan, the day counts for each period add to 3,660 days. This matches 30 seasons of June to September, so October and November rain may not be in these counts (computed). These are model counts for the district, not station records. A projection is a model result, not a forecast. RCP 4.5 and RCP 8.5 are two emission paths.",
climateFacts: [
  {k:"Projected rain, Jun to Sep, 2021 to 2050 (RCP 4.5)", v:"10% to 15% more than 1987 to 2016", s:["ksapcc"]},
  {k:"Projected days over 100 mm in each season, 2021 to 2050 (state climate plan)", v:"1 more (RCP 4.5); 2 more (RCP 8.5)", s:["ksapcc"]},
  {k:"Projected drought years, 2021 to 2050", v:"3 fewer (RCP 4.5); 4 fewer (RCP 8.5)", s:["ksapcc"]},
  {k:"Projected rise in mean maximum temperature, 2021 to 2050 (2011 plan, older scenario A1B)", v:"2.06 C over 1961 to 1990. Do not compare with the RCP rows", s:["adb_metro"]},
  {k:"Heatwave days, projected, Bengaluru Urban", v:"NF", s:[]},
  {k:"City climate plan (BCAP) projections", v:"NF: the plan text was not reachable online for us", s:[]},
  {k:"Average yearly rain, Bengaluru Urban (IMD, 1971 to 2020)", v:"816.2 mm on 48 rainy days; 55% falls Jun to Sep", s:["imd_ka"]},
  {k:"Heaviest rain in 24 hours on record, district (IMD)", v:"256.0 mm at Yelahanka, 30 Oct 1991", s:["imd_ka"]},
  {k:"Excess rain years, district (IMD, 1971 to 2020)", v:"13", s:["imd_ka"]}
],

// People most at risk
shelters: [
  {k:"Needed, 2021", v:84, s:["ll_shelter"]},
  {k:"Working, 2021", v:10, s:["ll_shelter"]},
  {k:"Exist, 2025", v:48, s:["cm_shelter"]}
],
atRisk: [
  {k:"Homeless people", v:"6,864 in Bengaluru Urban (Census 2011, news). Current GBA count: NF", s:["tnm_homeless"]},
  {k:"Night shelters", v:"High Court, Jul 2021: 84 needed in the BBMP area and 10 working; it set 3 and 6 month deadlines. 48 in place in 2025; national DAY-NULM funding for 40 of them has ended (news)", s:["ll_shelter","cm_shelter"]},
  {k:"Street vendors", v:"27,665 to be recognised after the Sep to Dec 2024 survey (Deputy Chief Minister, May 2025); ID cards not issued at Jun 2025 (news)", s:["tnm_vend"]},
  {k:"Construction workers", v:"42,50,122 registered in Karnataka; CAG found the register not well checked. Bengaluru figure: NF", s:["cag_bocw"]},
  {k:"Gig workers", v:"The 2025 Act (s.16) requires rest periods and rest and sanitary facilities. It has no clause on heat or rain", s:["gig_act"]},
  {k:"Migrants", v:"44,29,433 in BBMP limits (Census 2011 migration table, news). About 52% of the 84,95,492 people in the ward table (computed; the two tables may not use the same area)", s:["tnm_migr","census_pca"]},
  {k:"Children", v:"Schools and anganwadis closed for rain on 21 Oct 2024 (Deputy Commissioner, news). List of schools in flood zones: NF", s:["tnm_school"]},
  {k:"Slums near drains or flood spots", v:"NF: no official count", s:[]},
  {k:"Women", v:"NF: no disaster deaths or relief data by sex", s:[]},
  {k:"Homes removed in drain and lake drives", v:"NF: no official total, 2022 to 2026", s:[]}
],

// Services lost in events
services: [
  ["5 to 6 Sep 2022","Water","T.K. Halli pumping station (Mandya district) flooded. BWSSB said there would be no supply on 5 and 6 Sep in many areas (about 50 in one report; the TNM list names more)",["tnm_tkh","an_tkh"]],
  ["2 Jun 2024","Metro","Tree on the Purple Line track, MG Road to Indiranagar, from 7:26 pm; normal service the next morning",["tnm_metro24"]],
  ["16 Oct 2024","Metro","Tree near SV Road station; limited service from 6:15 am to 8:05 am",["nk_metro24"]],
  ["29 Apr 2026","Power","Inside GBA: 186 poles and 38 transformers down (Rs 50.52 lakh). The BESCOM helpline logged 12,311 complaints (area not stated)",["cp_bescom"]],
  ["26 May 2026","Metro","Branch on the Purple Line track, ITPL to Sathya Sai Hospital; service stopped from 6 pm",["oi_metro26"]],
  ["Any year","Telecom","NF: no outage count found",[]],
  ["Any year","All","NF: no official log of service loss from BESCOM, BWSSB, BMRCL or the airport; no critical services list for the city",[]]
],

// The site's four stages against the national plan
cycleMap: [
  ["Mitigation (prevention and risk reduction)","01 Avert and warn","Drain and lake works, buffers, plans",["ndmp19"]],
  ["Preparedness","01 Avert and warn","Warnings, drills and control rooms. CAG: no mock drills for natural hazards in the districts it checked",["ndmp19","cag25_2"]],
  ["Response","Response system tab (not a stage)","NDRF and SDRF teams worked the Oct 2024 floods (news). GBA control room count: NF",["ndmp19","air_oct24"]],
  ["Recovery (restoration to building back better)","02 Record, 03 Pay, 04 Recover","NDMP puts damage assessment inside recovery. No damage and needs assessment found for any Bengaluru event",["ndmp19"]],
  ["Risk transfer and insurance (NDMP 11.8)","Not a stage","NDMP: the Government of India \"is acting as a self-insurer\" for relief funds. The 15th Finance Commission proposed four insurance measures for NDMA to study. Karnataka scheme and home insurance uptake: NF",["ndmp19","fc15_ch8"]],
  ["Social inclusion (NDMP Ch 4)","People tab (not a stage)","Households paid after the 2024 to 2026 events: NF. Relief for lost work (vendors, daily workers): NF",["ndmp19"]]
],

// Hospitals: safety rules and audit
hospCheck: [
  {k:"Disaster plan", v:23, t:29},
  {k:"Disaster committee", v:20, t:29},
  {k:"Evacuation plan", v:1, t:29}
],
hospFacts: [
  {k:"Hospital disaster plan (NDMA 2016)", v:"Every hospital must have a written disaster plan with a hazard check. Table-top drill each quarter; ward and ICU evacuation drill once a year", s:["ndma_hosp"]},
  {k:"Hospitals in flood-prone areas (NDMA 2016)", v:"New hospitals are not allowed there; existing ones may not expand. \"Local municipal bodies shall undertake to assess these vulnerable areas\"", s:["ndma_hosp"]},
  {k:"List of Bengaluru hospitals in flood-prone areas", v:"NF", s:[]},
  {k:"CAG test check, 29 health institutions up to CHC level in 5 districts incl. Bengaluru Urban, 2016-17 to 2021-22", v:"23 had a disaster plan; 20 had a disaster committee; \"Except Victoria Hospital, none ... had evacuation plans\"", s:["cag24_health"]},
  {k:"Fire safety, same audit", v:"\"Except for five HIs, none of the other HIs had obtained NOC from the fire department\". Two institutions \"had no firefighting mechanism\" (CAG). Audit period 2016-17 to 2021-22", s:["cag24_health"]},
  {k:"Karnataka hospitals with fire safety approval", v:"329 of 8,728; government hospitals 14 of 2,878 (Health Minister in the Council, news)", s:["md_fire25"]},
  {k:"Corporation health centres", v:"BBMP is one of two city bodies in Karnataka with urban health centres, mainly maternity homes (CAG). Current GBA count: NF", s:["cag24_health"]}
],

// Helplines, complaints and coordination
channels: [
  {k:"1533", v:"GBA toll-free helpline (GBA website)", s:["gba_web"]},
  {k:"1916", v:"BWSSB call centre (BWSSB website)", s:["bwssb_web"]},
  {k:"1912", v:"NF: we did not find the BESCOM helpline number on a BESCOM page", s:[]},
  {k:"112", v:"One emergency number for police, fire and ambulance, since Nov 2019 (news)", s:["tnm_112"]},
  {k:"Sahaaya 2.0", v:"GBA's official complaint system (GBA website). Counts by type and a public dashboard: NF", s:["gba_web"]},
  {k:"One rain day, 29 Apr 2026", v:"170 tree falls, 408 branch falls and 68 waterlogging complaints; GBA said it would close them in 3 hours (news)", s:["bl_rain26"]},
  {k:"Single complaint platform", v:"Planned in Jul 2026 to bring in BWSSB, BDA and BMRCL (news)", s:["nk_sahaaya"]},
  {k:"Pre-monsoon direction, 13 Apr 2026", v:"GBA told civic bodies to open control rooms, name nodal officers and work with BWSSB, BESCOM, Metro, Railways and fire services (news)", s:["nk_premon"]},
  {k:"Sub-division flood teams, 1 May 2026", v:"East City Corporation: each team has BWSSB, BESCOM, traffic police and railway members, and keeps a flood register (news)", s:["pw_east"]},
  {k:"September 2026", v:"News repeats the April directions. Order number and text: NF", s:["oi_sep26"]}
],

nf: [
  "Official 2026 rain-related death toll for the GBA area",
  "Current GBA count of flood-prone spots, fixed and pending, by corporation",
  "Any corporation DM plan gazetted under GBA Act s.270(3)",
  "Gazette notification of the Bengaluru Urban DM Authority, and its status after BBMP ceased",
  "Bengaluru or GBA share of Karnataka SDRF releases and spending, any year",
  "Spending under the NDMF urban flood programme in Bengaluru",
  "World Bank loan signing, effectiveness and disbursement",
  "Actual drain spending (accounts) for any year, 2022-23 to 2025-26",
  "Totals paid to Bengaluru households after the 2024, 2025 and 2026 events",
  "Compliance with the Nov 2023 High Court order on drain data and monitoring",
  "Corporation control room numbers and the count of GBA control rooms, 2025 and 2026",
  "Names of KSDMA Member Secretary, KSNDMC Director, Fire DG",
  "Outcome of the 16 Dec 2026 Supreme Court hearing on polls",
  "Whether the 2025 ward count (369) or the poll basis (336) is current",
  "Reconciliation of 369 and 336 ward counts",
  "Full D'Cunha commission report (only 4 pages public)",
  "Annual tree fall, fire death and pothole death series for the city",
  "Official stormwater drain (raja kaluve) map as open data; map uses OSM drains as a stand-in",
  "Ward-level heat or land surface temperature data for GBA",
  "Bengaluru heat deaths and heat-illness counts, any year",
  "IMD heatwave-day counts for Bengaluru Urban",
  "Storm-only electrocution deaths; BESCOM outage counts per storm",
  "Lightning conductor audit of GBA schools and public buildings",
  "Climate Action Cell constitution order, staff and steering committee",
  "Full text of the climate action plan's Disaster Management sector actions and numeric targets",
  "Earthquake preparedness (not yet researched)",
  "Major accident hazard units, district crisis group and off-site emergency plan for Bengaluru Urban",
  "Official list of hospitals, schools, substations and pumps in flood zones",
  "Work-level list and completion of the 47 urban flood programme works and the 359 works of 2022",
  "World Bank drain works award after the 2025 tender cancellations",
  "Official full-year dengue counts and deaths for Bengaluru, 2024 to 2026",
  "BWSSB drinking water test results; any health advisory after a flood",
  "NCRB city rows for 2020 to 2024, and any city split by cause",
  "Heatwave-day projections for Bengaluru Urban; projection figures in the city climate plan",
  "Count of slums near drains or flood spots; homes removed in drain and lake drives",
  "Disaster deaths or relief by sex; current count of homeless people",
  "Official log of power, water, metro, telecom and airport loss in events",
  "Insurance scheme for Karnataka homes or public assets",
  "Sahaaya complaint counts by type",
  "City heatstroke counts from IHIP; any GBA heat order",
  "Hospitals in Bengaluru flood zones; current count of GBA health facilities"
],
// ---------- Method and corrections ----------
method: [
  {k:"What this is", v:"This site is a public record of disaster duties in the GBA area. It shows what the law and official documents require. It also shows what the public record contains. It makes no demands. It is an independent public record, not a government site. We call it a war room because it puts in one place what the public record shows about disaster duties."},
  {k:"Which duties we track", v:"We track duties that a law, guideline, court order or government commitment gives for the GBA area. Any level of government can hold the duty. Each row names its duty holder. The list shows duties that are met and duties that are not."},
  {k:"How status is set", v:"At target: the record meets the written target. Behind: at least half way, or the target is advisory. Far from target: under half way, shown by an official or primary record. Not in public record: no verifiable public source either way."},
  {k:"Not found (NF)", v:"Searched for and not found in a verifiable public source. It is a gap in the public record, not proof that something does not exist."},
  {k:"Sources", v:"P means a primary record (statute, gazette, court, CAG, government or multilateral document). N means a news report. Every figure is listed with its source on this tab. Where official figures disagree, both are shown."},
  {k:"Lok Sabha reply on dengue", v:"The Lok Sabha reply (Unstarred Question 831, 29 Nov 2024) was read in a search result. The PDF did not open for us. We list it as a primary record because it is a parliament answer."},
  {k:"Names", v:"Officials are named as current office holders, for the record. Naming is not a finding of personal fault. Check posting dates from news reports against the government order."},
  {k:"Dates", v:"Each Watch row shows the date of its latest public record. The page as a whole was last checked on the date in the header."},
  {k:"Corrections", v:"Any office or reader can send a correction with a document by opening an issue at github.com/Ashwask/gba-war-room/issues. We publish each correction in the log below."}
],
corrections: [
  {d:"21 Dec 2026", w:"Fire stations: the count of 20 stays. The need of about 71 (52 more stations) came from the removed news article and is no longer shown. The advisory norm of about 79 stays (Deccan Herald)", y:"The source page for the need figure is removed"},
  {d:"21 Dec 2026", w:"Three news and IMD links now point to archived copies. The fire station article is marked as removed by the publisher", y:"The original pages return 404 or 410"},
  {d:"20 Dec 2026", w:"Dengue chart now uses official Karnataka totals (NCVBDC) and the Lok Sabha figure for Bengaluru, 15,565 to 20 Nov 2024. The news series stays as a fact with a note", y:"Some reports give 15,282, shown as BBMP 2024, as a Karnataka total"},
  {d:"20 Dec 2026", w:"'NCRB gives yearly city totals by cause' changed: the printed NCRB city table gives two groups only, forces of nature and other causes. NCRB says more city tables are on its website", y:"Checked against the NCRB 2019 city table"},
  {d:"20 Dec 2026", w:"1533 shown as the GBA helpline", y:"Confirmed on the GBA website"},
  {d:"20 Dec 2026", w:"Headline now gives both rates: about 120 a year removed and about 630 a year added since 2022. The working shows 16 to 18 years only if no new cases come", y:"The known total rose from 2,626 to about 4,300, so a fixed count of years was too low (second review)"},
  {d:"20 Dec 2026", w:"Removed 'Small drains are not even mapped'", y:"It rested on a CAG audit of 2013 to 2018; a 2022 tertiary drain map exists on OpenCity, and a 2023 court survey order is on record"},
  {d:"20 Dec 2026", w:"'No official city series of deaths' changed: NCRB gives yearly city totals by cause; no official count for each event", y:"NCRB ADSI has city tables"},
  {d:"20 Dec 2026", w:"'0 of 10 hazards with a plan' replaced by '0 of 5 corporation plans found (s.270)'", y:"One required plan was counted once for each hazard, and one hazard is not researched"},
  {d:"20 Dec 2026", w:"Rain and collapse deaths: 7 events, not 6; death split now computed from the event list; electrocutions shown as 5 plus 1 from a single source", y:"Counts checked against the event list"},
  {d:"20 Dec 2026", w:"Not-found items shown grey again in the status strip and hazard charts; 'Not researched' and 'Not applicable' shown apart", y:"Regression from the first review"},
  {d:"20 Dec 2026", w:"Dengue row renamed 'Vector and water-borne disease'; rain and dengue sentence and ambulance ratio removed", y:"They suggested links that the record does not show"},
  {d:"20 Dec 2026", w:"Recovery figure shown as 22,496 of 1,10,407 'not started at audit', statewide", y:"Matches the CAG wording"},
  {d:"20 Dec 2026", w:"Density cites the ward delimitation, not the census; fire distance labelled straight line from an incomplete list", y:"Source and method stated"},
  {d:"20 Dec 2026", w:"Legal and tone review: fire and collapse event text limited to what the cited sources say; Lokayukta, commission and court rows say a case or finding is not a verdict; court findings quoted in the court's words; loaded words and headline-style source labels replaced", y:"Keep each claim to its source and avoid any implied allegation"},
  {d:"20 Dec 2026", w:"Header says: independent public record, not a government site", y:"The name could read as an official control room"},
  {d:"18 Dec 2026", w:"Headline replaced with three countable facts (approved)", y:"The earlier draft overreached what the record shows"},
  {d:"18 Dec 2026", w:"Headline changed to the April 2026 rain record and the 2010 desilting rule", y:"Owner chose a new headline; both facts have sources (IMD via TNM; NDMA 2010)"},
  {d:"18 Dec 2026", w:"Headline changed to the drain encroachment rate (about 16 more monsoons at the current rate); working shown under the headline", y:"Owner asked for a rate-based headline; all inputs have sources; the rate and years are computed"},
  {d:"18 Dec 2026", w:"Headline shortened to two lines", y:"Owner asked for a compact headline; same figures"},
  {d:"18 Dec 2026", w:"World Bank: shown as USD 426 m approved, signing and disbursement not public", y:"The registry figure of 0 is a stale record, not evidence that nothing was committed"},
  {d:"18 Dec 2026", w:"Supreme Court timeline: 14 Dec hearing described correctly; 16 Dec outcome marked NF; 31 Dec described as an oral request", y:"The earlier row misdated the hearing"},
  {d:"18 Dec 2026", w:"S T Somashekhar listed as Unattached", y:"The Assembly list shows him Unattached"},
  {d:"18 Dec 2026", w:"Removed 'NDRF called in, May 2025' and 'hospital building audit ordered, Apr 2026'", y:"The cited sources do not say this"},
  {d:"18 Dec 2026", w:"Lokayukta Bowring case worded as 'decided to register a case'", y:"Matches the source; registration and outcome not found"},
  {d:"18 Dec 2026", w:"Deaths split into rain or storm events and other emergencies; 2022 added to the by-year count", y:"The earlier text mixed event types and left out one year"},
  {d:"18 Dec 2026", w:"Points outside GBA removed from map layers; one flood point moved to its correct ward", y:"Location check against ward boundaries"},
  {d:"18 Dec 2026", w:"Not found items shown in grey, not red; status rule published", y:"Absence from the public record is not proof of absence"}
],

// ---------- Works: what the money buys ----------
works: [
  {w:"359 drain works, 171 km, mostly retaining walls", ty:"Concrete", st:"State 2022 programme", amt:"1,500", where:"72 vulnerable areas", stage:"Sanctioned 2022", out:"Km completed: NF", s:["dh_bud22"]},
  {w:"173 km of new drain walls and lining; 80 km of old walls strengthened; 50 lakes with sensors; linked flood system", ty:"Concrete and lakes", st:"World Bank (result-linked, USD 68 m)", amt:"USD 68 m", where:"BBMP area", stage:"Approved Jun 2025; about 16 tenders cancelled Aug 2025; award NF", out:"NF", s:["wb_essa","dh_tender"]},
  {w:"Nature-based works in each zone's flood hotspots; water security plan", ty:"Nature-based", st:"World Bank (USD 30 m)", amt:"USD 30 m", where:"8 zones", stage:"Approved Jun 2025", out:"NF", s:["wb_essa"]},
  {w:"8 zonal drain maintenance units; early warning; KSDMA reform; risk financing unit", ty:"Institutions and warning", st:"World Bank (USD 185 m)", amt:"USD 185 m", where:"City and State", stage:"Approved Jun 2025", out:"NF", s:["wb_essa"]},
  {w:"47 works: drain obstructions cleared, vents rebuilt; Rs 75 cr for lakes (Hebbal, Nagawara and others)", ty:"Concrete and lakes", st:"Urban flood programme (NDMF)", amt:"247.25", where:"City; 5 or 8 lakes (sources differ)", stage:"Sanctioned; tendered 2025", out:"Work list NF", s:["dh_ndmf","fc16v1"]},
  {w:"Hebbal and Nagawara: 21 acres of lake land reclaimed; wetlands, desilting, inlets", ty:"Nature-based", st:"World Bank or NDMF (sources differ)", amt:"NF", where:"Hebbal, Nagawara", stage:"Under way 2026", out:"NF", s:["oi_hebbal","dh_ndmf"]},
  {w:"Kendriya Vihar: new drain from Yelahanka lake to Jakkur lake; railway vent", ty:"Concrete", st:"NF", amt:"NF", where:"Yelahanka", stage:"Under way 2025", out:"2025: lake breached but homes not flooded (news)", s:["nk_kv25"]},
  {w:"Sai Layout: widen the railway vent", ty:"Concrete", st:"State", amt:"40", where:"Horamavu", stage:"Unfinished about 3 years after approval", out:"Flooded for days, May 2025", s:["dh_saivent"]},
  {w:"HBR Layout culvert; Manyata 1.6 km channel; Puttenahalli canal", ty:"Concrete", st:"NF (Puttenahalli: NDMF)", amt:"NF", where:"North and East", stage:"Completed 2026", out:"Puttenahalli: no flooding after 30 Sep 2026 rain (news)", s:["oi_works"]},
  {w:"Nagawara: two new drains recommended; pumping rejected", ty:"Concrete", st:"NF", amt:"NF", where:"Nagawara", stage:"Recommended 2025", out:"Official study calls the flooding man-made", s:["dh_nagawara"]},
  {w:"Sluice gates on lakes", ty:"Concrete", st:"BBMP; State budget 2023-24", amt:"NF", where:"City lakes", stage:"13 lakes have gates (2025); 100 planned in 2022", out:"NF", s:["dh_sluice13","dh_sluice"]},
  {w:"East corporation drain works", ty:"Concrete", st:"Corporation budget 2026-27 (World Bank)", amt:"629", where:"East", stage:"Budgeted", out:"NF", s:["tnm_gbabud"]},
  {w:"Blue-green corridors (Central) and sponge parks (South)", ty:"Nature-based", st:"Corporation budgets 2026-27", amt:"10 + 2", where:"Central, South", stage:"Budgeted", out:"NF", s:["tnm_gbabud"]},
  {w:"K100 citizens' waterway, 11 km drain", ty:"Nature-based and concrete", st:"15th Finance Commission", amt:"About 175", where:"Majestic to Bellandur", stage:"Partly completed", out:"Reported as not flooding in 2022 (claim)", s:["cm_k100"]},
  {w:"Cool roof paint at health centres", ty:"Nature-based", st:"NF", amt:"NF", where:"Selected urban health centres", stage:"Pilot completed 2026", out:"Measured results NF", s:["nk_cool"]},
  {w:"Roads on drain buffers (318 km proposed for road status)", ty:"Roads, not flood works", st:"GBA", amt:"NF (Rs 3,000 cr for 300 km reported 2025)", where:"City", stage:"Proposed 2026", out:"No flood impact assessment found", s:["nk_rkroad","dh_swdbuf"]}
],
worksSplit: [
  {k:"World Bank loan, by result (USD m)", g:68+48, n:30, i:185+95, unit:"USD m", note:"Concrete flood and sanitation works 116; nature-based 30; institutions, warning and finance reform 280", s:["wb_essa"]},
  {k:"Urban flood programme (Rs cr)", g:172.25, n:75, i:0, unit:"Rs cr", note:"Lakes Rs 75 cr counted as nature-based, though they include sluice gates", s:["dh_ndmf"]},
  {k:"State 2022 drain programme (Rs cr)", g:1500, n:0, i:0, unit:"Rs cr", note:"All concrete drains and walls", s:["dh_bud22"]},
  {k:"Corporation budgets 2026-27 (Rs cr)", g:639, n:12, i:0, unit:"Rs cr", note:"East 629 and North 10 for drains; Central 10 and South 2 nature-based", s:["tnm_gbabud"]}
],
worksAudit: [
  {k:"CAG 2021: 332 km built or remodelled to 2017-18; plans absent or deficient; works incomplete or abandoned", s:["cag21"]},
  {k:"BBMP local audit: objections on 91 drain works worth Rs 287 cr of Rs 490 cr (2019 to 2021)", s:["dh_swdaud"]},
  {k:"Lokayukta FIR on Rs 250 cr of civil works incl. drainage, RR Nagar (an FIR is not a finding of guilt)", s:["nk_loka250"]},
  {k:"About 16 drain tenders in the World Bank-funded programme were cancelled in Aug 2025 after complaints of irregularities (news). In Sep 2025, GBA took charge of the programme (news). The record does not link the two", s:["dh_tender","nk_gbawb"]}
],

// ---------- People and capacity ----------
exposure: [
  {k:"Population, BBMP area (Census 2011)", v:"84,95,492 people; 21,14,776 households", s:["census_pca"]},
  {k:"Slum population, BBMP (Census 2011, minimum)", v:"7,12,801 people in 1,65,341 households (about 8.4%, computed)", s:["census_slum"]},
  {k:"Slums counted by the slum board (news)", v:"597, of which 435 recognised", s:["dh_slums"]},
  {k:"People aged 60 and over, Bangalore district (2011)", v:"7,22,578 (7.5%)", s:["census_c13"]},
  {k:"People with a disability, Bangalore district (2011)", v:"2,74,230 (2.9%)", s:["census_c20"]},
  {k:"Official 2026 population for the city or GBA", v:"NF; only a Karnataka urban projection exists (3.18 crore)", s:["nhm_proj"]},
  {k:"Houses flooded, 22 Oct 2024 (CM office)", v:"1,079; about 2,500 people evacuated from Kendriya Vihar", s:["siasat_oct24"]},
  {k:"Underpass deaths", v:"KR Circle underpass, 21 May 2023: 1 dead", s:["bs_krc"]},
  {k:"Valleys and water yield", v:"Vrishabhavathi 49.5%, Koramangala-Challaghatta 35.2%, Hebbal 15.3% (CAG 2021, citing IISc)", s:["cag21"]},
  {k:"Hospitals, schools, substations, pumps in flood zones", v:"NF: no official list found", s:[]},
  {k:"Damage and needs assessment for any Bengaluru event", v:"NF", s:[]}
],
capacity: [
  {k:"State Emergency Operations Centre (Sep 2023)", v:"4 desktops, 1 laptop, 2 landlines, no call logs; not activated in 2019 and 2022 floods", s:["cag25_2"]},
  {k:"Incident Response System", v:"Not activated (CAG)", s:["cag25_2"]},
  {k:"Crisis Management Plan", v:"Not prepared; required by a 2017 order", s:["cag25_2"]},
  {k:"Mock drills for natural hazards", v:"None in the districts CAG checked", s:["cag25_2"]},
  {k:"Fire stations", v:"20 in Bengaluru (2022-23); advisory norm about 79; one 90 m aerial ladder since Oct 2022", s:["udaya_fire","dh_fire79","udaya_alp"]},
  {k:"108 ambulances in the city", v:"About 65 to 70 (CM, 2026)", s:["print_108"]},
  {k:"Namma 112 emergency calls", v:"5,22,742 in 2025", s:["dh_112"]},
  {k:"Megha Sandesha flood app", v:"About 10,000 downloads in 5 years", s:["cm_megha"]},
  {k:"Public alerts (SACHET)", v:"Karnataka feed carries Bengaluru Urban alerts in Kannada and English", s:["sachet_ka"]},
  {k:"Aapda Mitra volunteers", v:"3,400 trained in 11 districts (2022); kits not given", s:["cag25_2"]},
  {k:"GBA helpline and control rooms", v:"1533 is the GBA toll-free helpline (GBA website, Dec 2026). Corporation control room numbers: NF", s:["gba_web"]}
],
water: [
  {k:"Groundwater extraction, Bengaluru Urban (CGWB 2025)", v:"177% of recharge; 6 of 6 units over-exploited", s:["cgwb25"]},
  {k:"Cauvery Stage V", v:"775 MLD; opened 16 Oct 2024", s:["cm_cauvery"]},
  {k:"Dengue, Bengaluru, 1 Jan to 20 Nov 2024 (Lok Sabha reply)", v:"15,565 cases; rest of Karnataka 16,156", s:["ls_dengue24"]},
  {k:"Dengue, Karnataka (NCVBDC)", v:"Cases and deaths: 9,889 and 9 (2022); 19,300 and 11 (2023); 32,886 and 27 (2024); 7,325 and 0 (2025)", s:["ncvbdc"]},
  {k:"Dengue in BBMP limits (news)", v:"2,335 (2022); 11,136 (2023); 15,282 (2024). Some reports give 15,282 as a Karnataka total. Not reconciled", s:["dh_dengue"]},
  {k:"Cholera, 2024 (news)", v:"17 confirmed cases in BBMP limits to 23 Apr 2024, of 33 in Karnataka", s:["dte_chol24"]},
  {k:"Sewage in a storm water drain, Kodichikkanahalli (KSPCB to the NGT)", v:"Faecal coliform 11,00,000 MPN per 100 ml (sample of 22 Oct 2024). KSPCB: \"the BWSSB has not complied with the directions\" (inspection 25 Jul 2025). The case was pending at the date of the affidavit, 29 Aug 2025. Present status: NF", s:["ngt_kspcb"]},
  {k:"BWSSB drinking water test results", v:"NF: no published totals of samples tested and failed", s:[]},
  {k:"Health advisory after a flood", v:"NF: no official text found for 2022, 2024, 2025 or 2026", s:[]},
  {k:"Leptospirosis, Bengaluru Urban", v:"198 cases by mid-Nov 2025", s:["nk_lepto"]}
],

// ---------- Disaster cycle: four stages ----------
stages: [
  {n:"01", k:"Avert and warn", d:"Forecasts, alerts, plans and works that reduce harm before it lands.", tools:"Rain gauges, drain sensors, public alerts, desilting, drain and lake works, fire stations, plans", stat:"51 of 100", statk:"drain sensors working (Dec 2023)", s:["cag25_5"]},
  {n:"02", k:"Record and assess", d:"Counting what was lost: lives, health, homes, money.", tools:"News tallies, CAG audits, NCRB, disease surveillance, state lightning data", stat:"0", statk:"official counts of deaths for each event. The printed NCRB city table gives yearly totals in two groups only", s:["ncrb19"]},
  {n:"03", k:"Pay and relieve", d:"Fixed payments after an event, for a fixed list of losses.", tools:"SDRF ex gratia (Rs 5 lakh a death), house damage relief, household payouts", stat:"1", statk:"event with a published city payment record (2022 floods). Amounts were announced after later events", s:["dh_comp22","dh_kengeri"]},
  {n:"04", k:"Recover and relocate", d:"Rebuilding, and moving people who cannot stay where they were.", tools:"House rebuilding after relief; alternative housing for people moved off drains", stat:"22,496 of 1,10,407", statk:"approved and paid house-damage cases not started at audit (Karnataka, 2019 to 2023; no Bengaluru figure found)", s:["cag25_es"]}
],

// ---------- Gap to target (numeric duties only) ----------
progress: [
  {k:"Elected councils", v:0, t:5, lbl:"0 of 5", st:"critical", s:["tnm_sc5","gba_act"]},
  {k:"Corporation DM plans gazetted", v:0, t:5, lbl:"0 found of 5", st:"nf", s:["gba_act"]},
  {k:"HAZARD_PLAN"},
  {k:"HAZARD_WARN"},
  {k:"HAZARD_DEATH"},
  {k:"Duties at target", v:5, t:42, lbl:"5 of 42", st:"neutral", s:[]},
  {k:"Fire stations vs norm", v:20, t:79, lbl:"20 of about 79", st:"warning", s:["udaya_fire","dh_fire79"]},
  {k:"Response force posts filled", v:33, t:100, lbl:"33% at most filled (CAG)", st:"critical", s:["cag25_2"]},
  {k:"Volunteers given kits", v:0, t:3400, lbl:"0 of 3,400", st:"critical", s:["cag25_2"]},
  {k:"Drain sensors working", v:51, t:100, lbl:"51 of 100 (Dec 2023)", st:"warning", s:["cag25_5"]}
],
floodProgress: [
  {k:"Flood spots mitigated", v:166, t:209, lbl:"166 of 209 (May 2025)", st:"warning", s:["tnm_may25"]},
  {k:"Rain gauges vs NDMA density", v:100, t:178, lbl:"100 of about 178", st:"warning", s:["ksndmc_uf","ndma_uf"]},
  {k:"Drain encroachments cleared", v:2330, t:4300, lbl:"2,330 of 4,300 (May 2025)", st:"warning", s:["tnm_may25"]},
  {k:"Lake land reclaimed", v:17.38, t:472, lbl:"17 of 472 acres (2025)", st:"critical", s:["nie_lakes"]},
  {k:"Lakes with sluice gates", v:13, t:100, lbl:"13 of 100 planned (2025)", st:"critical", s:["dh_sluice13","dh_sluice"]}
],

// ---------- Stat tiles per section ----------
tiles: {
  flood: [
    {v:"111.5 mm", k:"heaviest April day on record, 29 Apr 2026", s:["tnm_apr26"]},
    {v:"209", k:"official flood-prone spots (May 2025)", s:["tnm_may25"]},
    {v:"842 km", k:"primary and secondary drains (CAG 2021)", s:["cag21"]},
    {v:"79%", k:"water bodies lost, 1973 to 2016 (IISc)", s:["iisc_lc"]}
  ],
  heat: [
    {v:"41.8 C", k:"highest reading, Bengaluru Urban, Apr 2024", s:["hap2526"]},
    {v:"38.2 C", k:"mean land surface temperature, 2019 (32.5 C in 1989)", s:["lst_fr"]},
    {v:"0", k:"city heat action plans found", s:["cm_hap"]},
    {v:"10", k:"suspected heatstroke cases, Mar to Apr 2026 (news)", s:["an_hs26"]}
  ],
  storms: [
    {v:"949", k:"trees down in 30 days, Apr to May 2026", s:["nk_949"]},
    {v:"8", k:"deaths from tree and branch falls in 3 years", s:["nk_asm"]},
    {v:"118", k:"electrical accident deaths, BESCOM area, Apr to Oct 2024", s:["dh_bescom"]},
    {v:"4", k:"lightning deaths in Bengaluru Urban, 2011 to 2024", s:["tlap"]}
  ],
  water: [
    {v:"177%", k:"groundwater extraction against recharge (safe: 70% or less)", s:["cgwb25"]},
    {v:"6 of 6", k:"groundwater units over-exploited", s:["cgwb25"]},
    {v:"775 MLD", k:"Cauvery Stage V, opened Oct 2024", s:["cm_cauvery"]},
    {v:"198", k:"leptospirosis cases, Bengaluru Urban, to Nov 2025", s:["nk_lepto"]}
  ],
  other: [
    {v:"11", k:"deaths in the Chinnaswamy crowd crush, Jun 2025", s:["tnm_stamp"]},
    {v:"9", k:"deaths in the Babusapalya building collapse, Oct 2024", s:["dh_babu"]},
    {v:"5", k:"deaths in the Nagarthpete fire, Aug 2025", s:["fire25"]},
    {v:"Zone II", k:"seismic zone (low)", s:["bmtpc"]}
  ],
  people: [
    {v:"84.95 lakh", k:"people in the BBMP area (2011 census)", s:["census_pca"]},
    {v:"7.13 lakh", k:"slum residents, at least (8.4%)", s:["census_slum"]},
    {v:"7.5%", k:"aged 60 and over (district, 2011)", s:["census_c13"]},
    {v:"2.9%", k:"people with a disability (district, 2011)", s:["census_c20"]},
    {v:"1,079", k:"houses flooded on 22 Oct 2024", s:["siasat_oct24"]}
  ],
  system: [
    {v:"4", k:"desktops in the State Emergency Operations Centre (Sep 2023)", s:["cag25_2"]},
    {v:"Not active", k:"Incident Response System (CAG)", s:["cag25_2"]},
    {v:"65 to 70", k:"108 ambulances in the city (2026)", s:["print_108"]},
    {v:"5.2 lakh", k:"Namma 112 calls in 2025", s:["dh_112"]},
    {v:"10,000", k:"Megha Sandesha app downloads in 5 years", s:["cm_megha"]}
  ],
  money: [
    {v:"Rs 1,025 cr", k:"Karnataka disaster response fund, 2025-26", s:["pib_sdrf"]},
    {v:"Rs 238.72 cr", k:"urban flood programme sanctioned for Bengaluru", s:["dh_ndmf"]},
    {v:"USD 426 m", k:"World Bank loan approved, Jun 2025", s:["wb_pr"]},
    {v:"Under 1%", k:"of disaster releases went to preparedness, 2017 to 2023", s:["cag25_3"]}
  ],
  law: [
    {v:"30 to 0 m", k:"lake buffer after the 2025 amendment (by lake size)", s:["ktcda_bill"]},
    {v:"Half", k:"drain buffers after the 2025 notice", s:["dh_swdbuf"]},
    {v:"0", k:"State DM Rules notified", s:["udaya_rules"]},
    {v:"DAYS:2020-09-10", k:"days without an elected council (since 10 Sep 2020, computed)", s:["tnm_sc1"]}
  ]
},
dengue: [{y:"2021", v:7393, d:7},{y:"2022", v:9889, d:9},{y:"2023", v:19300, d:11},{y:"2024", v:32886, d:27},{y:"2025", v:7325, d:0}],
dengueNote:"Karnataka totals from the national programme (NCVBDC). Bengaluru had 15,565 cases from 1 Jan to 20 Nov 2024; the rest of Karnataka had 16,156 (Lok Sabha reply). 2026 to 30 Apr, provisional: 978 cases, 0 deaths. No official full-year city series was found.",

// ---------- Disasters and health ----------
health: [
  {h:"Flood, rain and storms", p:"Deaths and injuries", v:"27 deaths in 7 rain, storm or collapse events, 2022 to 2026; 7 injured at the Bowring wall (news)", s:["tnm_apr26","fed_may25","dh_babu","dh_kengeri","quint_akh","kk_may26","siasat_may26"]},
  {h:"Flood, rain and storms", p:"Electrocution", v:"5 deaths in rain events in this record, plus 1 from a single source; 118 electrical accident deaths in the BESCOM area, Apr to Oct 2024 (all causes)", s:["quint_akh","fed_may25","tnm_apr26","kk_may26","dh_bescom"]},
  {h:"Vector and water-borne disease", p:"Mosquito and water-borne disease", v:"Dengue in Bengaluru: 15,565 cases, 1 Jan to 20 Nov 2024 (Lok Sabha reply). IDSP reports we read list 16 outbreaks in Bengaluru Urban district, 2022 to 2026; 13 were diarrhoea, gastroenteritis or cholera. Leptospirosis: 198 cases to Nov 2025. No public series links these cases to floods", s:["ls_dengue24","idsp_wk","nk_lepto"]},
  {h:"Heat", p:"Heat illness", v:"10 suspected heatstroke cases, Mar to Apr 2026 (news). States report heatstroke daily on IHIP; city counts are not published", s:["an_hs26","ncdc_heat26"]},
  {h:"Water scarcity", p:"Unsafe water, sanitation", v:"Groundwater use at 177% of recharge; 6,900 of 14,000 public borewells dry in 2024 (CM)", s:["cgwb25","water24"]},
  {h:"Air", p:"Respiratory health", v:"Hourly AQI from 7 city stations in the live strip (CPCB)", s:["cpcb_aqi"]},
  {h:"Crowd crush", p:"Trauma", v:"11 dead and 56 to 70 injured, Jun 2025", s:["tnm_stamp"]},
  {h:"All hazards", p:"Emergency care", v:"About 65 to 70 108-ambulances in the city (2026); heatstroke beds required in public hospitals, Mar to Jul (circular, news)", s:["print_108","print_hs"]},
  {h:"All hazards", p:"Hospitals as assets at risk", v:"A Bowring and Lady Curzon Hospital wall killed 7 (Apr 2026). NDMA bars new hospitals in flood-prone areas; no list of Bengaluru hospitals in flood zones found. CAG: 1 of 29 health institutions checked had an evacuation plan", s:["tnm_apr26","ndma_hosp","cag24_health"]}
],
healthTiles: [
  {v:"15,565", k:"dengue cases in Bengaluru, 1 Jan to 20 Nov 2024 (Lok Sabha reply; no public series links them to floods)", s:["ls_dengue24"]},
  {v:"5 + 1", k:"electrocution deaths in rain events in this record (1 from a single source)", s:["quint_akh","fed_may25","tnm_apr26","kk_may26"]},
  {v:"65 to 70", k:"108 ambulances in the city (news, 2026); other fleets not counted", s:["print_108"]},
  {v:"0", k:"public city series that link health outcomes to each hazard", s:[]}
],
healthNote:"Why there is no correlation chart: no public city series links health outcomes to each hazard by year. A link between floods and disease needs ward and week data, which is not public.",

// ---------- Hazard coverage matrix ----------
// cell: [tone, text, sources]. tone: good | warning | critical | neutral
hazCols: ["Record", "Warning", "Plan", "Money", "Owner", "Death count"],
hazards: [
  {h:"Flood", c:[
    ["warning","Spot list 209 (May 2025); no 2026 GBA list",["tnm_may25"]],
    ["warning","100 rain gauges, app; model absent and 49 of 100 sensors not working (CAG, Dec 2023)",["ksndmc_uf","cag25_5"]],
    ["warning","State flood plan 2021; no city SOP or corporation plan",["cag25_5","gba_act"]],
    ["warning","Rs 238.72 cr sanctioned (NDMF); spending NF; World Bank loan not committed",["dh_ndmf","wb_api"]],
    ["good","Corporations own drains (GBA Act s.15)",["gba_act"]],
    ["warning","No official toll for each event. NCRB city table: 0 deaths from forces of nature in 2018 and 2019. NCRB counts drowning, electrocution and collapse as other causes, so rain deaths of these kinds are not in this 0",["ncrb19"]]]},
  {h:"Heat", c:[
    ["warning","Peaks reported; no heatwave-day count",["ksndmc_24","hap2526"]],
    ["warning","Station thresholds in HAP 2026; city alert count NF",["hap26"]],
    ["warning","State plan only; GBA section is 4 lines; no city plan",["hap26"]],
    ["warning","SDRF eligible since Feb 2026; GBA spend NF",["hap26","dte_hl"]],
    ["warning","GBA Chief Commissioner named DM lead; no heat nodal officer",["hap26"]],
    ["warning","City heat deaths not published. Karnataka reported 0 heatstroke deaths to NCDC for 2024, and 0 for Mar to Jul 2026 (news). Other counts differ",["npcchh24","tnm_hs26"]]]},
  {h:"Storms (lightning, wind, hail, tree fall)", c:[
    ["warning","Tree falls by year (Assembly); lightning strikes by district",["nk_asm","tlap"]],
    ["warning","Lightning app and SMS; CAG: not location specific",["tlap","cag25_7"]],
    ["warning","State lightning plan 2025-26; no city plan",["tlap"]],
    ["warning","Lightning SDRF eligible 2026-31",["dte_hl"]],
    ["warning","Tree officer, BESCOM, corporations; no single owner",["hc_tree","dh_bescom"]],
    ["warning","Lightning deaths by district; storm electrocutions NF",["tlap"]]]},
  {h:"Fire", c:[
    ["warning","Partial: 13 deaths Jan to May 2024",["dh_fire24"]],
    ["neutral","Not applicable",[]],
    ["nf","Yearly fire hazard plan required (s.270); none found",["gba_act"]],
    ["warning","Rs 7.69 cr rescue funds unspent (CAG)",["cag25_es"]],
    ["good","Fire and Emergency Services; NOC for 21 m and above",["prs_fire23"]],
    ["warning","Printed NCRB city table puts fire under other causes (4,016 deaths of all kinds in 2019); no count for each event",["ncrb19"]]]},
  {h:"Building and wall collapse", c:[
    ["warning","Events only (Babusapalya 9, Bowring wall 7)",["dh_babu","tnm_apr26"]],
    ["neutral","Not applicable",[]],
    ["nf","No building safety audit report found",[]],
    ["nf","Not found",[]],
    ["good","Corporations sanction buildings (bye-laws)",["gba_act"]],
    ["warning","Printed NCRB city table puts collapses under other causes; no count for each event",["ncrb19"]]]},
  {h:"Crowd crush", c:[
    ["good","Stampede: 11 dead, commission report",["tnm_stamp"]],
    ["neutral","Not applicable",[]],
    ["warning","High Court SOP in force; Crowd Bill pending",["bb_stamp","prs_crowd"]],
    ["nf","Not found",[]],
    ["good","Police; organisers liable under SOP",["bb_stamp"]],
    ["good","Known (11)",["tnm_stamp"]]]},
  {h:"Water scarcity", c:[
    ["warning","2024 crisis figures conflict; groundwater extraction 177% (CGWB 2025)",["water24","cgwb25"]],
    ["nf","No drought warning for the city found",[]],
    ["nf","No city water-scarcity contingency plan found; tanker price cap order Mar 2024",[]],
    ["warning","Cauvery Stage V, 775 MLD, opened Oct 2024",["cm_cauvery"]],
    ["good","BWSSB (GBA member)",["gba_act"]],
    ["neutral","Not applicable",[]]]},
  {h:"Vector and water-borne disease", c:[
    ["warning","Dengue in Bengaluru: 15,565 cases to 20 Nov 2024. IDSP reports we read list 16 outbreaks of all kinds in Bengaluru Urban district, 2022 to 2026",["ls_dengue24","idsp_wk"]],
    ["warning","IDSP weekly outbreak reports are public; city alerts not found",["idsp_wk"]],
    ["nf","No flood SOP with a health annex found",[]],
    ["nf","Not found",[]],
    ["warning","State Health Dept; corporation health wings",[]],
    ["warning","Dengue deaths, Karnataka: 27 (2024), 0 (2025); city deaths not found",["ncvbdc"]]]},
  {h:"Industrial and chemical", c:[
    ["nf","Major accident hazard units in Bengaluru Urban: count not found",[]],
    ["neutral","Not applicable",[]],
    ["nf","District off-site emergency plan and crisis group: not found",[]],
    ["nf","Not found",[]],
    ["warning","Factories and boilers department; district crisis group (by rule)",[]],
    ["nf","Not found",[]]]},
  {h:"Earthquake", c:[
    ["good","Seismic Zone II; M3.0 Oct 2026, no damage",["bmtpc","quake26"]],
    ["neutral","Not yet researched",[]],
    ["neutral","Not yet researched",[]],
    ["neutral","Not yet researched",[]],
    ["neutral","Not yet researched",[]],
    ["good","No deaths recorded",["quake26"]]]}
],

// ---------- Heat ----------
heatMax: [
  {y:"2017", v:39.6},{y:"2018", v:38.1},{y:"2019", v:39.9},{y:"2020", v:38.9},
  {y:"2021", v:38.9},{y:"2022", v:39.7},{y:"2023", v:38.9},{y:"2024", v:41.8}
],
heatMaxNote:"Red marks 40 C and above, the IMD heatwave floor for plains stations (Heat Action Plan 2026). Highest reading at any KSNDMC station in Bengaluru Urban district each year (dense telemetric network, so higher than the IMD City observatory). 2024 peak: 41.8 C at Hesaraghatta, 29 Apr. IMD April normal maximum (1991 to 2020): 34.1 C. City observatory record: 39.2 C, 25 Apr 2016.",
lst: [{y:"1989", v:32.52},{y:"2004", v:36.47},{y:"2019", v:38.22}],
lstNote:"Mean land surface temperature from Landsat (daytime). Built-up surface grew from 3.9% to 24.9% of the study area. The central city is cooler in daytime than the periphery; hotspots include Makali, Bommasandra, HAL industrial area and the Outer Ring Road periphery. We found no heat data for each ward.",
heatFacts: [
  {k:"Trend, Bengaluru Urban 1980 to 2022", v:"Cooler days, warmer nights (max falling, min rising)", s:["mausam_tr"]},
  {k:"Heat/sun stroke deaths, Karnataka (NCRB) 2018 to 2022", v:"0, 4, 1, 0, 2", s:["ncrb_heat"]},
  {k:"Suspected heatstroke cases, Bengaluru, 1 Mar to 16 Apr 2026", v:"10, none fatal (news)", s:["an_hs26"]},
  {k:"Heatwave in SDRF/NDRF notified list", v:"From MHA letter 12 Feb 2026 (2026 to 2031)", s:["hap26","dte_hl"]},
  {k:"Heatstroke beds required (state circular, 1 Mar to 31 Jul)", v:"CHC 2, taluk hospital 5, district hospital 10 (news)", s:["print_hs"]},
  {k:"Cooling centre standard (NDMA 2025)", v:"Within 0.5 km of hotspots; 20 L water per person per day", s:["ndma_cool"]},
  {k:"Bengaluru city heat action plan", v:"None found, drafted or announced", s:["cm_hap"]},
  {k:"Heat illness surveillance", v:"States report heatstroke cases and deaths daily on the national IHIP portal from 1 Mar 2026. City counts are not published", s:["ncdc_heat26"]},
  {k:"City heat-health plans (NCDC, 2026)", v:"NCDC asks states to \"Support implementation of District-specific and City-level heat-health action plans\"", s:["ncdc_heat26"]},
  {k:"State health and climate plan (2022-27)", v:"Has a heat chapter. Its 7 heat-vulnerable districts do not include Bengaluru. It names no BBMP heat actions", s:["sapcchh"]},
  {k:"Heat death check (state health and climate plan)", v:"A district committee must confirm each suspected heat death within 3 days. Reporting runs 1 Mar to 31 Jul", s:["sapcchh"]},
  {k:"Heatstroke, Karnataka, 2024 (NCDC)", v:"1 confirmed case; \"no Heatstroke deaths reported in the State\"", s:["npcchh24"]},
  {k:"Heatstroke, Karnataka, 1 Mar to 26 Jul 2026", v:"59 cases, 0 deaths (Lok Sabha reply, news)", s:["tnm_hs26"]},
  {k:"GBA heat order (cooling places, outdoor work hours)", v:"NF", s:[]}
],
hapCompare: [
  ["Issued by","KSDMA","KSDMA","Issuing body not printed on the plan. The PDF file properties say draft"],
  ["Bengaluru chapter","No; calls for a megacity plan","No; same words","Yes: 4 lines; GBA-area DM Authority led by the Chief Commissioner"],
  ["Named heat nodal officer for Bengaluru","No","No","No (Chief Commissioner named as DM lead)"],
  ["Thresholds","IMD colour codes","IMD colour codes","IMD zone criteria plus KSNDMC station percentiles"],
  ["City actions","Generic list for municipal corporations","Same","Generic ULB row; labour SOP; cooling spaces"],
  ["Review report","None found","None found","Promised post-season review; none found"]
],

// ---------- Storms ----------
lightningKA: [{y:"2018",v:107},{y:"2019",v:105},{y:"2020",v:75},{y:"2021",v:95},{y:"2022",v:113},{y:"2023",v:66},{y:"2024",v:80}],
strikesBU: [{y:"2020",v:2931},{y:"2021",v:2822},{y:"2022",v:3161},{y:"2023",v:1433},{y:"2024",v:753}],
treeFalls: [{y:"2024-25",v:351},{y:"2025-26",v:1121},{y:"2026-27 (to Dec)",v:1430}],
stormFacts: [
  {k:"Lightning deaths, Bengaluru Urban, 2011 to 2024", v:"4 (rank 29 of 31 districts)", s:["tlap"]},
  {k:"Trees down, 29 Apr to 29 May 2026 (GBA)", v:"949 trees, 2,066 branches; West corporation 330", s:["nk_949"]},
  {k:"Deaths from tree and branch falls, 3 years (Assembly)", v:"8 dead, 21 injured", s:["nk_asm"]},
  {k:"Electrical accident deaths, BESCOM area, Apr to Oct 2024", v:"118 (8 districts; not storm-only)", s:["dh_bescom"]},
  {k:"CAG on lightning loss data", v:"Unreliable; no action on 2022 plan as of Aug 2024", s:["cag25_7"]},
  {k:"NDMA duty for local bodies", v:"Lightning conductors mandatory on ground plus two and above", s:["ndma_tlsd"]},
  {k:"Lightning in SDRF/NDRF notified list", v:"Added for 2026 to 2031", s:["dte_hl"]}
],

// ---------- Climate governance ----------
climate: [
  {k:"Bengaluru Climate Action and Resilience Plan", v:"Launched 27 Nov 2023 by BBMP with WRI India and C40; net zero by 2050; 266 actions, 7 sectors incl. Disaster Management", s:["wri_rel","wri_bcap"]},
  {k:"Adoption", v:"No council resolution or government order found; targets reported to lack legal backing", s:["dh_bcap"]},
  {k:"Climate Action Cell", v:"Set up early 2024 under BBMP; now in GBA Forest, Environment and Climate Change department. Order, staff and steering committee: NF", s:["wri_bcap","cm_cac","dh_gba28"]},
  {k:"Money", v:"Rs 28 crore in BBMP 2025-26 budget for the plan; GBA split it into 22 components", s:["cm_wcap","dh_gba28"]},
  {k:"Ward climate plans", v:"5 pilot wards, one in each corporation: Shantinagar, Jakkur, Begur, Vijinapura and Nalwadi Krishnaraja Wadiyar. The plans include disaster preparedness. They wait for corporation budgets.", s:["mg_wcap","tbi_wcap"]},
  {k:"State climate plan v2", v:"EMPRI, 2021; approved by Centre 2024; recommends a climate cell in every implementing body including city corporations", s:["ksapcc","dte_ksapcc"]},
  {k:"Progress report", v:"None found. The cell chair promised a dashboard in Mar 2025.", s:["cm_cac"]}
],
bcapTargets: [
  ["Net zero","2050","Stated by WRI (primary)"],
  ["Emissions 16% / 26% / 56% below 2019","2030 / 2040 / 2050","News only; WRI said interim targets were still to be set"],
  ["Green cover and permeable surface 40% of city","2040","News only"],
  ["Tree canopy +10% / +20%","2030 / 2040","News only"],
  ["Disaster Management sector actions","NF","Action list not accessible"]
],
links: [
  {a:"Heat Action Plan 2026", b:"Climate Action Plan or Cell", r:"no reference", s:["hap26"]},
  {a:"Climate Action Plan", b:"GBA Act s.270 disaster plans", r:"no reference", s:[]},
  {a:"Climate Action Plan", b:"Urban DM Authority", r:"no reference", s:[]},
  {a:"Heat Action Plan 2026", b:"State Climate Action Plan", r:"aligned", s:["hap26"]},
  {a:"World Bank programme", b:"Bengaluru Climate Action Plan", r:"aligned", s:["wb_pid"]},
  {a:"Ward climate plans", b:"Climate Action Plan targets", r:"aligned", s:["cm_wcap"]}
],

mapLayers: {
  wards:{src:"opencity_w", lic:"GBA via OpenCity (labelled CC0 by bharatlas)"},
  corps:{src:"bharatlas", lic:"GBA via OpenCity / bharatlas"},
  ac:{src:"bharatlas", lic:"LGD via bharatlas (CC0)"},
  lakes:{src:"osm", lic:"ODbL"},
  drains:{src:"osm", lic:"ODbL; proxy, not the official drain map"},
  flood:{src:"jana", lic:"BBMP list via OpenCity and Janaagraha mirror; licence not confirmed. Shown for reference; we remove it on request. 70 of the 209 official spots; date not stated. Re-joined to wards by location"},
  vuln:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not confirmed. Shown for reference; we remove it on request"},
  fire:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not confirmed. Shown for reference; we remove it on request. 21 in source, 18 inside GBA; names missing"},
  lakepts:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not confirmed. Shown for reference; we remove it on request. 207 in source; 183 inside GBA after removing 2 points at 0,0 and 22 outside"}
}
};
