import json
import pathlib

for fname in [
    "lighthouse-v2-desktop.json",
    "lighthouse-v2-casestudy.json",
    "lighthouse-v2-mobile.json",
]:
    p = pathlib.Path("D:/best-website/docs") / fname
    if not p.exists():
        print(fname, "not ready yet")
        continue
    try:
        d = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:
        print(fname, "error reading:", e)
        continue
    print("===", fname, "===")
    for k, v in d.get("categories", {}).items():
        score = round((v.get("score") or 0) * 100)
        print(f"  {k}: {score}")
    for ak in [
        "first-contentful-paint",
        "largest-contentful-paint",
        "total-blocking-time",
        "cumulative-layout-shift",
        "speed-index",
    ]:
        aud = d.get("audits", {}).get(ak, {})
        print(f"  {ak}: {aud.get('displayValue')} (score={aud.get('score')})")
