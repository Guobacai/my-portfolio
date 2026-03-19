# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start development server (Vite)
npm run build      # Production build
npm run preview    # Preview production build on port 8080
```

No test or lint scripts are configured.

## Project Description

Personal portfolio website for Momo Long, a Full Stack Software Engineer.

## Architecture

Personal portfolio website built with **Vue 3** (Composition API) + **Vite** + **AWS Amplify** + **Tailwind CSS 4**.

### Design System

The site uses a custom blue color palette defined as CSS variables in `src/style.css`:
- `--blue-50` through `--blue-900` — primary color scale
- `--text-dark`, `--text-mid`, `--text-light` — text hierarchy
- `--border`, `--shadow`, `--shadow-lg` — surface effects
- Fonts: **DM Serif Display** (headings), **DM Sans** (body), **JetBrains Mono** (code/labels)

### Routing

Single-page application — all content is on the home page with anchor navigation:

- `/` → `Home.vue` — full single-page portfolio (hero, experience, projects, skills, contact)
- All other paths redirect to `/`

### Component Hierarchy

`App.vue` is a thin wrapper that renders `<Navigation>` and `<router-view>`.

`Navigation.vue` is a fixed top nav with scroll-based shadow. It links to anchor sections on the home page (`#experience`, `#projects`, `#skills`, `#contact`).

`Home.vue` is the main portfolio page with sections:
- `#hero` — name, title, CTA buttons, animated avatar ring (loads avatar from S3)
- `#experience` — vertical timeline of work history
- `#projects` — card grid of featured projects
- `#skills` — skill bars + tools pills
- `#contact` — dark CTA section with contact links
- `<footer>` — copyright

Scroll animations are driven by `IntersectionObserver` in `Home.vue`'s `onMounted`.

### Styling

- **Tailwind CSS 4** — PostCSS plugin `@tailwindcss/postcss` configured in `postcss.config.js`, imported in `src/style.css` with `@import "tailwindcss"`
- CSS variables defined in `src/style.css` `@layer base` block
- Component-scoped CSS in each `.vue` file for complex effects (animations, pseudo-elements, gradients)

### AWS Amplify

Initialized in `main.js` via `src/aws-exports.js`.

- **Auth**: AWS Cognito (us-east-1), email-based login
- **Storage**: S3 bucket `momo-family-website-storage-ae49f9a1180009-staging` — avatar image loaded from public S3 in `Home.vue` (`selfy-full-size.jpeg`)

Backend configuration lives in `amplify/backend/`. No GraphQL or REST API is active.

### Unused / Legacy Files

The following files are no longer used by the main app but remain in the repo:
- `src/pages/CareerLife.vue` — replaced by the `#experience` section in `Home.vue`
- `src/pages/Projects.vue` — replaced by the `#projects` section in `Home.vue`
- `src/components/TimelineItem.vue`, `Card.vue`, `BaseList.vue` — no longer imported
