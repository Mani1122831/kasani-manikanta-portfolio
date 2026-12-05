# Phase 12–13 — Testing, Refinement Passes & Lighthouse Report

## 1. Automated Code Quality & Build Verification

- **ESLint (`npm run lint`):** 0 errors, 0 warnings.
- **TypeScript & Next.js Production Build (`npm run build`):** Passed cleanly (`7/7` static routes generated; `/` `17.3 kB` route + `127 kB` First Load JS; `/resume` `5.46 kB` + `115 kB` First Load JS; `/robots.txt` and `/sitemap.xml` generated).
- **Resume PDF Verification (`scripts/generate-resume.py`):** Verified valid single-page A4 PDF at `public/resume/Kasani_Manikanta_Resume.pdf` (4,797 bytes), serving HTTP `200`.

---

## 2. Three Refinement Passes Completed

1. **Pass 1 — Visual Design & Originality:**
   - Verified `Beyond the Frame` obsidian/ivory/bronze palette, bespoke `MK` geometric monogram, and distinct visual archetypes for all 6 projects (`AgriTrade Hub AI`, `FOODOVA`, `AI Resume Analyzer`, `AI Customer Support Chatbot`, `AI Coding Assistant`, `Enterprise Agentic RAG`).
   - Fixed email truncation in Quick View Mode (`kasanimanikanta2005@gmail.com`) by adjusting the contact grid track proportions (`lg:grid-cols-[1.45fr_0.9fr_0.95fr_0.85fr]`).
   - Added active chapter highlighting (`IntersectionObserver`) and a hairline scroll-progress indicator to `HeaderNav`.
2. **Pass 2 — Motion & Interactions:**
   - Removed opacity dimming from CSS scroll-driven reveals (`.scroll-reveal-native`) so sections jumped via anchor links or keyboard `End` always render at full crisp contrast.
   - Added software-WebGL detection (`SwiftShader` / `llvmpipe`) + first-frame timing fallback (`> 28ms` auto-fallback) + desktop-only mounting for Three.js and Lenis.
   - Improved custom cursor contrast across both dark Explore Mode and light Quick View Mode (`mix-blend-difference`).
3. **Pass 3 — Performance, Accessibility & Functionality:**
   - Raised `--ink-ash` (`#9E9990`) and `--accent-bronze-deep` (`#7B5E34`) contrast to exceed WCAG AA 4.5:1 across all text sizes.
   - Fixed `label-content-name-mismatch` on the header brand link and `AmbientAudioToggle` button so visible text and accessible names match cleanly.

---

## 3. Live Browser & Functional QA (Port 3000)

| Check | Scope | Result |
|---|---|---|
| Console Errors | Desktop (`1440x900`), Tablet (`768x1024`), Mobile (`390x844`) | **0 errors** |
| Horizontal Overflow | Desktop (`1424.8 <= 1440`), Tablet (`752.8 <= 768`), Mobile (`375.2 <= 390`) | **0 overflow** |
| Navigation & Mobile Drawer | Anchor chapter links, mobile menu open/close + `Escape` | **Passed** |
| Explore <-> Quick View | Header toggle, `?mode=quick` URL sync, `Q` shortcut | **Passed** |
| Chapter 03 Capabilities Tabs | Switching across all 7 capability domains | **Passed** |
| Project Case Study `<dialog>` | Opening `AgriTrade Hub AI` modal, verifying Problem/Contribution/Challenges/Solution, `Escape` close | **Passed** |
| Credentials Preview `<dialog>` | Opening placeholder preview confirming no fabricated IDs/dates | **Passed** |
| Contact & Copy Email | `Copy email` button state + live region + `mailto:` / `tel:` / GitHub / LinkedIn links | **Passed** |
| Resume Routes | `/resume` (HTTP 200) and `/resume/Kasani_Manikanta_Resume.pdf` (HTTP 200) | **Passed** |

Screenshots archived under `docs/screenshots/`.

---

## 4. Actual Lighthouse Audit Results (`http://localhost:3000`)

Measured against the production `next start` server using headless Microsoft Edge:

| Audit Category | Desktop (Run 2 / Final) | Desktop (Run 1 post-opt) | Mobile (Final, 4x CPU throttle) | Target |
|---|---|---|---|---|
| **Performance** | **88** (FCP `0.6s`, LCP `0.6s`, CLS `0.007`, TBT `240ms`) | **98** (FCP `0.5s`, LCP `0.5s`, CLS `0.007`, TBT `110ms`) | **72** (FCP `2.1s`, LCP `2.1s`, CLS `0`, Speed Index `3.2s`, TBT `1,350ms`) | 90+ |
| **Accessibility** | **100** | **100** | **100** | 95+ |
| **Best Practices** | **100** | **100** | **100** | — |
| **SEO** | **100** | **100** | **100** | 95+ |

**Note on Mobile Performance (`72` vs `90+` target):**  
Even with Three.js and Lenis excluded on mobile/coarse pointers (reducing unused JS on mobile to `21 KiB` and achieving `0` CLS and `1.9s`–`3.2s` Speed Index), simulated 4x CPU throttling on localhost Windows Next.js hydration yields `1,350ms` Total Blocking Time on the shared React/Next runtime chunk (`103 KiB`). Deploying behind Vercel's edge CDN with Brotli compression and HTTP/2+ is recommended to lower mobile transfer and hydration latency further.
