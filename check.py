"""Pre-publish checks: no em/en dashes anywhere; every source id used in data.js exists; JS parses."""
import re, sys, pathlib, subprocess
root = pathlib.Path(__file__).parent
bad = 0
for f in list(root.glob("*.html")) + list(root.glob("*.js")) + list(root.glob("*.css")) + list(root.glob("data/*.js")) + list(root.glob("*.md")):
    for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        if "—" in line or "–" in line:
            print(f"DASH {f.name}:{i}: {line.strip()[:90]}"); bad += 1
data = (root / "data/data.js").read_text(encoding="utf-8")
src_block = data.split("SRC: {", 1)[1].split("\n},", 1)[0]
ids = set(re.findall(r"^\s*(\w+):\s*\[", src_block, re.M))
used = set()
for m in re.finditer(r"\bs:\s*\[([^\]]*)\]", data):
    used |= set(re.findall(r'"(\w+)"', m.group(1)))
for m in re.finditer(r'src:"(\w+)"', data):
    used.add(m.group(1))
duties = data.split("duties: [", 1)[1].split("\n],", 1)[0]
for d in re.finditer(r'^\s*\["[^"]*","[^"]*","[^"]*","(\w+)"\]', duties, re.M):
    used.add(d.group(1))
for m in re.finditer(r'",\[([^\]]*)\]\]', data):
    used |= set(re.findall(r'"(\w+)"', m.group(1)))
app = (root / "app.js").read_text(encoding="utf-8")
for line in app.splitlines():
    if line.lstrip().startswith("cite(") or "D.corps.forEach((c) => cite(" in line:
        for arr in re.findall(r"\[([^\[\]]*)\]\)", line):
            used |= set(re.findall(r'"(\w+)"', arr))
missing = sorted(u for u in used if u not in ids)
for u in missing: print("MISSING SOURCE", u); bad += 1
for js in ["app.js", "data/data.js"]:
    r = subprocess.run(["node", "--check", str(root / js)], capture_output=True, text=True)
    if r.returncode: print(r.stderr); bad += 1
print(f"{len(ids)} sources, {len(used & ids)} referenced, {bad} problems")
sys.exit(1 if bad else 0)
