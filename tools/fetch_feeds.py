"""Fetch official public feeds at build time and write data/live.json (stdlib only).
Feeds (keyless, no CORS, so they cannot be read from the browser):
- NDMA SACHET CAP alerts, Karnataka: https://sachet.ndma.gov.in/cap_public_website/rss/rss_karnataka.xml
- CPCB CAAQMS hourly AQI: https://airquality.cpcb.gov.in/caaqms/rss_feed
Feed text is untrusted: only plain text is kept, and the page renders it with textContent.
A failed feed keeps the previous snapshot and records the error.
"""
import json, re, pathlib, datetime, urllib.request, html
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "live.json"
UA = {"User-Agent": "gba-war-room feed fetch (github.com/Ashwask/gba-war-room)"}
SACHET = "https://sachet.ndma.gov.in/cap_public_website/rss/rss_karnataka.xml"
CPCB = "https://airquality.cpcb.gov.in/caaqms/rss_feed"
BLR = re.compile(r"bengaluru|bangalore|ಬೆಂಗಳೂರು", re.I)

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read(5_000_000).decode("utf-8", "replace")

class Alerts(HTMLParser):
    def __init__(self):
        super().__init__(); self.items = []; self.cur = None; self.inA = False; self.inC = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and "FetchXMLFile" in (a.get("href") or ""):
            self.cur = {"text": "", "link": a["href"], "time": ""}; self.inA = True
        if tag == "span" and a.get("class") == "comments" and self.items:
            self.inC = True
    def handle_endtag(self, tag):
        if tag == "a" and self.inA:
            self.inA = False; self.items.append(self.cur)
        if tag == "span": self.inC = False
    def handle_data(self, d):
        if self.inA: self.cur["text"] += d
        elif self.inC: self.items[-1]["time"] += d

def clean(s, n=400): return re.sub(r"\s+", " ", html.unescape(s)).strip()[:n]

def sachet():
    p = Alerts(); p.feed(get(SACHET))
    rows = []
    for it in p.items:
        if not it["link"].startswith("https://sachet.ndma.gov.in/"): continue
        rows.append({"text": clean(it["text"]), "time": clean(it["time"], 40), "link": it["link"][:200], "bengaluru": bool(BLR.search(re.split(r"Source\s*:|\u0cae\u0cc2\u0cb2", it["text"])[0]))})
    return rows[:30]

def cpcb():
    root = ET.fromstring(get(CPCB))
    out = []
    for city in root.iter("City"):
        if city.get("id") not in ("Bengaluru", "Bangalore"): continue
        for st in city.iter("Station"):
            aqi = st.find("Air_Quality_Index")
            if aqi is None or not (aqi.get("Value") or "").isdigit(): continue
            out.append({"station": clean(st.get("id", ""), 120), "aqi": int(aqi.get("Value")), "param": clean(aqi.get("Predominant_Parameter", ""), 20), "time": clean(st.get("lastupdate", ""), 30)})
    return sorted(out, key=lambda r: -r["aqi"])

prev = json.loads(OUT.read_text()) if OUT.exists() else {}
live = {"fetched": datetime.datetime.now(datetime.timezone.utc).strftime("%d %b %Y %H:%M UTC"), "errors": []}
for key, fn, src in (("alerts", sachet, SACHET), ("aqi", cpcb, CPCB)):
    try:
        live[key] = fn(); live[key + "_src"] = src
    except Exception as e:
        live[key] = prev.get(key, []); live[key + "_src"] = src
        live["errors"].append(f"{key}: {type(e).__name__}")
OUT.write_text(json.dumps(live, ensure_ascii=False, indent=1))
print(live["fetched"], len(live["alerts"]), "alerts,", sum(a["bengaluru"] for a in live["alerts"]), "Bengaluru;", len(live["aqi"]), "AQI stations; errors:", live["errors"])
