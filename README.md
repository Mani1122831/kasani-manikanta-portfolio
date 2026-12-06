# Kasani Manikanta — 3D Cinematic Portfolio (`Beyond the Frame`)

Personal portfolio for **Kasani Manikanta** — Final-Year B.Tech Computer Science & Engineering student (Class of 2027, KHIT / JNTU), Aspiring AI Engineer | Full-Stack Developer | Generative AI Developer.

## 🌐 Live Portfolio & Repository

- **Live Portfolio:** <https://kasani-manikanta-portfolio.kasanimanikanta2005.workers.dev/>
- **GitHub Repository:** <https://github.com/Mani1122831/kasani-manikanta-portfolio>

---

## Architecture & Highlights

- **3D Blender & Three.js Hero Environment (`src/components/HeroLightField.tsx`):**
  - Loads a custom Blender 5.2.2 LTS procedural sculpture (`public/models/studio-prism.glb`, `99,100` bytes) via Three.js `GLTFLoader` (`MatteObsidian`, `BrushedBronze`, `WarmIvory` PBR materials), paired with a 4-light studio rig, 140 drifting `THREE.Points` particles, custom GLSL atmospheric plane (`uScroll`, `uMouse`), mouse/scroll camera parallax, clean GPU resource disposal, and automatic fallback for software WebGL (`SwiftShader`/`llvmpipe`), mobile viewports, or `prefers-reduced-motion`.
- **Interactive 3D Skills Topology (`src/components/SkillsStage3D.tsx` & `src/components/chapters/ChapterCapabilities.tsx`):**
  - Lazy-mounted via `IntersectionObserver` WebGL stage morphing across 7 technical skill domains (`Box`, `Octahedron`, `Icosahedron`, `TorusKnot`, `Dodecahedron`, `Cylinder`, `Icosahedron`) with interactive domain switching and an SVG fallback.
- **3D Perspective Project Showcase & Optimized WebP Artwork (`src/components/chapters/ChapterWork.tsx`):**
  - All 6 verified projects feature pointer-tilt 3D showcase frames with an inline toggle between **Studio Visual** (`next/image` optimized `1280x714` WebP in `public/images/projects/`) and **Architecture** system diagrams.
- **Dual Navigation Modes:**
  - **Explore Mode (`/`)**: Seven-chapter editorial journey (`01 Introduction` through `07 Let's Connect`), animated `MK` geometric monogram, character-by-character `.hero-char-animate` intro reveal (`ChapterHero.tsx`), Lenis smooth scrolling, optional off-by-default Web Audio ambient toggle, and custom fine-pointer cursor.
  - **Quick View Mode (`/?mode=quick` or `Q`)**: High-contrast, recruiter-ready technical dossier exposing education, skills (without inflated percentages), projects, credentials, resume download, and direct contact actions.
- **Full-Viewport Scrollable Case Studies (`/work/[slug]`):**
  - Statically generated routes (`src/components/CaseStudyPageClient.tsx`) for all six verified projects (`AgriTrade Hub AI`, `FOODOVA`, `AI Resume Analyzer`, `AI Customer Support Chatbot`, `AI Coding Assistant`, `Enterprise Agentic RAG`) with hero **Studio Visual / Architecture** toggle, native `<dialog>` fullscreen lightbox, Next-Project navigation, and exact scroll-position restoration back to `/`.
- **Resume (`/resume` & PDF):**
  - Printable resume page and downloadable A4 PDF at `public/resume/Kasani_Manikanta_Resume.pdf`.

---

## Verified Assets & Hugging Face MCP Audit

- **3D Asset Pipeline:** `scripts/build-blender-glb.py` executes headlessly via `Blender 5.2.2 LTS` to export `public/models/studio-prism.glb` (`99,100` bytes).
- **2D Studio Visuals Pipeline:** 6 cohesive dark-luxury 16:9 artworks generated via the environment's `image-generator` pipeline and converted/compressed to `1280x714` WebP (`336 KB` total) via `scripts/optimize-assets.py` (Pillow `12.3.0`):
  - `agritrade-hub-ai.webp` (`101,572` B)
  - `foodova.webp` (`59,094` B)
  - `ai-resume-analyzer.webp` (`46,846` B)
  - `ai-customer-support-chatbot.webp` (`51,586` B)
  - `ai-coding-assistant.webp` (`24,028` B)
  - `enterprise-agentic-rag.webp` (`53,906` B)
- **Hugging Face MCP Discovery (`huggingface` server):**
  - Inspected `hf_whoami`, `hf_fs`, and `hub_repo_details`. The active server session runs anonymously (`rate limited`) and does not expose hosted inference/Space execution tools (`dynamic_space` / `gr1_z_image_turbo_generate`).
  - Used `hf_fs` and `hub_repo_details` to inspect public Hub repositories and Spaces (`mrfakename/Z-Image-Turbo`, `prithivMLmods/TRELLIS.2-Text-to-3D`, `paom/texture2albedo`, `hugging-apps/inkling-2-mini-3d-coder`).

---

## Tech Stack

- **Framework:** Next.js `^15.2.4` (App Router, `15.5.29` runtime, SSG) · React `^19.0.0` · TypeScript
- **Styling:** Tailwind CSS v4 · Custom CSS Tokens (`next/font/google`: Plus Jakarta Sans, Instrument Serif, JetBrains Mono)
- **Motion & 3D:** Three.js `^0.174.0` · Custom GLSL Shaders · GSAP `^3.12.7` & ScrollTrigger · Lenis `^1.2.3` · CSS View Transitions
- **Icons:** Lucide React `^0.475.0`
- **Asset Tooling (offline scripts):** Blender `5.2.2 LTS` (`scripts/build-blender-glb.py`), Python + Pillow `12.3.0` (`scripts/optimize-assets.py`)

---

## Local Development & Deployment

```bash
npm install
npm run dev
```

Production build & run:

```bash
npm run lint
npm run build
npm run start -- -p 3000
```

Deploy directly on Vercel or Cloudflare Workers/OpenNext by pushing `main`; all static SSG routes (`13` total), `public/models/studio-prism.glb`, `public/images/projects/*.webp`, and `public/resume/Kasani_Manikanta_Resume.pdf` require zero runtime API keys.

---

## Documentation

- [Design Research](docs/design-research.md)
- [Creative Concepts](docs/creative-concepts.md)
- [Skills Utilization Report](docs/skills-report.md)
- [QA & 7-Width Lighthouse Report (v3)](docs/testing-and-qa-report.md)
- [Deployment & Editing Guide](docs/deployment-and-editing.md)
- Visual Verification Screenshots (v3): `docs/screenshots/v3/`
