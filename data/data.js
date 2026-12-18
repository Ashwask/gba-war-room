// GBA Disaster War Room: verified fact base.
// Every figure carries a source id (see SRC). Type: P = primary record, N = news report.
// Gaps are written as NF (not found). Edit this file, then run `python3 check.py`.
window.WR = {
asOf: "18 Dec 2026",
headline: "The law gives every disaster duty a name. Almost none of the plans, sensors or elected bodies meant to carry those duties are working.",
headlineDraft: true,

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
  bcap:      ["Bengaluru Climate Action and Resilience Plan, summary", "https://bbmp.gov.in/notifications/BCAP_Summary%20Report.pdf", "P", "2023"],
  ndma_uf:   ["NDMA Guidelines: Management of Urban Flooding", "https://ndma.gov.in/sites/default/files/PDF/Guidelines/management_urban_flooding.pdf", "P", "Sep 2010"],
  pib_sdrf:  ["MHA/PIB annexure: SDRF and NDRF allocations and releases by state", "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc202684944601.pdf", "P", "4 Aug 2026"],
  fc16v1:    ["16th Finance Commission Report Vol I, Table 11.2", "https://www.indiabudget.gov.in/doc/16fcvol1.pdf", "P", "Feb 2026"],
  fc16v2:    ["16th Finance Commission Report Vol II, Annexure 11.2", "https://www.indiabudget.gov.in/doc/16fcvol2.pdf", "P", "Feb 2026"],
  prs15fc:   ["PRS summary, 15th Finance Commission 2021-26", "https://prsindia.org/files/policy/policy_committee_reports/Report%20Summary_15th%20FC_2021-26.pdf", "P", "2021"],
  wb_pr:     ["World Bank press release, Karnataka Water Security and Resilience Program", "https://www.worldbank.org/en/news/press-release/2025/06/24/new-world-bank-program-to-improve-water-security-for-over-4-million-people-in-india-s-tech-hub-bengaluru", "P", "24 Jun 2025"],
  wb_pid:    ["World Bank Program Information Document P506272", "https://documents1.worldbank.org/curated/en/099011525012540896/pdf/P5062721e44aa1081befb1821964896c6a.pdf", "P", "15 Jan 2025"],
  wb_api:    ["World Bank projects registry, P506272 (status Pipeline, commitment 0 on 18 Dec 2026)", "https://search.worldbank.org/api/v2/projects?format=json&id=P506272", "P", "18 Dec 2026"],
  dh_ndmf:   ["Deccan Herald: Armed with Rs 238 crore NDMF grant, BBMP plans 47 works", "https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Farmed-with-rs-238-crore-ndmf-grant-bbmp-plans-47-flood-mitigation-works-3457632", "N", "2025"],
  dte_ufrm:  ["Down To Earth: Centre clears Rs 5,520 crore urban flood programme for 18 cities", "https://www.downtoearth.org.in/governance/as-told-to-parliament-july-28-2026-centre-clears-rs-5520-crore-urban-flood-management-programme-for-18-cities", "N", "28 Jul 2026"],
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
  kk_may26:  ["Kerala Kaumudi: child dies of electrocution after power line snaps (single source)", "https://keralakaumudi.com/en/india/general/bengaluru-rain-horror-child-dies-of-electrocution-after-power-line-snaps-onto-road-1749897-amp", "N", "May 2026"],
  fed_may25: ["The Federal: Bengaluru floods toll rises to 3", "https://thefederal.com/category/states/south/karnataka/bengaluru-floods-toll-rises-to-3-child-elderly-man-electrocuted-more-rain-187800", "N", "20 May 2025"],
  tnm_may25: ["The News Minute: Bengaluru infra fails crucial rain test", "https://www.thenewsminute.com/karnataka/bengalurus-infra-fails-crucial-rain-test-crumbles-before-monsoon-arrives", "N", "20 May 2025"],
  may25_rec: ["Asianet Newsable: highest ever May rainfall 307.9 mm", "https://newsable.asianetnews.com/karnataka-news/bengaluru-records-highest-ever-may-rainfall-at-307-9-mm-breaks-2023-record/articleshow-5igw5zp", "N", "26 May 2025"],
  dh_babu:   ["Deccan Herald: Babusapalya building collapse toll rises to 9", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-death-toll-in-babusapalya-building-collapse-rises-to-9-3248506", "N", "25 Oct 2024"],
  tnm_oct24: ["The News Minute: building collapse as record rain lashes city", "https://www.thenewsminute.com/karnataka/bengaluru-building-collapse-one-dead-five-missing-as-record-rain-lashes-city", "N", "22 Oct 2024"],
  dh_kengeri:["Deccan Herald: Rs 5 lakh to kin of children drowned in Bengaluru lake", "https://deccanherald.com/india/karnataka/karnataka-govt-announces-rs-5-lakh-compensation-to-kin-of-children-who-drowned-in-bengaluru-lake-3245858", "N", "Oct 2024"],
  tnm_stamp: ["The News Minute: stampede commission finds fault with police, RCB, organisers", "https://www.thenewsminute.com/karnataka/bengaluru-stampede-commission-finds-fault-with-police-rcb-organisers", "N", "Jul 2025"],
  sf_cunha:  ["South First: Cabinet accepts D'Cunha panel report", "https://thesouthfirst.com/karnataka/karnataka-cabinet-accepts-dcunha-panel-report-on-chinnaswamy-stampede-rcb-ksca-police-officials-held-liable", "N", "24 Jul 2025"],
  dte_2022:  ["Down To Earth: why Bengaluru is flooding repeatedly", "https://www.downtoearth.org.in/news/multiple-troughs-la-nina-why-bengaluru-is-flooding-repeatedly-this-monsoon-84742", "N", "Sep 2022"],
  quint_akh: ["The Quint: Akhila electrocuted on waterlogged road", "https://www.thequint.com/news/india/bengaluru-woman-akhila-electrocuted-dead-after-two-wheeler-slips-on-waterlogged-road", "N", "Sep 2022"],
  orrca:     ["Udayavani: Aug 30 flood led to Rs 225 crore loss, IT companies to CM", "https://www.udayavani.com/english-news/aug-30-flood-in-bluru-led-to-a-loss-of-rs-225-crore-it-companies-to-cm-bommai", "N", "1 Sep 2022"],
  wx_2022:   ["Weather.com: Bengaluru received record 1,958 mm in 2022", "https://weather.com/en-IN/india/news/news/2023-01-10-bengaluru-received-record-rainfall-of-1958-mm-in-2022", "N", "10 Jan 2023"],
  tnm_2017:  ["The News Minute: record rainfall within 24 hours, Aug 2017", "https://www.thenewsminute.com/article/184-cm-rain-bengaluru-breaks-its-record-highest-rainfall-received-within-24-hours-66812", "N", "Aug 2017"],
  bs_jun24:  ["Business Standard: wettest June day in 133 years", "https://www.business-standard.com/india-news/bengaluru-rains-break-133-yr-old-record-city-registers-wettest-june-day-124060300279_1.html", "N", "3 Jun 2024"],
  tnm_kv:    ["The News Minute: Kendriya Vihar floods for the third time in a month", "https://www.thenewsminute.com/karnataka/bengalurus-kendriya-vihar-apartments-in-yelahanka-flood-for-the-third-time-in-a-month", "N", "Oct 2024"],
  heat24:    ["Deccan Herald: Bengaluru hit 38.5 C on Sunday", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-maximum-temperature-hit-385-degree-celsius-on-sunday-imd-2998652", "N", "29 Apr 2024"],
  water24:   ["Oneindia: 6,900 borewells dry, CM", "https://oneindia.com/bengaluru/bengaluru-battles-water-shortage-6-900-borewells-dry-karnataka-cm-siddaramaiah-announces-emergency-3777429.html", "N", "Mar 2024"],
  fire25:    ["Tribune: 5 killed in Nagarthpete fire", "https://www.tribuneindia.com/news/india/5-killed-as-fire-breaks-out-at-plastic-articles-manufacturing-unit-in-bengaluru", "N", "Aug 2025"],
  dh_fire24: ["Deccan Herald: is Bengaluru prepared for fire emergencies", "https://www.deccanherald.com/india/karnataka/bengaluru/is-bengaluru-prepared-for-fire-emergencies-3428002", "N", "2024"],
  quake26:   ["News Karnataka: M3.0 earthquake near Bengaluru, no damage", "https://newskarnataka.com/bengaluru/magnitude-3-0-earthquake-strikes-near-bengaluru-no-damage-expected/23102026/", "N", "23 Oct 2026"],
  bmtpc:     ["BMTPC Vulnerability Atlas, Karnataka earthquake map", "https://vai.bmtpc.org/map/eqmap/EQ_KARNATAKA.pdf", "P", "2019"],
  hc_2022:   ["Udayavani/PTI: 2,052 encroachments cleared, BBMP tells HC", "https://udayavani.com/english-news/2052-encroachments-cleared-bbmp-tells-hc", "N", "Oct 2022"],
  dh_hc2022: ["Deccan Herald: nearly 2k violations cleared, BBMP tells HC", "https://www.deccanherald.com/india/karnataka/bengaluru/nearly-2k-violations-cleared-since-2016-17-bbmp-tells-karnataka-hc-1145522.html", "N", "Sep 2022"],
  nie_lakes: ["New Indian Express: 472 acres of lake land encroached, 17 acres reclaimed", "https://www.newindianexpress.com/cities/bengaluru/2025/Jul/29/472-acres-of-lake-land-encroached-in-bengaluru-but-only-17-acres-reclaimed", "N", "29 Jul 2025"],
  tnm_koliwad:["The News Minute: Bengaluru has lost more than 10,000 acres of water bodies", "https://www.thenewsminute.com/karnataka/bengaluru-has-lost-more-10000-acres-water-bodies-encroachments-72052", "N", "2017"],
  iisc_lakes:["IISc ENVIS: wetlands of Greater Bangalore (207 to 93 water bodies)", "https://wgbis.ces.iisc.ac.in/energy/water/paper/ETR95/wetlands.html", "P", "2010 to 2016"],
  iisc_lc:   ["IISc ENVIS: land cover change 1973 to 2016", "https://wgbis.ces.iisc.ac.in/energy/water/paper/ETR114/section5.html", "P", "2016"],
  dh_182:    ["Deccan Herald: BBMP identifies 182 flood-critical spots", "https://www.deccanherald.com/india/karnataka/bengaluru/bbmp-identifies-182-flood-critical-spots-753332.html", "N", "2019"],
  dh_209:    ["Deccan Herald: 209 areas in city flood prone, says BBMP", "https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-209-areas-in-city-flood-prone-says-bbmp-870826.html", "N", "2020"],
  oi_198:    ["Oneindia: 198 places identified as flood prone", "https://www.oneindia.com/bengaluru/bengaluru-flood-areas-198-places-identified-as-flood-prone-spots-3826041.html", "N", "2023"],
  oi_sep26:  ["Oneindia: roads flooded, who will answer", "https://www.oneindia.com/bengaluru/bengaluru-rains-roads-flooded-traffic-hit-but-who-will-answer-8206067.html", "N", "15 Sep 2026"],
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
  dchron_area:["Deccan Chronicle: GBA with 5 corporations takes over", "https://www.deccanchronicle.com/southern-states/karnataka/greater-bengaluru-authority-with-5-corporations-takes-over-bengalurus-governance-1901108", "N", "Sep 2025"],
  ll_hc2022: ["LiveLaw: Karnataka HC on SWD encroachments", "https://www.livelaw.in/news-updates/karnataka-high-court-storm-water-drains-encroachments-lakes-pollution-209118", "N", "13 Sep 2022"],
  hc_2023:   ["Karnataka HC, Avenue Supermarts v BBMP, NC 2023:KHC:42431 (judgment)", "https://www.livelaw.in/pdf_upload/drains-508713.pdf", "P", "23 Nov 2023"],
  dh_loka25: ["Deccan Herald: Lokayukta slams BBMP, BWSSB over floods", "https://www.deccanherald.com/india/karnataka/bengaluru/lokayukta-slams-bbmp-bwssb-over-floods-3555305", "N", "24 May 2025"],
  dh_lokakr: ["Deccan Herald: Lokayukta names top officials in KR Circle underpass case", "https://www.deccanherald.com/india/karnataka/bengaluru/karnataka-lokayukta-names-top-officials-in-kr-circle-underpass-case-3992516", "N", "30 Apr 2026"],
  dh_lokabow:["Deccan Herald: Bowring wall collapse, Lokayukta to book Chief Secretary, GBA Chief Commissioner", "https://www.deccanherald.com/india/karnataka/bengaluru/bowring-hospital-wall-collapse-lokayukta-to-book-chief-secretary-gba-chief-commissioner-and-top-officials-in-suo-motu-case-3986274", "N", "2026"],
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
  udaya_rules:["Udayavani: HC raps state for failing to frame DM rules", "https://www.udayavani.com/english-news/ktaka-hc-raps-state-govt-for-failing-to-frame-rules-under-disaster-management-act", "N", "Oct 2019"],
  rti:       ["Right to Information Act 2005", "https://rti.gov.in/rti-act.pdf", "P", "2005"],
  clpr_cag:  ["Karnataka HC, Citizens Action Group v State, WP 38401/2014 (CLPR)", "https://clpr.org.in/wp-content/uploads/2022/11/SUBSTANTIVE-Citizens-Action-Group.pdf", "P", "2022"],
  esg_lakes: ["Karnataka HC, ESG v State, WP 817/2008 (lakes)", "https://indiaenvironmentportal.org.in/reports-and-documents/preservation-of-lakes-in-the-city-of-bangalore", "P", "11 Apr 2012"],
  ndma_heat: ["NDMA heat wave action plan guidelines", "https://ndma.gov.in/sites/default/files/PDF/Guidelines/heatwaveguidelines.pdf", "P", "2019"],
  bharatlas: ["bharatlas (Urban Morph), open India layers", "https://bharatlas.com", "P", "17 Dec 2026"],
  opencity_w:["OpenCity: GBA wards delimitation 2025", "https://data.opencity.in/dataset/gba-wards-delimitation-2025", "P", "Nov 2025"],
  jana:      ["Janaagraha ward-info-dashboard (mirror of OpenCity flood, lake, fire layers)", "https://github.com/janaonline/ward-info-dashboard", "P", "2025"],
  osm:       ["OpenStreetMap contributors (ODbL)", "https://www.openstreetmap.org/copyright", "P", "Dec 2026"],
  tlap:      ["Karnataka State Thunderstorm and Lightning Action Plan 2025-26 (KSNDMC, Revenue DM)", "https://ksndmc.org/Content/Documents/General/LIGHTNING-ACTION%20PLAN-English-2025-26.pdf", "P", "2025"],
  cag25_7:   ["CAG Report 08 of 2025, Ch VII Other disasters (lightning)", "https://cag.gov.in/uploads/download_audit_report/2025/Chapter---VII-Other-disasters-affecting-the-state-0694513dd67e743.67166520.pdf", "P", "17 Dec 2025"],
  ndma_tlsd: ["NDMA Guidelines: Thunderstorm and Lightning, Squall, Dust, Hailstorm and Strong Winds", "https://gidm.gujarat.gov.in/sites/default/files/educate_your_self_document/3Guidelines%20on%20Prevention%20%26%20Management%20of%20Thunderstorm%20%26%20Lightning-Squall-Dust-Hailstorm%20%26%20Strong%20Winds.pdf", "P", "2019"],
  nk_949:    ["News Karnataka: Bengaluru loses 949 trees and over 2,000 branches to rain and storms (GBA)", "https://newskarnataka.com/bengaluru/bengaluru-loses-949-trees-and-over-2000-branches-to-rain-and-storms/31052026/", "N", "31 May 2026"],
  nk_asm:    ["News Karnataka: 8 deaths in 9,894 tree and branch falls in three years (Assembly answer)", "https://newskarnataka.com/bengaluru/bengaluru-records-8-deaths-in-9894-tree-and-branch-falls-in-three-years/10122026/", "N", "10 Dec 2026"],
  dh_bescom: ["Deccan Herald: 118 deaths in 6 months due to electrical mishaps under BESCOM (KERC filing)", "https://www.deccanherald.com/india/karnataka/bengaluru/shocking-statistics-118-deaths-in-6-months-due-to-electrical-mishaps-under-bescom-3481013", "N", "7 Apr 2025"],
  dte_hl:    ["Down To Earth: India updates disaster list to include heatwaves and lightning", "https://www.downtoearth.org.in/climate-change/india-updates-disaster-list-to-include-heatwaves-and-lightning-after-finance-commission-push", "N", "7 Aug 2026"],
  hap2425:   ["Karnataka State Heat Wave Action Plan 2024-25 (KSDMA)", "https://ksndmc.org/Content/Documents/General/Heat%20Wave%20Action%20Plan%202024-25.pdf", "P", "Mar 2024"],
  hap2526:   ["Karnataka State Heat Wave Action Plan 2025-26 (KSDMA)", "https://ksndmc.org/Content/Documents/General/English-Heat%20Wave%20Action%20Plan%202025-26.pdf", "P", "Mar 2025"],
  imd_ext:   ["IMD Bengaluru climatological normals and extremes", "https://mausam.imd.gov.in/bengaluru/mcdata/Extremes.pdf", "P", "1991 to 2020"],
  oi_2016:   ["Oneindia: Bengaluru sizzles at 39.2 C, breaks 85-year record", "https://www.oneindia.com/bengaluru/bengaluru-sizzles-at-39-2-degrees-celsius-breaks-85-yr-old-record-2079769.html", "N", "Apr 2016"],
  nk_kia26:  ["News Karnataka: Bengaluru airport hits 38.2 C", "https://newskarnataka.com/bengaluru/bengaluru-airport-hits-scorching-38-2c-as-heat-peaks/30042026/", "N", "30 Apr 2026"],
  lst_fr:    ["Sarif et al., Frontiers in Ecology and Evolution: Bengaluru land surface temperature 1989 to 2019", "https://www.frontiersin.org/articles/10.3389/fevo.2022.901156/full", "P", "18 May 2022"],
  lst_isprs: ["Jyothi and Mesapam, ISPRS Archives: Bengaluru LST hotspots 2004 to 2024", "https://isprs-archives.copernicus.org/articles/XLVIII-M-10-2025/155/2026/isprs-archives-XLVIII-M-10-2025-155-2026.pdf", "P", "2026"],
  mausam_tr: ["Dhanya et al., MAUSAM 76(2): temperature trends Bengaluru Urban 1980 to 2022", "https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/view/6620", "P", "1 Apr 2025"],
  ncrb_heat: ["Lok Sabha reply (PIB): NCRB heat/sun stroke deaths by state 2018 to 2022", "https://pib.gov.in/PressReleasePage.aspx?PRID=2158403", "P", "2025"],
  an_hs26:   ["Asianet Newsable: ten suspected heatstroke cases in Bengaluru", "https://newsable.asianetnews.com/karnataka-news/bengaluru-heatwave-alert-ten-suspected-heatstroke-cases-reported-health-department-warns-articleshow-svh989h", "N", "18 Apr 2026"],
  print_hs:  ["ThePrint: Karnataka health dept mandates heatstroke units across hospitals", "https://theprint.in/india/karnataka-health-dept-mandates-heat-stroke-units-across-hospitals/2913606/", "N", "24 Apr 2026"],
  ndma_cool: ["NDMA Guidelines for Cooling Centres", "https://ghhin.org/wp-content/uploads/NDMA-Cooling-centre-guidelines.pdf", "P", "May 2025"],
  cm_hap:    ["Citizen Matters: Bengaluru failed to beat the heat (no city HAP)", "https://citizenmatters.in/bengaluru-failed-to-beat-the-heat-how-localised-approach-could-help-in-the-future/", "N", "undated"],
  wri_bcap:  ["WRI India: Bengaluru Climate Action and Resilience Plan (BCAP)", "https://wri-india.org/initiatives/bengaluru-climate-action-and-resilience-plan-bcap", "P", "read 18 Dec 2026"],
  wri_rel:   ["WRI India release: Bengaluru's first climate action plan launched", "http://wri-india.org/media/release-bengalurus-first-ever-climate-action-plan-launched", "P", "30 Nov 2023"],
  wri_yr1:   ["WRI India: one year of grounding Bengaluru's climate vision", "http://wri-india.org/perspectives/beyond-blueprint-one-year-grounding-bengalurus-climate-vision", "P", "27 Nov 2024"],
  cm_cac:    ["Citizen Matters: interview with Climate Action Cell chair", "https://citizenmatters.in/?p=81869", "N", "11 Mar 2025"],
  dh_bcap:   ["Deccan Herald: Bengaluru's climate plan takes off amid familiar challenges", "https://deccanherald.com/india/karnataka/bengaluru/bengalurus-climate-plan-takes-off-amid-familiar-challenges-3095000", "N", "2024"],
  mg_wcap:   ["Mongabay: ward-level plans bring climate action closer to communities", "https://india.mongabay.com/2026/03/ward-level-plans-bring-climate-action-closer-to-communities/", "N", "18 Mar 2026"],
  tbi_wcap:  ["The Better India: Bengaluru ward-level climate action plans", "https://thebetterindia.com/governance/bengaluru-ward-level-climate-action-plans-drainage-urban-greening-12822275", "N", "19 Nov 2026"],
  cm_wcap:   ["Citizen Matters: Bengaluru is building ward-level climate action plans", "https://citizenmatters.in/bengaluru-is-building-ward-level-climate-action-plans-here-is-how/", "N", "18 Dec 2025"],
  dh_gba28:  ["Deccan Herald: GBA outlines Rs 28 crore plan focused on climate action", "https://www.deccanherald.com/india/karnataka/bengaluru/gba-outlines-rs-28-crore-plan-focused-on-climate-action-in-bengaluru-3980225", "N", "2026"],
  ksapcc:    ["Karnataka State Action Plan on Climate Change, Version 2 (EMPRI)", "https://napccindia.moef.gov.in/resources/pdfs/karnataka-sapcc-2.0.pdf", "P", "2021"],
  dte_ksapcc:["Down To Earth: Centre greenlights Karnataka climate action plan after 3-year wait", "https://www.downtoearth.org.in/climate-change/centre-finally-greenlights-karnataka-climate-action-plan-after-3-year-wait-but-implementation-is-key-96244", "N", "20 May 2024"],
  dh_bcapt:  ["Deccan Herald: action plan to help Bengaluru become carbon neutral by 2050", "https://www.deccanherald.com/india/karnataka/bengaluru/govt-action-plan-to-help-bengaluru-become-carbon-neutral-by-2050-2772580", "N", "Dec 2023"]
},

// ---------- End goal and watch list ----------
goal: "Every disaster duty in law has a named owner, a working instrument and a public number.",
goalLayers: [
  {k:"Duty in law", v:"Mostly written", d:"DM Act, GBA Act s.270, NDMA guidelines and court orders assign almost every duty."},
  {k:"Working instrument", v:"Mostly missing", d:"Plans, sensors, forecast model, response staff and elected bodies are absent or broken."},
  {k:"Public number", v:"Mostly absent", d:"Deaths, relief paid, money reaching Bengaluru and works completed are not published."}
],
// target = what a law, guideline, court order or the government's own commitment says. status: critical | warning | good
watch: [
  {L:"Answerability", w:"Elected councils in the five corporations", now:"0 of 5", tgt:"5 of 5", basis:"GBA Act; Supreme Court deadline 31 Dec 2026", st:"critical", next:"Supreme Court hearings, Dec 2026 to Jan 2027", s:["tnm_sc5","gba_act"]},
  {L:"Answerability", w:"Corporation DM plans gazetted this year", now:"0 found of 5", tgt:"5 of 5, every year", basis:"GBA Act s.270(3)", st:"critical", next:"Karnataka Gazette", s:["gba_act"]},
  {L:"Answerability", w:"Urban DM Authority for GBA with an Urban Plan", now:"Set up for BBMP Jul 2025; status since Sep 2025 unclear", tgt:"Notified, plan approved by KSDMA", basis:"DM Act s.41A", st:"warning", next:"Gazette notification", s:["dh_udma","dm_amend"]},
  {L:"Warning", w:"Drain water-level sensors working", now:"51 of 100", tgt:"100 of 100", basis:"KSNDMC project scope (SDRF funded)", st:"critical", next:"Next CAG or KSNDMC report", s:["cag25_5"]},
  {L:"Warning", w:"Automatic rain gauge density", now:"1 per 7.1 sq km (100 gauges, about 712 sq km)", tgt:"1 per 4 sq km (about 178 gauges)", basis:"NDMA Urban Flooding Guidelines 2010", st:"warning", next:"KSNDMC network updates", s:["ksndmc_uf","ndma_uf"]},
  {L:"Warning", w:"Urban flood forecast model for Bengaluru", now:"Absent after Rs 1.61 crore spent", tgt:"Operational", basis:"DST-funded project; World Bank programme result", st:"critical", next:"World Bank progress reports", s:["cag25_5","wb_pr"]},
  {L:"Exposure", w:"Flood-prone spots still pending", now:"43 of 209 (May 2025)", tgt:"0", basis:"Government's own mitigation list", st:"warning", next:"Pre-monsoon review, Apr to May 2027", s:["tnm_may25"]},
  {L:"Exposure", w:"Drain encroachments not cleared", now:"About 1,970 of about 4,300 (May 2025, computed)", tgt:"0", basis:"Karnataka HC orders, WP 38401/2014", st:"critical", next:"High Court status reports", s:["tnm_may25","ll_hc2022"]},
  {L:"Exposure", w:"Encroached lake land reclaimed", now:"17.38 of 472 acres", tgt:"472 acres", basis:"KTCDA Act s.12", st:"critical", next:"Corporation lake reports", s:["nie_lakes"]},
  {L:"Exposure", w:"Pre-monsoon desilting completed", now:"Deadline set at end of May (2026)", tgt:"By 31 March every year", basis:"NDMA Urban Flooding Guidelines 2010", st:"warning", next:"31 Mar 2027", s:["nk_apr26","ndma_uf"]},
  {L:"Response", w:"State Disaster Response Force posts filled", now:"67 to 96% vacant", tgt:"All sanctioned posts filled (127 per unit)", basis:"Sanctioned strength", st:"critical", next:"Next CAG report", s:["cag25_2"]},
  {L:"Response", w:"State DM Authority meeting and staffed", now:"3 meetings in 6 years; no staff as of Sep 2024", tgt:"Regular meetings, staff and office", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"KSDMA minutes (not published)", s:["cag25_2"]},
  {L:"Money", w:"World Bank loan money flowing", now:"USD 0 committed in registry", tgt:"USD 426 m committed and disbursing", basis:"Board approval 23 Jun 2025", st:"warning", next:"World Bank registry", s:["wb_api","wb_pr"]},
  {L:"Money", w:"Bengaluru share of state disaster funds published", now:"Not published", tgt:"Published every year", basis:"RTI Act s.4(1)(b) proactive disclosure", st:"warning", next:"Revenue Dept (DM) disclosures", s:["rti","pib_sdrf"]},
  {L:"Money", w:"Relief paid per event published", now:"1 of the last 4 events (2022 only)", tgt:"Every event", basis:"RTI Act s.4(1)(b)", st:"warning", next:"After each event", s:["dh_comp22","rti"]},
  {L:"Heat", w:"Bengaluru heat action plan with a named nodal officer", now:"None; state plan has a 4-line GBA section, no officer", tgt:"City or megacity heat plan", basis:"State Heat Wave Action Plans 2024-25 and 2025-26: a megacity plan for Bengaluru should be developed", st:"critical", next:"Before heat season, 1 Mar 2027", s:["hap2425","hap2526","hap26"]},
  {L:"Heat", w:"Suspected heat deaths investigated, coded and published", now:"No Bengaluru figure published", tgt:"Every suspected death coded (ICD-10 T67, X30) and reported", basis:"Karnataka Heat Action Plan 2026 s.6.5", st:"critical", next:"Heat season Mar to Jun 2027", s:["hap26"]},
  {L:"Heat", w:"Cooling centres near heat hotspots", now:"None found", tgt:"Within 0.5 km of hotspots, 20 L water per person per day", basis:"NDMA Guidelines for Cooling Centres 2025", st:"critical", next:"Heat season Mar to Jun 2027", s:["ndma_cool"]},
  {L:"Heat", w:"Heat plan post-season review published", now:"None found for 2024, 2025 or 2026", tgt:"Post-season report to an external review committee", basis:"Karnataka Heat Action Plan 2026 s.3.5", st:"warning", next:"Jun to Jul 2027", s:["hap26"]},
  {L:"Storms", w:"Lightning conductors on buildings of ground plus two floors and above", now:"No GBA or BBMP audit found", tgt:"Mandatory on all such buildings", basis:"NDMA Thunderstorm and Lightning Guidelines 2019; State plan 2025-26", st:"critical", next:"Corporation building audits", s:["ndma_tlsd","tlap"]},
  {L:"Storms", w:"Pre-monsoon tree, hoarding and old-structure safety drive reported", now:"Tree falls rose from 351 to 1,430 a year; no drive report found", tgt:"Drive conducted and reported each season", basis:"NDMA Thunderstorm and Lightning Guidelines 2019", st:"warning", next:"Pre-monsoon Apr to May 2027", s:["ndma_tlsd","nk_asm"]},
  {L:"Storms", w:"Reliable record of lightning and storm losses", now:"CAG: state lightning death data unreliable", tgt:"IT system collating human and animal losses", basis:"Government's own reply to CAG, Aug 2024", st:"critical", next:"Next CAG report", s:["cag25_7"]},
  {L:"Climate", w:"Climate cells in the five corporations", now:"0 found of 5 (one cell in GBA)", tgt:"A climate cell in each implementing body, city corporations included", basis:"Karnataka State Action Plan on Climate Change v2, Ch 8", st:"critical", next:"Corporation orders", s:["ksapcc","tbi_wcap"]},
  {L:"Climate", w:"Climate action plan adopted and tracked", now:"Launched Nov 2023; no adoption order, no progress report found", tgt:"Progress dashboard", basis:"Climate Action Cell chair's commitment, Mar 2025", st:"warning", next:"GBA or corporation orders", s:["wri_rel","cm_cac"]},
  {L:"Outcome", w:"Official toll of rain-linked deaths", now:"No official 2026 total (news tally 12+)", tgt:"Published official count", basis:"SDRF ex gratia is paid per death, so the count exists", st:"critical", next:"Revenue Dept or GBA", s:["tnm_apr26","sdrf_norm"]}
],

// ---------- Status strip ----------
status: [
  {k:"Elected council", v:"None", d:"since 10 Sep 2020", tone:"critical", s:["tnm_sc1","tnm_sc5"]},
  {k:"Poll deadline (SC)", v:"31 Dec 2026", d:"fourth deadline; 16 Dec hearing outcome NF", tone:"warning", s:["verd_sc3","tnm_sc5"]},
  {k:"Urban DM Authority", v:"Unclear", d:"set up for BBMP Jul 2025; BBMP ceased 2 Sep 2025", tone:"warning", s:["dh_udma","pib_udma"]},
  {k:"Corporation DM plans", v:"None found", d:"s.270 requires one each year, gazetted", tone:"critical", s:["gba_act"]},
  {k:"Season", v:"Post monsoon", d:"next pre-monsoon desilting deadline 31 Mar 2027 (NDMA)", tone:"neutral", s:["ndma_uf"]}
],

// ---------- KPI tiles ----------
kpis: [
  {v:"12+", k:"rain-linked deaths in Bengaluru in 2026", n:"News tally: 10 on 29 Apr, 1 on 29 May, 1 child about 19 May. No official total published.", s:["tnm_apr26","siasat_may26","kk_may26"], t:"N"},
  {v:"43 of 209", k:"flood-prone spots still pending", n:"BBMP Administrator, May 2025. No newer official count found; Sep 2026 reports still cite 210 spots.", s:["tnm_may25","oi_sep26"], t:"N"},
  {v:"49 of 100", k:"drain water-level sensors not working", n:"Bengaluru stormwater drains, December 2023. 5 more street sensors untraceable.", s:["cag25_5"], t:"P"},
  {v:"3", k:"meetings of the State DM Authority in six years", n:"2017 to 2023. None in 2017-18, 2018-19, 2021-22, 2022-23.", s:["cag25_2"], t:"P"},
  {v:"67 to 96%", k:"vacancies in State Disaster Response Force units", n:"No trained divers; landline-only control rooms.", s:["cag25_2"], t:"P"},
  {v:"0", k:"committed on the USD 426 m World Bank loan", n:"Board approved 23 Jun 2025. Registry still says Pipeline on 18 Dec 2026.", s:["wb_pr","wb_api"], t:"P"}
],

// ---------- Corporations ----------
corps: [
  {c:"Central", full:"Bengaluru Central City Corporation", hq:"Hudson Circle", wards:63, area:78, pop:"1.5 m", comm:"Jagadeesha G", since:"Jun 2026", s:["igv_jun26"]},
  {c:"North", full:"Bengaluru North City Corporation", hq:"Yelahanka", wards:72, area:158, pop:"1.8 m", comm:"Pommala Sunil Kumar", since:"3 Sep 2025", s:["sec_psk"]},
  {c:"South", full:"Bengaluru South City Corporation", hq:"Jayanagar", wards:72, area:147, pop:"1.7 m", comm:"K N Ramesh", since:"3 Sep 2025", s:["sec_knr"]},
  {c:"East", full:"Bengaluru East City Corporation", hq:"Mahadevapura", wards:50, area:168, pop:"0.9 m", comm:"D S Ramesh", since:"3 Sep 2025", s:["sec_dsr"]},
  {c:"West", full:"Bengaluru West City Corporation", hq:"RR Nagar", wards:112, area:161, pop:"2.6 m", comm:"Shilpa Nag C T", since:"30 Oct 2026", s:["im_oct26"]}
],
corpNote: "Ward counts from the final delimitation of 19 Nov 2025 (369 wards). December 2026 Supreme Court reporting refers to 336 wards; not reconciled. Areas and populations are news figures (base year not stated); no official per-corporation population found.",

// ---------- Event timeline ----------
events: [
  {d:"2017-08-15", y:2017, h:"Flood", p:"Koramangala, Indiranagar, HSR", deaths:null, x:"IMD: 180 mm in 3 hours, beating the August day record of 1890", s:["tnm_2017"]},
  {d:"2022-08-30", y:2022, h:"Flood", p:"Outer Ring Road IT corridor", deaths:null, x:"ORR companies claimed Rs 225 crore loss for one day (industry claim)", s:["orrca"]},
  {d:"2022-09-05", y:2022, h:"Flood", p:"Marathahalli, Bellandur, Yemalur, Varthur", deaths:1, x:"IMD City 131.6 mm in 24 h; HAL 271.2 mm over the spell. 2022 became the wettest year on record (1,958.6 mm)", s:["dte_2022","quint_akh","wx_2022"]},
  {d:"2024-03-15", y:2024, h:"Water", p:"Citywide", deaths:null, x:"6,900 of about 14,000 government borewells dry (CM). BWSSB chair gave 1,214 of 10,955 fully dry", s:["water24"]},
  {d:"2024-04-28", y:2024, h:"Heat", p:"City (IMD)", deaths:null, x:"38.5 C, second hottest day in 50 years; April record is 39.2 C (2016)", s:["heat24"]},
  {d:"2024-06-02", y:2024, h:"Rain", p:"City (IMD)", deaths:null, x:"111.1 mm, wettest June day in 133 years", s:["bs_jun24"]},
  {d:"2024-10-15", y:2024, h:"Flood", p:"Yelahanka (Kendriya Vihar), Kodigehalli, Manyata", deaths:null, x:"Kendriya Vihar flooded three times in a month; about 1,000 residents evacuated by boat", s:["tnm_kv"]},
  {d:"2024-10-22", y:2024, h:"Collapse", p:"Babusapalya, Hennur", deaths:9, x:"Under-construction G+6 with unauthorised floors collapsed; IMD 186.2 mm in 24 h, an October record", s:["dh_babu","tnm_oct24"]},
  {d:"2024-10-23", y:2024, h:"Flood", p:"Kengeri lake", deaths:2, x:"Two children drowned; Rs 5 lakh each announced", s:["dh_kengeri"]},
  {d:"2025-05-19", y:2025, h:"Flood", p:"Sai Layout, BTM Layout, Mahadevapura", deaths:3, x:"IMD 105.5 mm; about 500 homes flooded; May 2025 the wettest May on record (307.9 mm)", s:["fed_may25","may25_rec"]},
  {d:"2025-06-04", y:2025, h:"Crowd", p:"M Chinnaswamy Stadium", deaths:11, x:"Crowd crush at victory celebration; 56 to 70 injured; D'Cunha commission found policing failure the main cause", s:["tnm_stamp","sf_cunha"]},
  {d:"2025-08-15", y:2025, h:"Fire", p:"Nagarthpete", deaths:5, x:"Plastic unit fire; owners arrested for illegal construction and safety violations", s:["fire25"]},
  {d:"2026-04-29", y:2026, h:"Storm", p:"Shivajinagar (Bowring Hospital wall), Chamarajpet, Bannerghatta Rd", deaths:10, x:"IMD 111.5 mm, highest April day ever; 7 died in one wall collapse; GBA counted 170 trees down", s:["tnm_apr26"]},
  {d:"2026-05-19", y:2026, h:"Storm", p:"Bengaluru", deaths:1, x:"Child electrocuted by snapped power line (single source)", s:["kk_may26"]},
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
  {k:"2024 actual, Bengaluru Urban district (KSNDMC)", mm:933.8, s:["ksndmc_24"], t:"P"},
  {k:"2022, City (wettest year on record)", mm:1958.6, s:["wx_2022"], t:"N"}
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
  ["29 Apr 2026 deaths","10 (police, via TNM)","9 (Free Press Journal)"],
  ["Flood-prone spots","209 with 166 mitigated (May 2025)","210, 211, 198, 182 in other years"],
  ["Lake count","183 live lakes (BBMP)","187 (Minister); others up to about 300"],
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
    {n:"NDRF", r:"Called in for rescue (May 2025)", s:["fed_may25"]},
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
    {n:"Urban DM Authority (s.41A)", r:"Constituted for BBMP Jul 2025; status after BBMP ceased: NF", s:["dh_udma","pib_udma"]}
  ]},
  {t:"Metropolitan", items:[
    {n:"Greater Bengaluru Authority", r:"Chair: CM. Plans and coordinates; binding directions to BDA, BWSSB, BESCOM, BMRCL (s.14)", s:["gba_act"]},
    {n:"GBA Chief Commissioner", r:"Emergency action without prior sanction (s.10(4)(b))", s:["gba_act"]},
    {n:"BWSSB, BESCOM, BDA, BMRCL, Traffic Police", r:"Members or invitees of GBA", s:["gba_act"]}
  ]},
  {t:"City Corporation (x5)", items:[
    {n:"Commissioner", r:"Emergency powers (s.85(b)); owns drains and raja kaluves (s.15(1))", s:["gba_act"]},
    {n:"Annual DM plan", r:"Must be prepared and gazetted every year (s.270(3)). None found", s:["gba_act"]},
    {n:"Standing Committee, public health and DM", r:"Needs an elected council. None since 2020", s:["gba_act","tnm_sc5"]}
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
  ["Search and rescue, boats","Fire and Emergency Services; SDRF; NDRF on call","CAG; news May 2025","cag25_2"],
  ["Drains and raja kaluves (own, build, maintain)","City Corporations","GBA Act s.15(1)","gba_act"],
  ["Lakes and buffers","KTCDA; corporations","KTCDA Act s.12","ktcda_bill"],
  ["Hydrological survey; drain data online; monitoring committee","GBA (was BBMP); Chief Secretary","Karnataka HC, 23 Nov 2023","hc_2023"],
  ["Tree felling in danger","Tree Officer (GBA forest cell)","Tree Act s.8; SOP","hc_tree"]
],

// ---------- Plans ----------
plans: [
  {p:"State DM Plan", st:"partial", d:"Prepared yearly but skipped 2017-18 and 2018-19; latest year named by CAG is 2021-22", s:["cag25_2"]},
  {p:"State DM Rules under DM Act", st:"missing", d:"None notified; HC criticised the gap in 2019", s:["udaya_rules"]},
  {p:"State Flood Action Plan", st:"partial", d:"Issued 2021; promised floodplain zoning law never enacted", s:["cag25_5"]},
  {p:"Karnataka Heat Action Plan 2026", st:"partial", d:"File titled draft; Greater Bengaluru section is 4 lines with no officer or city actions", s:["hap26"]},
  {p:"Karnataka Lightning Action Plan 2025-26", st:"exists", d:"Repeats NDMA duty: lightning conductors on ground plus two and above", s:["tlap"]},
  {p:"Bengaluru Climate Action and Resilience Plan", st:"partial", d:"Launched Nov 2023 with a Disaster Management sector; no adoption order; no progress report", s:["wri_rel","dh_bcap"]},
  {p:"Karnataka State Action Plan on Climate Change v2", st:"exists", d:"Approved by Centre 2024; no Bengaluru-specific action", s:["ksapcc","dte_ksapcc"]},
  {p:"Ward climate action plans (5 pilot wards)", st:"partial", d:"One ward per corporation; awaiting corporation budget approval", s:["mg_wcap","tbi_wcap"]},
  {p:"Bengaluru Urban district DM plan", st:"unknown", d:"Current year and text not found", s:[]},
  {p:"Urban DM Plan (s.41A)", st:"missing", d:"Not found", s:["dm_amend"]},
  {p:"Corporation DM plans x5 (s.270)", st:"missing", d:"None found gazetted", s:["gba_act"]},
  {p:"Bengaluru urban flood SOP", st:"missing", d:"No official document found", s:[]},
  {p:"Bengaluru city heat action plan", st:"missing", d:"Only the state plan", s:["hap26"]},
  {p:"Urban flood forecast model", st:"missing", d:"Rs 1.61 crore spent (90% salaries); model absent", s:["cag25_5"]}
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
    {k:"Committed per registry", v:0, s:["wb_api"], t:"P"},
    {k:"Disbursed", v:null, s:[], t:"NF"}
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
  {k:"SDMF mitigation money left idle, 2020 to 2023", v:421.60, s:["cag25_3"]},
  {k:"Central (JNNURM) drain money lost by BBMP", v:83.59, s:["cag21"]},
  {k:"Undue benefit to drain contractors", v:35.31, s:["cag21"]},
  {k:"Fire dept SDRF rescue funds unspent in bank", v:7.69, s:["cag25_es"]},
  {k:"Flood sensors project outlay (49 of 100 dead)", v:2.36, s:["cag25_5"]},
  {k:"Urban flood model spent, no model", v:1.61, s:["cag25_5"]}
],
prepShare:"Preparedness and capacity building got Rs 107.84 crore of Rs 18,699.88 crore in disaster releases, 2017 to 2023: under 1%.",
comp: [
  ["Death (ex gratia)","Rs 4 lakh","Rs 8 lakh (news)","Rs 5 lakh paid in Bengaluru events"],
  ["House fully damaged","Rs 1.2 lakh","Rs 1.6 lakh (news, varies)","Rs 5 lakh (2022 top-up)"],
  ["House partly damaged","Rs 6,500","NF","Rs 50,000 (2022 top-up)"],
  ["Flooded household","Rs 2,500 clothing + Rs 2,500 utensils","NF","Rs 25,000 cap (2022); Rs 10,000 (2024, 2025 announced)"]
],
paid:"Only one city payout is documented: Rs 26.74 crore to 10,699 households in 2022. Totals paid for the 2024, 2025 and 2026 events: NF.",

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
  {n:"NDMA Urban Flooding Guidelines", y:"2010", ty:"Guideline", body:"NDMA", key:"Desilting before 31 Mar; 1 rain gauge per 4 sq km; GIS drain inventory; early warning", who:"States, ULBs", st:"in force", s:["ndma_uf"]},
  {n:"NDMA Heat Wave Guidelines", y:"2019", ty:"Guideline", body:"NDMA", key:"City and state heat action plans", who:"SDMA, ULBs", st:"in force", s:["ndma_heat"]},
  {n:"HC: Avenue Supermarts v BBMP", y:"2023", ty:"Court", body:"Karnataka HC", key:"Hydrological survey; drain data online; monitoring committee", who:"GBA, Chief Secretary", st:"compliance NF", s:["hc_2023"]},
  {n:"HC: Citizens Action Group (WP 38401/2014)", y:"2014", ty:"Court", body:"Karnataka HC", key:"Remove drain encroachments; 2022: failure caused inundation", who:"GBA, Revenue", st:"pending", s:["clpr_cag","ll_hc2022"]},
  {n:"HC: ESG v State (WP 817/2008)", y:"2012", ty:"Court", body:"Karnataka HC", key:"Lake protection committees", who:"State, KTCDA", st:"disposed", s:["esg_lakes"]},
  {n:"HC: Vijayan Menon (potholes)", y:"2015", ty:"Court", body:"Karnataka HC", key:"14 Aug 2026: report FIRs on pothole deaths", who:"GBA, State", st:"pending", s:["ll_pothole"]},
  {n:"Lokayukta: KR Circle underpass", y:"2026", ty:"Lokayukta", body:"Karnataka Lokayukta", key:"GBA Chief Commissioner named respondent", who:"GBA, Central Corp, UDD", st:"pending", s:["dh_lokakr"]},
  {n:"Lokayukta: Bowring wall collapse", y:"2026", ty:"Lokayukta", body:"Karnataka Lokayukta", key:"Suo motu; Chief Secretary and GBA Chief Commissioner to be booked", who:"GBA, State", st:"pending", s:["dh_lokabow"]},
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
  {g:"KSDMA met 3 times in 6 years; no office or staff as of Sep 2024", s:["cag25_2"]},
  {g:"Floodplain zoning law promised in 2021, not enacted", s:["cag25_5"]},
  {g:"No buffer boundary marks on any drain CAG checked", s:["cag21"]},
  {g:"Two conflicting official drain maps (BDA and BBMP)", s:["cag21"]},
  {g:"Over 40% of BWSSB properties without mandatory rainwater harvesting", s:["cag21"]},
  {g:"Lake and drain buffers cut in 2025 while challenged in court", s:["hans_wp"]}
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
  {o:"DG, Fire and Emergency Services", h:"NF", since:"NF", duty:"GBA member s.9(3)(s)", s:["gba_act"]}
],
mlas: {150:["Yelahanka","S R Vishwanath","BJP"],151:["K R Pura","B A Basavaraja","BJP"],152:["Byatarayanapura","Krishna Byregowda","INC"],153:["Yeshvanthapura","S T Somashekhar","BJP (listed Un attached)"],154:["Rajarajeshwari Nagar","Munirathna","BJP"],155:["Dasarahalli","S Muniraju","BJP"],156:["Mahalakshmi Layout","Gopalaiah K","BJP"],157:["Malleshwaram","Dr Ashwath Narayan C N","BJP"],158:["Hebbal","B S Suresha (Byrathi)","INC"],159:["Pulakeshinagar (SC)","A C Srinivasa","INC"],160:["Sarvagnanagar","K J George","INC"],161:["C V Raman Nagar (SC)","S Raghu","BJP"],162:["Shivajinagar","Rizwan Arshad","INC"],163:["Shantinagar","N A Haris","INC"],164:["Gandhinagar","Dinesh Gundu Rao","INC"],165:["Rajajinagar","S Suresh Kumar","BJP"],166:["Govindrajnagar","Priya Krishna","INC"],167:["Vijaynagar","M Krishnappa","INC"],168:["Chamrajpet","B Z Zameer Ahmed Khan","INC"],169:["Chickpet","Uday B Garudachar","BJP"],170:["Basavanagudi","Ravisubramanya L A","BJP"],171:["Padmanabhanagar","R Ashoka","BJP"],172:["B T M Layout","Ramalinga Reddy","INC"],173:["Jayanagar","C K Rama Murthy","BJP"],174:["Mahadevapura (SC)","Manjula S","BJP"],175:["Bommanahalli","Satish Reddy M","BJP"],176:["Bengaluru South","M Krishnappa","BJP"],177:["Anekal (SC)","B Shivanna","INC"]},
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
  {d:"14 Dec 2026", e:"SC: hold polls by 31 Dec; file calendar by 16 Dec", s:["dc_sc4"]},
  {d:"16 Dec 2026", e:"SC rejects further delay; outcome of hearing NF", s:["tnm_sc5"]}
],
findings: [
  {b:"CAG Report 08 of 2025", d:"17 Dec 2025", f:"KSDMA met thrice in 2017 to 2023; no staff or office as of Sep 2024; local authorities had not prepared DM plans", w:"State, KSDMA", s:["cag25_2"]},
  {b:"CAG Report 08 of 2025", d:"17 Dec 2025", f:"49 of 100 drain sensors dead; flood model absent after Rs 1.61 crore; recommends fixing responsibility", w:"KSNDMC, Revenue (DM)", s:["cag25_5"]},
  {b:"CAG Report 2 of 2021", d:"15 Sep 2021", f:"Conflicting drain maps; no action on 714 encroachments; Rs 83.59 crore central aid lost; Rs 35.31 crore undue benefit; 780 MLD sewage in drains", w:"BBMP, BDA", s:["cag21"]},
  {b:"Karnataka High Court", d:"12 Sep 2022", f:"Flooding due to BBMP failure to remove drain encroachments; 2019 order not complied", w:"BBMP, State", s:["ll_hc2022"]},
  {b:"Karnataka High Court", d:"23 Nov 2023", f:"Drain blockage a perennial problem; ordered survey, online drain data, monitoring committee. Compliance NF", w:"BBMP, Chief Secretary", s:["hc_2023"]},
  {b:"D'Cunha Commission", d:"11 Jul 2025", f:"Policing failure main cause of stampede; stadium unsafe for mass gatherings. Full report not public", w:"RCB, KSCA, DNA; five police officers", s:["tnm_stamp","sf_cunha"]},
  {b:"Karnataka Lokayukta", d:"May 2025", f:"Rebuked BBMP and BWSSB over recurring floods; action-taken report sought. Status NF", w:"BBMP, BWSSB", s:["dh_loka25"]},
  {b:"Karnataka Lokayukta", d:"Nov 2025", f:"Raids over Rs 250 crore civil works irregularities; nine officials named in FIR", w:"BBMP engineers", s:["nk_loka250"]},
  {b:"Legislature (Koliwad committee)", d:"2016 to 2017", f:"10,785 acres of lake area encroached across 1,547 lakes; 30% by government agencies", w:"Developers, BDA and other agencies", s:["tnm_koliwad"]}
],
promises: [
  {st:"Polls concluded before 30 Jun 2026 in all circumstances", by:"Supreme Court", d:"12 Jan 2026", ev:"Not met; extended twice", tone:"critical", s:["tnm_sc1","tnm_sc2","verd_sc3"]},
  {st:"Polls for all five corporations in December 2026", by:"Supreme Court", d:"17 Jul 2026", ev:"SEC sought Jan 2027; no poll schedule found as of 18 Dec", tone:"warning", s:["siasat_sec","tnm_sc5"]},
  {st:"Flooding fixed in 166 (70%) of 210 localities", by:"D K Shivakumar (then Deputy CM)", d:"20 May 2025", ev:"166 of 210 is 79%, not 70%; 210 spots still cited Sep 2026", tone:"warning", s:["dks_166","oi_sep26"]},
  {st:"Critical flood works done by end of May 2026 or suspension", by:"GBA review", d:"13 Apr 2026", ev:"Completion data NF; NDMA date is 31 Mar; known spots flooded 15 Sep 2026", tone:"warning", s:["nk_apr26","oi_sep26","ndma_uf"]},
  {st:"Most road projects done by Feb 2027", by:"Krishna Byre Gowda", d:"24 Nov 2026", ev:"Not yet due; no drain desilting date given", tone:"neutral", s:["week_kbg"]},
  {st:"Rs 5,000 crore five-year flood programme", by:"State Budget 2026-27", d:"6 Mar 2026", ev:"Release and spending NF", tone:"neutral", s:["tnm_bud26"]},
  {st:"Committee to monitor drains every monsoon", by:"Karnataka HC direction", d:"23 Nov 2023", ev:"Constitution or meetings NF", tone:"warning", s:["hc_2023"]},
  {st:"Strengthen KSDMA with staff and regular meetings", by:"State reply to CAG", d:"Aug 2024", ev:"CAG: no infrastructure or staff even as of Sep 2024", tone:"critical", s:["cag25_2"]}
],

