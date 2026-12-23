# Atharva Litake — Portfolio

Personal portfolio built with **Vue 3**, **Vite** and **TypeScript**. Dark, single-page, no UI library.

## Run it

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes the static site to dist/
npm run preview    # serves dist/ locally
```

`dist/` uses relative paths, so it can be hosted from any folder or static host (GitHub Pages, Netlify, Azure Static Web Apps).

## Updating content

Almost every change is in **`src/data/profile.ts`**: summary, location, roles you're open to, jobs, project tiles, skills and achievements. Wrap text in `**double asterisks**` to make it bold.

- **Years of experience** is calculated from `fullTimeStart`, so it stays current on its own.
- **Job dates** are ISO months (`"2025-07"`). Leave `end` out for your current role.
- The **MetricOps chart** and **EE360 region bars** are illustrative shapes, labelled as such on the page.

## Structure

```
index.html                 Vite entry point (fonts, meta tags, #app mount)
public/favicon.svg
src/
  main.ts                  creates the app and loads global styles
  App.vue                  page shell: nav, sections, footer
  data/profile.ts          all content
  types/profile.ts         types for the content (Job, Metric, SkillGroup…)
  constants/icons.ts       SVG icon set
  utils/
    dates.ts               month formatting and "time since" calculation
    motion.ts              prefers-reduced-motion check
  styles/main.css          colour tokens, base styles, shared classes
  components/
    layout/                AppNav, SiteFooter
    sections/              Hero, Experience, Skills, Education, Contact
    hero/                  FactsRow, BentoGrid
      tiles/               one component per project tile
    ui/                    AppIcon, CountUp, RichText, SectionHeader
```

Imports use the `@/` alias for `src/` (set in `vite.config.ts` and `tsconfig.json`).
