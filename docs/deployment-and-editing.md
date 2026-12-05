# Local Development, Free Deployment & Content Editing Guide

## 1. Local Development

**Prerequisites:** Node.js 18+ (tested on v24.21.0), npm 10+.

```powershell
cd D:\best-website
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
- **Explore Mode:** `http://localhost:3000/`
- **Recruiter Quick View Mode:** `http://localhost:3000/?mode=quick` (or press `Q` anywhere on the site)
- **Printable Resume View:** `http://localhost:3000/resume`
- **Direct PDF Resume:** `http://localhost:3000/resume/Kasani_Manikanta_Resume.pdf`

Production verification:
```powershell
npm run lint
npm run build
npm run start
```

---

## 2. Free Deployment on Vercel

1. Initialize a clean Git repository in `D:\best-website` (or push to a dedicated GitHub repository such as `kasani-manikanta-portfolio`):
   ```powershell
   cd D:\best-website
   git init
   git add .
   git commit -m "Initial release: Kasani Manikanta portfolio"
   ```
2. Push to GitHub (`github.com/Mani1122831/...`). Do **not** commit `.next/` or `node_modules/` (already ignored in `.gitignore`).
3. Sign in to [vercel.com](https://vercel.com) with GitHub (Hobby free tier).
4. Click **Add New Project**, select the repository, leave Framework Preset as **Next.js**, and click **Deploy**.
5. Zero environment variables or paid APIs are required.

---

## 3. Content & Asset Editing Instructions

All portfolio content lives in a single typed file:
- `src/data/portfolio.ts`

### Updating Projects, Skills, Education, or Contact Details
Open `src/data/portfolio.ts` and edit `personalIdentity`, `educationEntries`, `skillGroups`, `projectsData`, `timelineData`, or `credentialsData`.

### Replacing the Generated Resume PDF with Your Official Signed PDF
Replace:
- `public/resume/Kasani_Manikanta_Resume.pdf`
Keep the exact filename so all download buttons in the Header, Hero, Connect section, Quick View, and `/resume` automatically serve your updated PDF.

### Attaching Official Certificate Scans or PDFs
1. Place verified certificate PDFs/images inside `public/certificates/` (for example `public/certificates/nptel-hci.pdf`).
2. Update the matching entry in `credentialsData` inside `src/data/portfolio.ts` from `fileStatus: "placeholder"` to `fileStatus: "available"` and link the file path.
