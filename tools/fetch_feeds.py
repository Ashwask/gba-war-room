"""Fetch official public feeds at build time and write data/live.json (stdlib only).
Feeds (keyless, no CORS, so they cannot be read from the browser):
- NDMA SACHET CAP alerts, Karnataka: https://sachet.ndma.gov.in/cap_public_website/rss/rss_karnataka.xml
- CPCB CAAQMS hourly AQI: https://airquality.cpcb.gov.in/caaqms/rss_feed
Feed text is untrusted: only plain text is kept, and the page renders it with textContent.
A failed or empty feed keeps the last good snapshot (from the deployed site, else the repo copy),
keeps that feed's own fetch time, and records the error.
"""
import json, re, os, math, pathlib, datetime, urllib.request, urllib.parse, html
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

def clean(s, n=400): return re.sub(r"\s+", " ", html.unescape(s).replace("\u2013", "-").replace("\u2014", "-")).strip()[:n]

# Keyword gist in English for Kannada or English alerts. Not a translation.
KW = [("\u0cb8\u0cbf\u0ca1\u0cbf\u0cb2", "lightning"), ("lightning", "lightning"), ("\u0c97\u0cc1\u0ca1\u0cc1\u0c97\u0cc1", "thunderstorm"), ("thunder", "thunderstorm"),
      ("\u0cad\u0cbe\u0cb0\u0cc0 \u0cae\u0cb3\u0cc6", "heavy rain"), ("heavy rain", "heavy rain"), ("\u0cae\u0cb3\u0cc6", "rain"), ("rain", "rain"), ("shower", "rain"),
      ("\u0cac\u0cbf\u0cb8\u0cbf", "heat"), ("heat", "heat"), ("wind", "strong wind"), ("\u0c97\u0cbe\u0cb3\u0cbf", "strong wind"), ("fire", "fire risk")]
AREAS = [("\u0cac\u0cc6\u0c82\u0c97\u0cb3\u0cc2\u0cb0\u0cc1 \u0ca8\u0c97\u0cb0", "Bengaluru Urban"), ("Bengaluru Urban", "Bengaluru Urban"), ("\u0cac\u0cc6\u0c82\u0c97\u0cb3\u0cc2\u0cb0\u0cc1 \u0c97\u0ccd\u0cb0\u0cbe\u0cae\u0cbe\u0c82\u0ca4\u0cb0", "Bengaluru Rural"), ("Bengaluru Rural", "Bengaluru Rural")]
def gist(t):
    low = t.lower()
    kinds = []
    for k, v in KW:
        if k in low and v not in kinds and not (v == "rain" and ("heavy rain" in kinds)): kinds.append(v)
    if "thunderstorm" in kinds and "rain" in kinds: kinds.remove("rain")
    areas = [v for k, v in AREAS if k in t]
    m = re.search(r"(\d+)\s*(\u0c97\u0c82\u0c9f\u0cc6|hour)", t)
    win = f"next {m.group(1)} hours" if m else ""
    m2 = re.search(r"(\d+)\s*(\u0ca6\u0cbf\u0ca8|day)", t)
    if not win and m2: win = f"next {m2.group(1)} days"
    return {"kinds": kinds[:3], "areas": sorted(set(areas)), "window": win}

def sachet():
    p = Alerts(); p.feed(get(SACHET))
    rows = []
    for it in p.items:
        if not it["link"].startswith("https://sachet.ndma.gov.in/"): continue
        t = clean(it["text"])
        rows.append({"text": t, "time": clean(it["time"], 40), "link": it["link"][:200], "bengaluru": bool(BLR.search(re.split(r"Source\s*:|\u0cae\u0cc2\u0cb2", t)[0])), "gist": gist(t)})
    if not p.items: raise ValueError("no alert items parsed")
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
    if not out: raise ValueError("no Bengaluru stations")
    return sorted(out, key=lambda r: -r["aqi"])

# OAQ (oaq.notf.in) Open Environmental Intelligence API v1. Needs an API key (env OAQ_API_KEY, a CI secret).
# Documented flow: broker handshake -> 24 h signed URL prefix -> GET files under https://oaq.notf.in/v1/.
# Data licence: CC BY-NC-SA 4.0 (attribution: OAQ, oaq.notf.in, and each provider).
OAQ_BROKER = "https://us-central1-oaqdms.cloudfunctions.net/brokerData"
OAQ_BASE = "https://oaq.notf.in/v1/"
def oaq():
    key = os.environ.get("OAQ_API_KEY")
    if not key:
        raise RuntimeError("no OAQ_API_KEY")
    sess = json.loads(get(OAQ_BROKER + "?" + urllib.parse.urlencode({"action": "api_session", "token": key, "domain": "https://oaq.notf.in"})))
    sig = sess.get("signature") or sess.get("data", {}).get("signature")
    if isinstance(sig, dict):
        sig = urllib.parse.urlencode(sig)
    def fetch(path):
        return json.loads(get(OAQ_BASE + path + ("&" if "?" in path else "?") + sig.lstrip("?")))
    provs = fetch("meta/providers.json")
    plist = provs if isinstance(provs, list) else provs.get("providers", [])
    out = []
    for pv in plist:
        pid = pv.get("id") if isinstance(pv, dict) else pv
        label = (pv.get("label") or pv.get("name") or pid) if isinstance(pv, dict) else pid
        try:
            summ = fetch(f"provider={pid}/live/global/summary.json")
        except Exception:
            continue
        rows = summ if isinstance(summ, list) else summ.get("cities", summ.get("data", []))
        for r in rows if isinstance(rows, list) else []:
            city = str(r.get("city") or r.get("name") or "")
            if not re.search(r"bengaluru|bangalore", city, re.I):
                continue
            pm = r.get("pm25") or r.get("avg_pm25") or r.get("pm25_avg")
            try: pm = float(pm)
            except (TypeError, ValueError): pm = None
            if pm is None or not math.isfinite(pm) or not 0 <= pm <= 1000: continue
            nodes = r.get("active_nodes") or r.get("nodes") or r.get("count")
            out.append({"provider": clean(str(label), 60), "pm25": round(pm, 1), "nodes": int(nodes) if nodes is not None else None})
    if not out: raise ValueError("no Bengaluru rows")
    return out

def last_good():
    try: return json.loads(get("https://ashwask.github.io/gba-war-room/data/live.json"))
    except Exception:
        try: return json.loads(OUT.read_text())
        except Exception: return {}
prev = last_good()
now = datetime.datetime.now(datetime.timezone.utc)
live = {"fetched": now.strftime("%d %b %Y %H:%M UTC"), "fetched_iso": now.isoformat(timespec="minutes"), "errors": []}
for key, fn, src in (("alerts", sachet, SACHET), ("aqi", cpcb, CPCB), ("oaq", oaq, "https://oaq.notf.in")):
    try:
        live[key] = fn(); live[key + "_src"] = src; live[key + "_at"] = live["fetched_iso"]
    except Exception as e:
        live[key] = prev.get(key, []); live[key + "_src"] = src; live[key + "_at"] = prev.get(key + "_at")
        live["errors"].append(f"{key}: {type(e).__name__}" if key != "oaq" or os.environ.get("OAQ_API_KEY") else "oaq: no API key set")
OUT.write_text(json.dumps(live, ensure_ascii=False, indent=1, allow_nan=False))
print(live["fetched"], len(live["alerts"]), "alerts,", sum(a["bengaluru"] for a in live["alerts"]), "Bengaluru;", len(live["aqi"]), "AQI stations; errors:", live["errors"])
