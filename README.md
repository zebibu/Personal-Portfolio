# zebibub.com — Portfolio of Zebibu Alemayew Beyene

Personal portfolio of a full-stack software developer. Built with React, TypeScript and Tailwind CSS. Every route is prerendered to static HTML, so the site is fast and SEO-friendly and can be hosted on any static host.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 19 + TypeScript, Vite |
| Routing | React Router (prerendered to static HTML per route) |
| Styling | Tailwind CSS v4, design tokens in `src/styles/global.css` |
| Motion | Motion (Framer Motion), Lenis smooth scrolling, CSS split-text |
| Fonts | Geist / Geist Mono (self-hosted via Fontsource) |
| Charts | Custom lightweight SVG components (no chart library) |

## Getting started

```bash
npm install
npm run dev        # local dev server on http://localhost:5173
npm run build      # type-check, build, prerender every route into dist/
npm run preview    # serve the production build
```

## Editing content

All content is data-driven. You never need to touch components to update the site.

| What | File |
| --- | --- |
| Name, title, email, phone, socials, bio, languages, availability badge | `src/data/profile.ts` |
| Skills (grouped) and hero marquee | `src/data/skills.ts` |
| Experience, education, awards | `src/data/experience.ts` |
| The 8 product case studies | `src/data/projects.ts` |
| Earlier real projects (Amazon / Netflix clones, Evangadi Forum) | `src/data/earlier-work.ts` |
| CV PDF | `public/cv/zebibu-beyene-cv.pdf` |
| Portrait / project images | `public/images/` |
| Social share image | `public/og-image.jpg` (1200×630) |

- **Availability badge:** set `profile.availability.show = true` only when it's accurate.
- **Project links:** add `links.github` or `links.live` to any project and the buttons appear automatically.
- **New experience entry:** copy an object in `timeline` (an example is in the file's header comment).

## Contact form

The form validates input and has a honeypot for spam bots. It submits to a Formspree-compatible endpoint:

1. Create a form at a service such as [Formspree](https://formspree.io) (free tier available).
2. Set the environment variable `VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id` in your host's settings, or in a local `.env` file (see `.env.example`).
3. Rebuild and deploy.

Without the variable, the form opens the visitor's email app with the message pre-filled, so it is never a dead end.

## Project structure

```
src/
  components/
    charts/      SVG charts (area, bar, donut, ring, sparkline)
    hero/        Hero, interactive particle field, parallax product collage
    layout/      Navbar, footer, scroll progress
    previews/    The 8 interactive product UIs (NexusERP, ClientFlow, …)
    sections/    About, Projects, Skills, Experience, Contact
    ui/          Magnetic button, reveals, split text, device frames, icons
  data/          All editable content
  lib/           SEO helpers, smooth scroll, hooks
  pages/         Home, CaseStudy, NotFound
scripts/
  prerender.mjs  Renders each route to static HTML with per-page meta + sitemap
```

## Deployment

The build output is a static folder: `dist/`.

- **Vercel:** import the repo; `vercel.json` already sets the build command and output directory.
- **Netlify:** import the repo; `netlify.toml` already sets the build command and output directory.
- **Any static host:** run `npm run build` and upload `dist/`. Each route exists both as `route/index.html` and as `route.html`, and `404.html` is included.

> If your host was previously configured to publish the old `html/` folder, update it to build with `npm run build` and publish `dist/`.

## Quality checks performed

- Lighthouse (production build): desktop 100 / 100 / 100 / 100; mobile 93 performance, 100 accessibility, best practices and SEO.
- axe-core: no WCAG 2 A/AA violations on the home page or case-study pages.
- Respects `prefers-reduced-motion` (smooth scrolling, parallax and the particle animation are disabled).
- Full keyboard navigation, skip link, visible focus states, semantic landmarks.
