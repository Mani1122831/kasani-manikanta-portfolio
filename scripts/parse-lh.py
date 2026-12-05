import json
import pathlib

for fname in ["lighthouse-desktop.json", "lighthouse-mobile.json"]:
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
    for cat in ["accessibility", "seo", "best-practices", "performance"]:
        c = d.get("categories", {}).get(cat, {})
        if (c.get("score") or 1) < 1:
            for ref in c.get("auditRefs", []):
                aud = d.get("audits", {}).get(ref["id"], {})
                if aud.get("score") is not None and aud.get("score") < 0.9:
                    print(f"  LOW [{cat}] {ref['id']}: {aud.get('title')} ({aud.get('displayValue')})")
