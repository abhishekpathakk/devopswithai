# Design

## Context

See `proposal.md` for motivation and Mobile Lighthouse 13.5.0 metrics (`https://www.devopswithai.in/about`: Performance `0.79`, LCP `5.1 s`).

Current codebase constraints:
- `src/components/MascotHero.jsx` renders `/assets/abhishek.png` (`527,875` bytes, `636x800`) directly via `<img src="/assets/abhishek.png" width="330" height="390" decoding="async" />` without `fetchPriority="high"`, `<picture>`, or `srcset`.
- `index.html` loads 7 Google Font families (`Caveat`, `DM Sans`, `Fraunces`, `IBM Plex Mono`, `Inter`, `JetBrains Mono`, `Space Grotesk`) with `media="print" onload="this.media='all'"`.
- `src/App.jsx` synchronously imports all 10 page modules, and `package.json` runs `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs` (so `renderToString` in `src/entry-server.jsx` must render route HTML synchronously or await lazy chunks).

## Goals / Non-Goals

**Goals:**
- Cut `/about` mobile LCP from `5.1 s` to `<= 2.5 s` by replacing the `528 KiB` PNG download with a responsive WebP/AVIF `<picture>` and `fetchpriority="high"` preload.
- Trim unused font families in `index.html` and reduce render-blocking CSS delay (`386 ms` on `/assets/index-*.css`).
- Reduce first-party unused JS (`react-vendor` / `motion-vendor`) and eliminate the `598 ms` mobile main-thread long task without breaking `scripts/prerender.mjs`.

**Non-Goals:**
- Changing visual layout, typography hierarchy, or dark/light theme styling.
- Modifying backend/API behavior or removing `framer-motion` animations globally.
- Addressing `chrome-extension://` noise reported in local browser Lighthouse runs or hosting-level HTTP security headers (CSP/HSTS/COOP), which belong to AWS Amplify/CloudFront config outside the SPA bundle.

## Decisions

1. **Pre-generated responsive WebP/AVIF assets + `<picture>` in `MascotHero.jsx`**
   - *Choice:* Generate `abhishek-360.webp`, `abhishek-636.webp` (and optional AVIF) in `public/assets/` and use `<picture>` with `type="image/webp"`, `srcSet`, `sizes="(max-width: 768px) 220px, 330px"`, `fetchPriority="high"`, and `decoding="sync"`.
   - *Alternative:* Runtime image CDN proxy — rejected because the site is statically hosted on AWS Amplify without an image transformation endpoint.

2. **Route-scoped `<link rel="preload">` in `scripts/prerender.mjs`**
   - *Choice:* Inject `<link rel="preload" as="image" href="/assets/abhishek-360.webp" imagesrcset="..." imagesizes="..." fetchpriority="high">` only into `/about/index.html` during prerendering rather than globally in `index.html`.
   - *Alternative:* Global preload in `index.html` — rejected because `/` and other routes do not render `MascotHero` above the fold and would waste mobile bandwidth.

3. **Font stylesheet trimming in `index.html`**
   - *Choice:* Audit `src/index.css` and component styles to keep only actively rendered Google Font families/weights in `index.html`, removing unused weights/families (`Caveat` / `Fraunces` / unused mono weights if unreferenced).

4. **SSG-safe code splitting & animation deferral**
   - *Choice:* Keep `vite.config.js` manual vendor chunks (`react-vendor`, `motion-vendor`, `icons-vendor`) and evaluate `LazyMotion` (`domAnimation`) from `framer-motion` plus route-level lazy loading only if `entry-server.jsx` continues to render full HTML synchronously (or use a static route map for SSR and `React.lazy` for client hydration).
   - *Alternative:* Naive `React.lazy` in `App.jsx` — rejected because `renderToString` in `scripts/prerender.mjs` would emit Suspense fallbacks instead of page HTML unless handled carefully.

## Risks / Trade-offs

- [Lazy-loading routes breaks `scripts/prerender.mjs` `renderToString` output] → Keep synchronous imports in `entry-server.jsx` or verify `dist/*/index.html` contains full route content after `npm run build`.
- [Removing a font family alters a subpage or badge style] → Grep all `font-family` declarations across `src/` before removing any family from `index.html`.
- [Aggressive WebP compression degrades monochrome portrait edges] → Visually inspect `MascotHero` in mobile viewport (`375x812`) at quality `80–85` before finalizing.
