# Spec Delta

## Purpose

Defines mobile Largest Contentful Paint (LCP), responsive next-generation image delivery, font/CSS critical-path loading, and SSG-compatible bundle delivery requirements for `devopswithai.in`.

## ADDED Requirements

### Requirement: Responsive next-gen hero portrait delivery
The system SHALL serve the hero portrait in modern compressed formats (WebP/AVIF) with responsive dimensions matching mobile and desktop viewports, retaining a PNG fallback for legacy browsers.

#### Scenario: Mobile viewport requests hero portrait
- **WHEN** a mobile browser loads the `/about` route at a `375px`–`430px` viewport width
- **THEN** the browser receives a responsive WebP or AVIF portrait asset sized for the mobile display box (`<= 100 KiB` transfer size) instead of the `528 KiB` PNG fallback

### Requirement: High-priority LCP image discovery
The system MUST expose the `/about` LCP portrait with `fetchpriority="high"` in both the rendered markup and a route-scoped `<link rel="preload" as="image">` in the static HTML `<head>`.

#### Scenario: Initial HTML document is parsed on `/about`
- **WHEN** the browser or Lighthouse parses the prerendered `/about/index.html` document
- **THEN** the `<head>` contains a preload link with `fetchpriority="high"` for the responsive hero portrait and the rendered `<img>` element carries `fetchpriority="high"` without `loading="lazy"`

### Requirement: Lean font and render-blocking CSS delivery
The system SHALL request only active typography families from Google Fonts and minimize render-blocking stylesheet delay on initial mobile paint.

#### Scenario: Stylesheets and fonts load on mobile
- **WHEN** a mobile client performs a cold navigation to any site route
- **THEN** unused Google Font families are excluded from the font stylesheet request and initial First Contentful Paint is not delayed by unused font weights or non-critical CSS

### Requirement: SSG-safe bundle size and main-thread budget
The system SHALL preserve full static HTML prerendering for all public routes while reducing unused first-party JavaScript and avoiding main-thread long tasks during initial mobile load.

#### Scenario: Production build and mobile Lighthouse audit run
- **WHEN** the production SSG build runs and Mobile Lighthouse audits `/about`
- **THEN** all public routes remain prerendered with zero hydration mismatches and Mobile Lighthouse Performance improves from `0.79` toward `>= 0.90` with LCP `<= 2.5 s`
