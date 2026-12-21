"""Pre-publish checks. Run: python3 check.py   (needs node)
1. No em or en dashes in any text file.
2. Every source id used anywhere in data/data.js or in cite() calls in app.js exists in SRC; unused sources are listed.
3. JS parses; geo/meta.json is present and consistent; data/live.json is strict JSON; the death KPI matches the event list.
4. Simplified Technical English (ASD-STE100) writing-rule check on page text. Fails below 70%.
   This is a heuristic for four writing rules (sentence length, passive voice, unapproved words,
   noun clusters). It does not check the STE dictionary in full.
"""
import json, re, sys, pathlib, subprocess

root = pathlib.Path(__file__).parent
bad = 0
def fail(msg):
    global bad
    print(msg); bad += 1

# 1. dashes
files = [p for p in root.rglob("*") if p.suffix in {".html", ".js", ".css", ".md", ".py", ".yml", ".json"} and ".git" not in p.parts and "node_modules" not in p.parts and p.parent.name != "research" and p.name != "live.json"]  # live.json is feed text; the fetcher strips dashes
for f in files:
    for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        if chr(0x2014) in line or chr(0x2013) in line:
            fail(f"DASH {f.relative_to(root)}:{i}: {line.strip()[:90]}")

# 2. sources: load data.js in node and walk every reference
js = r"""
global.window = {}; require(process.argv[1]); const D = window.WR; const used = new Set();
const walk = (o, key) => {
  if (Array.isArray(o)) {
    if (key === "s") o.forEach((x) => typeof x === "string" && used.add(x));
    else o.forEach((x, i) => {
      if (Array.isArray(x) && x.length === 3 && Array.isArray(x[2]) && typeof x[0] === "string") x[2].forEach((y) => used.add(y));
      if (Array.isArray(x) && x.length === 4 && Array.isArray(x[3]) && typeof x[0] === "string") x[3].forEach((y) => used.add(y));
      walk(x, null);
    });
  } else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { if (k === "SRC") continue; if (k === "src" && typeof v === "string") used.add(v); walk(v, k); }
};
walk(D, null);
(D.duties || []).forEach((d) => used.add(d[3]));
const texts = []; const tw = (o, k) => {
  if (typeof o === "string") { if (!/^(s|src|st|tone|ty|t|holder|L|y|d|asof|uid|c|m|h|r|lic)$/.test(k || "") && /[a-z]{3}/.test(o) && !/^https?:/.test(o)) texts.push(o); }
  else if (Array.isArray(o)) o.forEach((x) => tw(x, k)); else if (o && typeof o === "object") for (const [kk, v] of Object.entries(o)) if (!["SRC", "mlas", "mps", "nf"].includes(kk)) tw(v, kk);
};
tw(D, null);
const fatal = D.events.filter((e) => e.deaths > 0);
console.log(JSON.stringify({ src: Object.keys(D.SRC), used: [...used], texts, deaths: fatal.reduce((a, e) => a + e.deaths, 0), events: fatal.length, kpi0: D.kpis[0] }));
"""
out = subprocess.run(["node", "-e", js, str(root / "data" / "data.js")], capture_output=True, text=True)
if out.returncode:
    fail(out.stderr); print(f"{bad} problems"); sys.exit(1)
R = json.loads(out.stdout)
ids, used = set(R["src"]), set(R["used"])
app = (root / "app.js").read_text(encoding="utf-8")
for m in re.finditer(r"cite\([^;]*?\[([^\[\]]*)\]\)", app):
    used |= set(re.findall(r'"([\w.\-]+)"', m.group(1)))
for u in sorted(used - ids):
    fail(f"MISSING SOURCE {u}")
unused = sorted(ids - used)
if unused:
    print("unused sources (info):", ", ".join(unused))

# 3. syntax and geo
for f in ["app.js", "data/data.js"]:
    r = subprocess.run(["node", "--check", str(root / f)], capture_output=True, text=True)
    if r.returncode: fail(r.stderr)
meta = root / "geo" / "meta.json"
if not meta.exists():
    fail("geo/meta.json missing: run python3 -I tools/build_geo.py")
else:
    M = json.loads(meta.read_text())
    for k, v in M["points"].items():
        if v["inside_gba"] + v["dropped_zero_coords"] + v["dropped_outside_gba"] != v["source_total"]:
            fail(f"geo meta inconsistent for {k}")

live = root / "data" / "live.json"
if live.exists():
    def bad_const(c): raise ValueError("non-standard JSON constant " + c)
    try:
        L = json.loads(live.read_text(encoding="utf-8"), parse_constant=bad_const)
        for k in ("fetched", "alerts", "aqi", "errors"):
            if k not in L: fail(f"live.json missing {k}")
    except ValueError as e:
        fail(f"live.json invalid: {e}")
k0 = R["kpi0"]
if k0["v"] != str(R["deaths"]) or f'in {R["events"]} ' not in k0["k"]:
    fail(f'death KPI "{k0["v"]} {k0["k"]}" does not match events ({R["deaths"]} deaths in {R["events"]} events)')

# 4. STE heuristic on page text
html = (root / "index.html").read_text(encoding="utf-8")
body = re.sub(r"(?s)<head>.*?</head>|<script.*?</script>|<[^>]+>", " ", html)
texts = R["texts"] + [t for t in re.split(r"\n\s*\n|\s{3,}", body) if re.search(r"[a-z]{3}", t)]
UNAPPROVED = r"\b(utili[sz]e|ensure|prior to|in order to|via|approximately|commence|endeavou?r|facilitate|aforementioned|e\.g\.|i\.e\.|etc\.|whilst|thereof|herein)\b"
PASSIVE = r"\b(is|are|was|were|be|been|being)\s+(\w+ly\s+)?\w+(ed|en|wn|lt|ught|ade|one|id)\b"
CLUSTER = r"(\b[A-Za-z]+\b\s+){5}"  # 5+ capitalised or plain nouns in a row is approximated below
sent, ok, fails = 0, 0, []
for t in texts:
    for s in re.split(r"(?<=[.!?])\s+", re.sub(r"\s+", " ", t).strip()):
        if not re.search(r"[A-Za-z]{3}", s): continue
        words = re.findall(r"[A-Za-z0-9'%.,]+", s)
        if len(words) < 6: continue  # labels and table cells are not sentences
        reasons = []
        if len(words) > 25: reasons.append(f"{len(words)} words")
        if re.search(PASSIVE, s, re.I) and not re.search(r"\b(is|are|was|were) (not )?(found|due|listed|named|shown)\b", s, re.I): reasons.append("passive")
        if re.search(UNAPPROVED, s, re.I): reasons.append("unapproved word")
        if re.search(r"(\b[a-z]+\b ){6}", " ".join(w.lower() for w in words if not re.match(r"(the|a|an|of|in|on|to|for|and|or|by|with|at|from|is|are|was|were|be|it|this|that|not|no|as)$", w.lower()))) and len(words) > 12 and not re.search(r"\b(the|a|an|of|to|in|for)\b", s, re.I):
            reasons.append("noun cluster")
        sent += 1
        if reasons: fails.append((reasons, s[:110]))
        else: ok += 1
pct = 100 * ok / max(sent, 1)
print(f"STE heuristic: {ok} of {sent} sentences pass ({pct:.0f}%). Target 70%.")
if "-v" in sys.argv:
    for r, s in fails: print("  ", ",".join(r), "|", s)
if pct < 70: fail("STE below 70%")

print(f"{len(ids)} sources, {len(used & ids)} referenced, {bad} problems")
sys.exit(1 if bad else 0)