// ---------- Priorities and alignment ----------
ndmaCheck: [
  {g:"Pre-monsoon desilting done before 31 March every year", now:"GBA set end of May 2026 for critical works", st:"behind", s:["ndma_uf","nk_apr26"]},
  {g:"Automatic rain gauges at 1 per 4 sq km", now:"100 gauges for about 712 sq km: 1 per 7.1 sq km (computed)", st:"behind", s:["ndma_uf","ksndmc_uf"]},
  {g:"Urban flood early warning system", now:"Flood forecast model absent; 49 of 100 drain sensors dead", st:"behind", s:["cag25_5"]},
  {g:"GIS inventory of all drains", now:"Two conflicting maps (CAG); HC ordered survey and online data 2023, compliance NF", st:"unknown", s:["cag21","hc_2023"]},
  {g:"Rainwater harvesting in every building", now:"Over 40% of BWSSB properties non-compliant (CAG 2021)", st:"behind", s:["cag21"]},
  {g:"Remove encroachments on drains and floodplains", now:"About 4,300 identified, about 2,330 removed (May 2025)", st:"partial", s:["tnm_may25"]},
  {g:"Urban Flooding Cell in state and ULBs", now:"Not found", st:"unknown", s:["ndma_uf"]},
  {g:"Catchment basis for drain design", now:"CAG: BBMP did not adhere to NDMA and IRC design norms", st:"behind", s:["cag21"]}
],
priorities: [
  {doc:"Karnataka Budget 2026-27", d:"6 Mar 2026", p:"Rs 5,000 crore five-year flood programme; Rs 2,000 crore World Bank drain works; Rs 273 crore drains and lakes", s:["tnm_bud26"]},
  {doc:"World Bank P506272", d:"23 Jun 2025", p:"183 lakes as balancing reservoirs; 173 km drain walls; 8 zonal drain O&M cells; KSDMA operational with a risk financing unit; flood modelling and early warning", s:["wb_pr","wb_pid"]},
  {doc:"GBA corporation budgets 2026-27", d:"Mar 2026", p:"East Rs 629 crore drains (World Bank); Central Rs 10 crore blue-green corridors; South Rs 2 crore sponge parks", s:["tnm_gbabud"]},
  {doc:"GBA pre-monsoon directions", d:"13 Apr 2026", p:"Critical works by end May; drone surveys of drains; seven watch areas incl. Kendriya Vihar, Hebbal, Sai Layout", s:["nk_apr26"]},
  {doc:"Karnataka Heat Action Plan 2026", d:"2026", p:"Heatwave added to SDRF notified calamities; GBA DM authority led by Chief Commissioner coordinates", s:["hap26"]},
  {doc:"NDMA Urban Flooding Guidelines", d:"2010", p:"Desilting by 31 Mar; gauges 1 per 4 sq km; early warning; GIS drain inventory; Incident Response System", s:["ndma_uf"]}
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
  "Current GBA control room numbers; whether 1533 is still the helpline",
  "Names of KSDMA Member Secretary, KSNDMC Director, Fire DG",
  "Outcome of the 16 Dec 2026 Supreme Court hearing on polls",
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
  "Water scarcity and earthquake preparedness (not yet researched)"
],
// ---------- Hazard coverage matrix ----------
// cell: [tone, text, sources]. tone: good | warning | critical | neutral
hazCols: ["Record", "Warning", "Plan", "Money", "Owner", "Death count"],
hazards: [
  {h:"Flood", c:[
    ["warning","Spot list 209 (May 2025); no 2026 GBA list",["tnm_may25"]],
    ["warning","100 rain gauges, app; model absent, 49 of 100 sensors dead",["ksndmc_uf","cag25_5"]],
    ["warning","State flood plan 2021; no city SOP or corporation plan",["cag25_5","gba_act"]],
    ["warning","Rs 238.72 cr sanctioned (NDMF); spending NF; World Bank loan not committed",["dh_ndmf","wb_api"]],
    ["good","Corporations own drains (GBA Act s.15)",["gba_act"]],
    ["critical","No official toll",[]]]},
  {h:"Heat", c:[
    ["warning","Peaks reported; no heatwave-day count",["ksndmc_24","hap2526"]],
    ["warning","Station thresholds in HAP 2026; city alert count NF",["hap26"]],
    ["critical","State plan only; GBA section 4 lines, no officer",["hap26"]],
    ["warning","SDRF eligible since Feb 2026; GBA spend NF",["hap26","dte_hl"]],
    ["warning","GBA DM Authority named; no officer",["hap26"]],
    ["critical","Bengaluru heat deaths NF",["an_hs26"]]]},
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
    ["critical","Yearly fire hazard plan required (s.270); none found",["gba_act"]],
    ["warning","Rs 7.69 cr rescue funds unspent (CAG)",["cag25_es"]],
    ["good","Fire and Emergency Services; NOC for 21 m and above",["prs_fire23"]],
    ["critical","No annual city series",[]]]},
  {h:"Building and wall collapse", c:[
    ["warning","Events only (Babusapalya 9, Bowring wall 7)",["dh_babu","tnm_apr26"]],
    ["neutral","Not applicable",[]],
    ["warning","Hospital building audit ordered Apr 2026",["tnm_apr26"]],
    ["neutral","Not found",[]],
    ["good","Corporations sanction buildings (bye-laws)",["gba_act"]],
    ["critical","No annual series",[]]]},
  {h:"Crowd crush", c:[
    ["good","Stampede: 11 dead, commission report",["tnm_stamp"]],
    ["neutral","Not applicable",[]],
    ["warning","High Court SOP in force; Crowd Bill pending",["bb_stamp","prs_crowd"]],
    ["neutral","Not found",[]],
    ["good","Police; organisers liable under SOP",["bb_stamp"]],
    ["good","Known (11)",["tnm_stamp"]]]},
  {h:"Water scarcity", c:[
    ["warning","2024 figures conflict (CM vs BWSSB)",["water24"]],
    ["neutral","Not yet researched",[]],
    ["neutral","Not yet researched",[]],
    ["neutral","Not yet researched",[]],
    ["good","BWSSB (GBA member)",["gba_act"]],
    ["neutral","Not applicable",[]]]},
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
heatMaxNote:"Highest reading at any KSNDMC station in Bengaluru Urban district each year (dense telemetric network, so higher than the IMD City observatory). 2024 peak: 41.8 C at Hesaraghatta, 29 Apr. IMD April normal maximum (1991 to 2020): 34.1 C. City observatory record: 39.2 C, 25 Apr 2016.",
lst: [{y:"1989", v:32.52},{y:"2004", v:36.47},{y:"2019", v:38.22}],
lstNote:"Mean land surface temperature from Landsat (daytime). Built-up surface grew from 3.9% to 24.9% of the study area. The central city is cooler in daytime than the periphery; hotspots include Makali, Bommasandra, HAL industrial area and the Outer Ring Road periphery. No ward-level heat data is published.",
heatFacts: [
  {k:"Trend, Bengaluru Urban 1980 to 2022", v:"Cooler days, warmer nights (max falling, min rising)", s:["mausam_tr"]},
  {k:"Heat/sun stroke deaths, Karnataka (NCRB) 2018 to 2022", v:"0, 4, 1, 0, 2", s:["ncrb_heat"]},
  {k:"Suspected heatstroke cases, Bengaluru, 1 Mar to 16 Apr 2026", v:"10, none fatal (news)", s:["an_hs26"]},
  {k:"Heatwave in SDRF/NDRF notified list", v:"From MHA letter 12 Feb 2026 (2026 to 2031)", s:["hap26","dte_hl"]},
  {k:"Heatstroke beds required (state circular, 1 Mar to 31 Jul)", v:"CHC 2, taluk hospital 5, district hospital 10 (news)", s:["print_hs"]},
  {k:"Cooling centre standard (NDMA 2025)", v:"Within 0.5 km of hotspots; 20 L water per person per day", s:["ndma_cool"]},
  {k:"Bengaluru city heat action plan", v:"None found, drafted or announced", s:["cm_hap"]}
],
hapCompare: [
  ["Issued by","KSDMA","KSDMA","Not printed; file metadata says DRAFT"],
  ["Bengaluru chapter","No; says a megacity plan should be developed","No; same wording","Yes: 4 lines; GBA DM Authority led by Chief Commissioner"],
  ["Named Bengaluru officer","No","No","No"],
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
  {k:"Ward climate plans", v:"5 pilot wards, one per corporation (Shantinagar, Jakkur, Begur, Vijinapura, Nalwadi Krishnaraja Wadiyar); include disaster preparedness; await corporation budgets", s:["mg_wcap","tbi_wcap"]},
  {k:"State climate plan v2", v:"EMPRI, 2021; approved by Centre 2024; recommends a climate cell in every implementing body including city corporations", s:["ksapcc","dte_ksapcc"]},
  {k:"Progress report", v:"None found; a dashboard was promised in Mar 2025", s:["cm_cac"]}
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
  flood:{src:"jana", lic:"BBMP list via OpenCity and Janaagraha mirror; licence not stated"},
  vuln:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not stated"},
  fire:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not stated"},
  lakepts:{src:"jana", lic:"OpenCity via Janaagraha mirror; licence not stated"}
}
};
