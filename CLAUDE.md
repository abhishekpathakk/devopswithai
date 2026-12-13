# CLAUDE.md — DevOpsWithAI

## Project Overview
React + Vite + SSG (`scripts/prerender.mjs`) site for **devopswithai.in**, hosted on AWS Amplify.

## Commands
- `npm run lint` — ESLint check (`eslint .`).
- `npm test` — Node test runner (`node --test tests/*.test.mjs`).
- `npm run build` — Client build, SSR build (`src/entry-server.jsx`), and SSG prerender (18 routes + `404.html` + `sitemap.xml`).
- `npm run deploy` — Runs `lint`, `build`, and deploys `dist/` to AWS Amplify (`scripts/deploy-amplify.mjs`).

## Deployment (AWS Amplify)
- App ID: `ddyd5lw40rjro` | Branch: `main` | Region: `us-east-1`
- `enableBranchAutoBuild` is `false`: pushing to GitHub alone does **not** deploy. Always run `npm run deploy` (or `create-deployment` → `PUT` zip → `start-deployment`) after pushing.

## UI & Content Conventions
- Follow `.agents/skills/rich-frontend-craft/SKILL.md` for typography, spacing, and visual hierarchy.
- Keep the desktop navbar on a **single horizontal row** (no multi-line link wrapping or stacked account icons).
- Verify both **dark** and **light** themes (`[data-theme="light"]`) and **375px mobile** (zero horizontal overflow).
- Use realistic enterprise company names (e.g., TCS, Accenture, Wipro) for training/portal examples.
