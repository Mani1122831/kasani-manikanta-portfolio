import pathlib
import re

roots = [
    pathlib.Path(r"C:\Users\91991\.gemini\config\plugins"),
    pathlib.Path(r"C:\Users\91991\.gemini\config\skills"),
    pathlib.Path(r"C:\Users\91991\.gemini\antigravity\builtin\skills"),
    pathlib.Path(r"C:\Users\91991\.agents\skills"),
]

catalog = {}
for root in roots:
    if not root.exists():
        continue
    for sk in root.rglob("SKILL.md"):
        parts = sk.parts
        if "plugins" in parts:
            idx = parts.index("plugins")
            plugin = parts[idx + 1]
        elif "builtin" in parts:
            plugin = "builtin"
        elif ".agents" in parts:
            plugin = "agents"
        else:
            plugin = "global-skills"
        name = sk.parent.name
        key = (plugin, name)
        if key not in catalog:
            catalog[key] = sk

print(f"Total unique installed skills scanned: {len(catalog)}")
by_plugin = {}
for (p, n), path in sorted(catalog.items()):
    by_plugin.setdefault(p, []).append((n, path))

for p, items in sorted(by_plugin.items()):
    print(f"  {p}: {len(items)} skills")

# Print frontmatter descriptions for key creative, UX, motion, architecture, and QA skills
target_keywords = (
    "design", "type", "typog", "ui", "ux", "motion", "micro", "scroll",
    "anim", "3d", "shader", "clean", "arch", "perf", "a11y", "access",
    "lcp", "memory", "react", "next", "vercel", "prose", "copy", "brand",
    "story", "carousel", "hyperframe", "remotion", "manim", "svg", "css",
    "html", "color", "cursor", "layout", "debug"
)

relevant = []
for (p, n), path in sorted(catalog.items()):
    if any(k in n.lower() for k in target_keywords) or p in ("ux-design", "code-craftsmanship", "systems-architecture", "chrome-devtools-plugin", "modern-web-guidance-plugin", "hyperframes", "remotion-skills", "manim"):
        txt = path.read_text(encoding="utf-8", errors="ignore")[:800]
        m = re.search(r"description:\s*['\"]?(.+?)(?:['\"]?\n[a-z-]+:|\n---)", txt, re.S)
        desc = re.sub(r"\s+", " ", m.group(1)).strip()[:140] if m else ""
        relevant.append((p, n, str(path), desc))

print(f"\nRelevant discovered skills ({len(relevant)}):")
for p, n, path, desc in relevant:
    print(f"- [{p}] {n}: {desc}")
