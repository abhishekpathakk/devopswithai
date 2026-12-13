---
name: rich-frontend-craft
description: 'Design rules for DevOpsWithAI.in: a real engineer''s site, not a terminal. Plain words, the founder''s photo and real proof up front; Fraunces + DM Sans; monospace only for real code. Use for any UI or copy change on this site, together with the frontend-design skill.'
---

# DevOpsWithAI.in design rules

The site sells one person's engineering judgment to two audiences: companies hiring a
DevOps/cloud engineer, and students (and their parents) choosing a training program.
Neither should feel they landed in a command shell. It should read like the site of a
senior engineer who builds things that work.

Read `.agents/skills/frontend-design/SKILL.md` as well; these rules apply it to this site.

## Identity
- Lead with the person and real proof: Abhishek's portrait (`/assets/abhishek-636.webp`),
  his name, what he does, for whom, and facts that can be checked (8+ years; retail,
  logistics and automotive platforms; LinkedIn). The portrait is the one memorable element;
  keep everything around it quiet.
- Dark, warm, monochrome: background `#0d0d0c`, text `#ece9e2`, muted text at 60–75% of
  that. No bright accent colour, no glows, no gradients as decoration.

## Typography
- Display and headings: Fraunces (`var(--font-display)`), sentence case, `text-wrap: balance`.
- Body: DM Sans (`var(--font-main)`), lines under ~70 characters.
- Monospace (`var(--font-mono)`) only for actual code, commands or terminal output, e.g.
  inside the student portal's K8s lab. Never for section labels, tags or numbers.

## Do not add (they read as AI-generated or as a shell)
- Eyebrow labels above headings, especially `01 // SECTION NAME`, ALL-CAPS tracked labels,
  or `A · B · C` meta strings.
- Fake terminal/console windows (traffic-light dots, `~/engineering-console`) outside real
  terminal features; particle or "neural" backgrounds; blueprint grid textures.
- Three-up icon-in-a-circle card grids; checkmark "outcome" pills; hover-lift on every card.
- Slogan triads ("Build faster. Modernize smarter. Engineer better."), hype words (elite,
  extremely advanced, massive packages, 100%), and arrows appended to button text.
- Invented numbers, counters, testimonials or placements. Every claim must be true and
  consistent across pages (no "10–50 LPA" next to placements of 5–8 LPA).

## Copy
- First person for Abhishek ("I build…"), plain verbs, sentence case.
- Buttons say what happens: "Book a call", "Enroll in industrial training".
- Use realistic enterprise names (TCS, Accenture, Wipro) only where they are true examples.

## Checks before shipping
- Desktop navbar stays on one row.
- 375px mobile: no horizontal overflow; the hero stacks portrait first.
- Routes stay the same (`/about`, `/industrial-training`, `/services/:serviceId`,
  `/modernization-lab`, `/student-portal`).
