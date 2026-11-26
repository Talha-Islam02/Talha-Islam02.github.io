# Talha Islam — Architect portfolio

A responsive, static portfolio with a black, bright emerald (`#2EF2A0`), grey, and white palette. No runtime dependencies or framework installation required.

## Local preview

From this directory:

```sh
npm run build
npm run check
npm run dev
```

Open http://localhost:4173.

## Editing

- `src/index.html`: homepage template. Edit this file, then rebuild.
- `dist/index.html`: generated homepage with all seven complete project profiles.
- `dist/resume/index.html`: generated resume page with print and PDF download.
- `dist/assets/style.css`: design system, colors, responsive layouts, and effects.
- `dist/assets/two-page.css`: homepage project details, resume, and print styles.
- `dist/assets/compact.css`: concise homepage overview and expandable project cards.
- `dist/assets/app.js`: navigation, scroll effects, and keyboard-accessible architecture tabs.
- `dist/assets/projects.js`: all seven project profiles. Run `npm run build` after editing.
- `dist/assets/Talha-Islam-Resume.pdf`: downloadable resume.
- `scripts/build.mjs`: two-page generation, canonical origin, sitemap, legacy route redirects, and fallback page.

There are two main pages: the homepage (`/`) and resume (`/resume/`), plus a utility 404 page. All project context, contributions, conceptual workflows, outcomes, and expandable engineering notes live on the homepage and work without JavaScript. Project anchors support direct links, and `_redirects` maps old project routes to them on hosts that support this file. UI animation respects reduced-motion preferences. The site has no analytics, contact-form backend, or third-party application dependencies.

The portfolio is hosted at https://talha-islam02.github.io/ using GitHub Pages. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds, checks, and deploys `dist/` after pushes to `main`. No packages need to be installed. The repository is public.

To deploy on another static host, upload `dist/` and update the origin in `scripts/build.mjs` and `src/index.html` before rebuilding.

Project content comes from the supplied resume and public GitHub profile. Architecture diagrams are conceptual representations; proprietary code and customer data are not included. Resume metrics describe the relevant workflow and are not claims of sole product ownership.
