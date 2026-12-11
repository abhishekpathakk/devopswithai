# Proposal

## Why

The mobile Lighthouse 13.5.0 audit for `https://www.devopswithai.in/about` scores `0.79` on Performance (while Accessibility, Best Practices, SEO, and Agentic Browsing all score `1.0`) primarily due to a `5.1 s` Largest Contentful Paint (LCP). Eliminating the unoptimized `528 KiB` hero portrait, missing LCP priority hints, render-blocking CSS delay, and excess font/JS payload will bring mobile LCP into the good threshold (`<= 2.5 s`) and improve overall mobile responsiveness.

## What Changes

- Convert `public/assets/abhishek.png` (`527,875` bytes, `636x800`) into responsive WebP/AVIF variants sized for mobile (`175x220` / `330x390` `1x` and `2x`) with PNG fallback.
- Update `src/components/MascotHero.jsx` to render `<picture>` with responsive `srcset`/`sizes`, `fetchPriority="high"`, and eager decoding for the above-the-fold LCP portrait.
- Add route-aware `<link rel="preload" as="image" fetchpriority="high">` injection for `/about` during SSG prerendering (`scripts/prerender.mjs`) and/or `index.html`.
- Trim unused Google Font families in `index.html` (retaining only active typography families) and reduce render-blocking CSS impact (`386 ms` on `/assets/index-*.css`).
- Evaluate route-level code splitting in `src/App.jsx` (preserving `scripts/prerender.mjs` SSG output) to trim unused first-party vendor JS (`react-vendor` / `motion-vendor`) and reduce the `598 ms` main-thread long task on mobile.

## Capabilities

### New Capabilities
- `mobile-lcp-delivery`: Responsive next-gen image delivery, `fetchpriority="high"` LCP discovery, critical font/CSS loading, and SSG-compatible bundle splitting for mobile routes.

### Modified Capabilities
<!-- None: no existing specs exist in openspec/specs/ yet. -->

## Impact

- Affected files: `public/assets/abhishek.png` (new `.webp`/`.avif` variants), `src/components/MascotHero.jsx`, `index.html`, `src/App.jsx`, `src/index.css`, `scripts/prerender.mjs`, `vite.config.js`.
- External dependencies: Image conversion tooling (`sharp` / `cwebp` / `sips` at build or asset-prep time); no runtime backend or API changes.
