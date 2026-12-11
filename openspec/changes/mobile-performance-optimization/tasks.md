# Tasks

## 1. Responsive Hero Image & LCP Preload

- [x] 1.1 Generate responsive WebP variants (`abhishek-360.webp`, `abhishek-636.webp`) from `public/assets/abhishek.png` and verify each WebP asset is `<= 100 KiB` with `ls -lh public/assets/`.
- [x] 1.2 Update `src/components/MascotHero.jsx` to wrap the portrait in `<picture>` with WebP `srcSet`/`sizes`, `fetchPriority="high"`, and `decoding="sync"`, and verify `/about` renders the portrait cleanly at `375x812` and `1440x900`.
- [x] 1.3 Update `scripts/prerender.mjs` to inject `<link rel="preload" as="image" ... fetchpriority="high">` into `/about/index.html` only, and verify the tag appears in `dist/about/index.html` and not in `dist/index.html` after `npm run build`.

## 2. Font & Critical CSS Optimization

- [x] 2.1 Audit all `font-family` declarations across `src/` and remove unused Google Font families/weights from `index.html`; verify typography rendering on `/`, `/about`, and `/student-portal` matches the design system.
- [x] 2.2 Reduce render-blocking impact of `/assets/index-*.css` (`386 ms` in mobile Lighthouse) by auditing unused rules or inlining critical above-the-fold styles, and verify `npm run build` succeeds with zero visual regressions.

## 3. SSG-Safe Bundle & Main-Thread Optimization

- [x] 3.1 Evaluate `LazyMotion` (`domAnimation`) and SSG-compatible route code splitting across `src/App.jsx` and `src/entry-server.jsx` to reduce unused vendor JS (`react-vendor` / `motion-vendor`) and eliminate the `598 ms` mobile long task; verify `npm run build` prerenders full HTML for all routes in `dist/`.
- [x] 3.2 Run `npm run lint`, `npm run build`, and a Mobile Lighthouse audit against local preview (`http://127.0.0.1:4173/about`) to confirm LCP `<= 2.5 s` and Performance `>= 0.90`.
