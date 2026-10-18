# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Personal developer portfolio with a cinematic automotive-editorial art direction ("PRECISION / MOTION / ENGINEERING", reference: nickho-motorsports.nl). Built in phases; the user approves each phase before the next starts. Done: Phase 1 (foundation + design system), Phase 2 (header/navigation + hero), Phase 3 (`#work` project showcase), Phase 4 (About, experience timeline, toolkit, `#contact`, site footer), Phase 5 (CSS-only motion pass), Phase 6 (QA audit). Release blocker: `site.url` is still localhost, so `og:url` points there; set the real domain before deploying. Do not deploy without approval.

Project content lives in `src/content/projects.ts` and was verified against the source repos (`C:\Projects\Team Efficiency measure`, `C:\Projects\Importantshit` = car recognition, `C:\Projects\AME`). Re-verify there before changing any claim. The car project is at Phase 0 (no model yet) — never imply a working model. AME is internship work: never show NPCIL code, screenshots, data or infrastructure, and never link its (private) repo.

Do not invent professional content (projects, bio, employers, metrics). Placeholders live in `src/content/site.ts` and are marked TODO. Identity and links (name, email, GitHub, LinkedIn) are confirmed by Soham in `site.ts`. `resumeUrl` is unset; setting it adds Resume to the nav and contact links and swaps the hero's secondary CTA to Resume. About/timeline/skills copy lives in `src/content/profile.ts`: every skill must be used in a project on the site (no Figma until there is design work to show), and the NPCIL internship (6 Jul – 4 Dec 2026, IT Dept, Software Development Section) is listed as "Intern" with no invented job title.

## Commands

```bash
npm run dev        # dev server at http://localhost:3000
npm run lint       # eslint (flat config, next core-web-vitals + typescript)
npm run typecheck  # next typegen && tsc --noEmit (typegen needed for global LayoutProps/PageProps types)
npm run build      # production build
```

No test runner is set up.

**npm install gotcha:** the user's global `~/.npmrc` sets `allow-scripts=...`, which npm 11.17 rejects in project installs (`EALLOWSCRIPTS`). Clear it for the command: PowerShell `$env:npm_config_allow_scripts=''; npm install <pkg>`.

## Stack

Next.js 16 (App Router, Turbopack, `cacheComponents` + `partialPrefetching` enabled in `next.config.ts`), React 19, TypeScript strict + `noUncheckedIndexedAccess`, Tailwind CSS v4 (CSS-first, no `tailwind.config`), lucide-react. Animation libraries (GSAP, Three.js, Lenis, etc.) were deliberately excluded — only add one when a later phase justifies it.

## Architecture

- `src/app/globals.css` is the single source of design tokens, declared in `@theme` so Tailwind generates utilities from them: colors (`bg-surface`, `text-fg-muted`, `border-line`, `text-steel`), fluid type (`text-display`, `text-h1`…`text-label`, each with paired line-height/tracking), spacing (`px-gutter`, `py-section`), widths (`max-w-measure|content|wide`), radii, easings (`ease-out-expo`). Add new tokens there rather than hard-coding values.
  - Durations have no Tailwind namespace: use `duration-(--duration-base)`, not `duration-base`.
  - Use `max-w-measure` for text width — `max-w-prose` is Tailwind's built-in 65ch, not a token.
  - Custom utilities `font-display-condensed` / `font-display-wide` set Archivo's `wdth` axis.
- Fonts load via `next/font/google` in `src/app/layout.tsx` (Archivo display, Geist sans, Geist Mono labels) and are exposed as CSS variables that the `@theme inline` block maps to `font-display` / `font-sans` / `font-mono`.
- `layout.tsx` also owns metadata (built from `site.ts`), `viewport.themeColor`, the skip link, and `<main id="main">` — pages should not render their own `<main>`.
- `src/components/container.tsx` — polymorphic width wrapper (`as`, `size`) applying the gutter; use it for horizontal layout instead of repeating `mx-auto px-gutter max-w-*`.
- `site-header.tsx` (server, rendered in `layout.tsx`, absolutely positioned over the hero) + `mobile-menu.tsx` (the only client component). The mobile menu is a native modal `<dialog>` — Escape, focus trap, inert background and focus return come from the browser; `html:has(dialog[open])` locks scroll. Nav links come from `site.nav`.
- `hero.tsx` — static-imported `src/assets/hero-car.jpg` with `fill` + `preload` (Next 16 replaced `priority` with `preload`). The image fades into the background with CSS masks (`mask-t-from-*`), not gradient overlay divs — overlays left a visible seam at fractional pixel offsets. The image box has a `vw`-based min-height so the car never slides under the headline on short viewports.
- `components/work/` — `work-section.tsx` holds the section intro and one deliberately different layout per project (screenshot-led, full-bleed image, typographic table); `project-parts.tsx` has the shared rule/title/stack/links and the native-`<details>` case study. Don't collapse the three layouts into one card component.
- `profile.tsx` (About, Experience, Skills sections), `contact.tsx`, and `site-footer.tsx` (rendered in `layout.tsx` after `<main>`).
- Image licenses are recorded in `src/assets/CREDITS.md`; add an entry for every new asset. The `tem-*.png` screenshots come from the Team Efficiency app's demo mode (`python scripts/run_demo.py` in that repo, seeded sample data).

## Design rules

Dark only (`color-scheme: dark`). Deep charcoal/graphite surfaces, warm off-white text, restrained silver-gray accents. Sharp corners (2–4px), thin dividers, large type, generous negative space. Avoid gradients, neon, glassmorphism, and generic rounded cards. Text tokens are checked for WCAG AA on `bg` and `surface-raised`; recheck contrast when adding colors. Global `:focus-visible` and `prefers-reduced-motion` handling lives in `globals.css` base layer — keep any new motion compatible with it.

## Motion

All motion is CSS — no animation library, by decision (Phase 5 audit). Keep it that way unless an effect genuinely needs coordinated JS timelines.

- Time-based keyframes are tokens in `@theme` (`animate-settle`, `animate-rise`, `animate-draw`). Hero copy uses `rise`, which starts at 0.35 opacity — never animate essential text from fully invisible.
- Scroll-driven effects (`.rule-draw`, `.reveal-plate`, `.drift`) and the animated `<details>` (`::details-content` + `interpolate-size`) live in the gated block at the bottom of `globals.css`: `prefers-reduced-motion: no-preference` **and** `@supports`. The global reduced-motion reset only shortens time-based animations; it does not stop scroll timelines or `::details-content`, so new effects of those kinds must go inside that gate.
- A `view()` timeline binds to the nearest scroll container, and `overflow: hidden` creates one. Wrappers around animated images must use `overflow-clip`, or the animation finishes instantly.
- Only images and hairlines animate on scroll; text is never hidden behind a scroll trigger.
- Arrow nudges pair `group-hover:` with `group-focus-visible:` so keyboard users get the same feedback.
- The mobile dialog fades out via `transition-discrete` on `display`/`overlay`; its links stagger with `@starting-style` and a `--stagger` custom property.

## Responsive gotchas (found in Phase 6 QA)

- Test down to **320px**. `text-display` has a viewport-relative floor below ~390px because unbreakable words ("INTERFACES,") otherwise force single-column grids wider than the screen; the hero's `overflow-hidden` then silently clips the content instead of scrolling, so a page-overflow check alone won't catch it.
- Grid items default to `min-width: auto`; anything with a wide minimum (tables) needs `min-w-0` on its grid column.
- Site icon is `src/app/icon.svg` (Next file convention). Don't re-add the stock `favicon.ico`.
