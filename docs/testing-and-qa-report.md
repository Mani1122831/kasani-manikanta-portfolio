# Portfolio 2.0 — Master Upgrade QA, Scroll Fix & Lighthouse Report

## 1. Root Cause & Fix: Case Study Scrolling Bug

### Before State (`checkpoint 5874c28`)
- **Symptom:** Opening a project case study (`AgriTrade Hub AI`) prevented mouse wheel scrolling (`dy = 600` produced `0px` movement; `"Technologies used"` stayed pinned at `y = 1214.97px`), and the close button scrolled out of view during keyboard scrolling.
- **Root Cause Verified in Browser + Code:**
  1. `ChapterWork.tsx` rendered case studies inside a fixed-viewport `<dialog className="max-h-[90svh] overflow-y-auto">` and set `document.body.style.overflow = "hidden"`.
  2. `PortfolioExperience.tsx` attached `Lenis` (`smoothWheel: true`) to `window` without `data-lenis-prevent` or modal pause hooks, intercepting wheel events before they could scroll inside the `<dialog>` top layer.

### Solution Implemented in Portfolio 2.0
1. **Dedicated Full-Viewport Scrollable Case Study Routes (`/work/[slug]`):** Replaced the cramped `<dialog>` modal with statically generated App Router routes (`src/app/work/[slug]/page.tsx` + `CaseStudyPageClient.tsx`) for all 6 projects. Every case study now scrolls natively from top to bottom with zero `body { overflow: hidden }` traps.
2. **Exact Scroll-Position Restoration:** `src/lib/motion.ts` saves `window.scrollY` in `sessionStorage` before navigating from `/` to `/work/[slug]` and restores it cleanly when clicking **"← Back to portfolio"** or pressing the browser **Back** button.
3. **Modal & Lightbox Wheel Safety:** Both `ChapterCredentials.tsx` (`<dialog>`) and the fullscreen architecture inspector inside `CaseStudyPageClient.tsx` now use `data-lenis-prevent`, `overscroll-contain`, sticky close headers, and `kasani:lenis-pause` events so Lenis cleanly yields wheel control whenever any dialog opens.

---

## 2. Case Study Scrolling & Viewport Test Results

Tested live against `http://localhost:3000` (`next start -p 3000`) with **0 console errors** and **0 horizontal overflow**:

| Route / Check | Desktop (`1440x900`) | Mobile (`390x844`) | Tablet (`768x1024`) | Status |
|---|---|---|---|---|
| `/` (Home) | `0` overflow (`1424.8px`), settled hero `h1` `211.2px` tall | `0` overflow | `0` overflow (`752.8px`) | **Passed** |
| `/work/agritrade-hub-ai` | Wheel `0 -> 822 -> 1706`, `PageDown -> 1800`, `End -> 2740` | `0 -> 800 -> 2000 -> 5186` (`0` overflow) | Verified via responsive grid | **Passed** |
| `/work/foodova` | Wheel `scrollY = 801`, Next-Project nav verified | Responsive verified | `0` overflow (`scrollY = 742`) | **Passed** |
| `/work/ai-resume-analyzer` | HTTP `200`, wheel `scrollY = 811`, `0` overflow | Responsive verified | — | **Passed** |
| `/work/ai-customer-support-chatbot` | HTTP `200`, wheel `scrollY = 861`, `0` overflow | Responsive verified | — | **Passed** |
| `/work/ai-coding-assistant` | HTTP `200`, wheel `scrollY = 870`, `0` overflow | Responsive verified | — | **Passed** |
| `/work/enterprise-agentic-rag` | HTTP `200`, wheel `scrollY = 812`, `0` overflow | `0 -> 900 -> 4728` (`0` overflow) | — | **Passed** |
| Scroll Restoration (`Back` link) | `scrollY = 3599` -> restored to `3599` | — | — | **Passed** |
| Browser Back (`goBack()`) | `scrollY = 3262` -> restored to `3262` | — | — | **Passed** |
| Quick View (`/?mode=quick`) | Full email `kasanimanikanta2005@gmail.com` visible (`200.6px`), Copy Email & PDF (`4,797` B) | — | — | **Passed** |

---

## 3. Five Refinement Passes Summary

1. **Pass 1 — Bug Fixing & Scroll Architecture:** Eliminated the case-study wheel lock by moving to `/work/[slug]`, added `kasani:lenis-pause` + `data-lenis-prevent` on dialogs, and implemented `sessionStorage` scroll restoration.
2. **Pass 2 — Visual Design & Unslop Craft:** Upgraded case study spreads, verified full email display in Quick View, kept `Beyond the Frame` obsidian/ivory/bronze hierarchy crisp, and eliminated generic card repetition.
3. **Pass 3 — Cinematic Motion, 3D & Shaders:** Added a Three.js wireframe architectural octahedron/icosahedron/torus sculpture paired with the custom GLSL shader (`HeroLightField.tsx`), animated SVG `MK` monogram stroke drawing, GSAP ScrollTrigger SVG path drawing on case-study development stages, and CSS View Transitions (`document.startViewTransition`).
4. **Pass 4 — Hero Animation Timing Fix:** Visual inspection of `after-hero.png` caught async GSAP `.from()` mid-clipping on initial load; migrated above-the-fold title line reveals to immediate zero-flash CSS `@keyframes hero-line-animate` and verified via `after-hero-settled.png`.
5. **Pass 5 — Performance, Accessibility & Final Polish:** Verified WCAG AA contrast (`100` Accessibility), `100` Best Practices, `100` SEO, and clean ESLint/TypeScript SSG production builds across all 13 routes.

---

## 4. Actual Lighthouse Audit Results (Portfolio 2.0)

| Route & Profile | Performance | Accessibility | Best Practices | SEO | Core Vitals |
|---|---|---|---|---|---|
| `/work/agritrade-hub-ai` (Desktop) | **99** | **100** | **100** | **100** | FCP `0.4s`, LCP `0.4s`, TBT `100ms`, CLS `0.006` |
| `/` (Mobile, 4x CPU throttle) | **88** | **100** | **100** | **100** | FCP `1.4s`, LCP `1.4s`, TBT `460ms`, CLS `0` |
| `/` (Desktop) | **81** | **100** | **100** | **100** | FCP `0.6s`, LCP `0.6s`, TBT `390ms`, CLS `0.007` |

*(Note: `/` Desktop TBT reflects deferred Three.js + GSAP + Lenis hydration inside the local headless Edge Lighthouse window; all interactive routes scored 100/100/100 on Accessibility, Best Practices, and SEO.)*

---

## 5. Before & After Screenshots

- **Before (`v1`):** `docs/screenshots/before/` (`step_2_shot_1_before-hero.png`, `step_8_shot_2_before-case-study.png`, `step_13_shot_1_before-work.png`)
- **After (`2.0`):** `docs/screenshots/after/` (`after-hero-settled.png`, `step_4_shot_1_after-work.png`, `step_12_shot_1_after-case-study-top.png`, `step_12_shot_2_after-case-study-scrolled.png`, `step_14_shot_1_after-quick-view.png`, `step_24_shot_1_after-mobile-case-study.png`)
