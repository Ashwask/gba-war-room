"""Check every source URL in data/data.js. Exit 1 if any returns 404, 410 or fails to resolve.
403 and timeouts are reported but do not fail (many government and news sites block automated requests).
A source marked "removed" (fifth item) is a page the publisher took down with no archived copy; it is listed, not failed."""
import json, subprocess, sys, pathlib, urllib.request, urllib.error
root = pathlib.Path(__file__).resolve().parent.parent
out = subprocess.run(["node", "-e", "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.WR.SRC))", str(root / "data" / "data.js")], capture_output=True, text=True, check=True)
SRC = json.loads(out.stdout)
dead, blocked, removed = [], [], []
for k, (label, url, *rest) in SRC.items():
    if "removed" in rest:
        removed.append((k, url)); continue
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link check; github.com/Ashwask/gba-war-room)"})
        urllib.request.urlopen(req, timeout=30).close()
    except urllib.error.HTTPError as e:
        (dead if e.code in (404, 410) else blocked).append((k, e.code, url))
    except Exception as e:
        (dead if "Name or service" in str(e) or "nodename" in str(e) else blocked).append((k, type(e).__name__, url))
for k, c, u in blocked: print(f"blocked or slow  {c}  {k}  {u}")
for k, c, u in dead: print(f"DEAD  {c}  {k}  {u}")
for k, u in removed: print(f"removed by publisher (known)  {k}  {u}")
print(f"{len(SRC)} sources, {len(dead)} dead, {len(blocked)} blocked or slow")
sys.exit(1 if dead else 0)
