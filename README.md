# Magic — a website for impossible ideas

An animated, single-page showcase for the **Magic programming language** and
**a4d**, the 3D modeling CLI written in pure Magic.

![Magic website preview](public/brand/magic-banner.png)

The site is built with **SolidJS**, **Material UI for Solid (`@suid/material`)**,
**Anime.js**, **Lenis** smooth scrolling and **Magic UI-inspired** primitives
(Aurora backgrounds, starfields, spotlight cards, border beams, orbit chips,
number tickers, marquee, meteors and a scroll-driven page-transition curtain).
It is a static bundle — no server, no runtime service, no backend.

**Live site:** https://djjty.github.io/magic-web/

## Preview

| Overture | a4d case study |
| --- | --- |
| ![Magic hero](docs/screenshots/hero.png) | ![a4d elephant viewer](docs/screenshots/a4d.png) |

More captures: [Spellbook code lab](docs/screenshots/spellbook.png) ·
[Install section](docs/screenshots/install.png) ·
[mobile hero](docs/screenshots/mobile-hero.png)

## What is inside

- **Overture** — a cinematic hero with the Magic mark, orbiting language
  features, animated gradient wordmark and a scroll invitation.
- **The Language** — a bento grid covering ownership, JIT + AOT execution, full
  width numerics, structured concurrency, mago packages and tooling.
- **The Spellbook** — three interactive, highlighted Magic snippets
  (`Hello`, `Ownership`, `Concurrency`). Press **Run preview** to replay the real
  v0.5.0 compiler output in the terminal; tabs swap code with an Anime.js line
  reveal. This is a browser preview — there is no compiler in the bundle.
- **The Craft** — the `hello.magic` → `magic build` → native `.exe` pipeline with
  an animated beam and measured artifacts.
- **a4d case study** — the real `elephant.glb` in a draggable, auto-rotating
  3D viewer (`@google/model-viewer`, loaded lazily), Material UI auto-rotate
  switch, animated counters for 39 primitives / 27,494 vertices / 48,408
  triangles / 11 materials / 1.25 MB GLB / 234 KB executable, an a3d → a4d
  size comparison, a real recipe excerpt and build commands. If WebGL is not
  available, the viewer falls back to the rendered elephant preview.
- **Install** — Windows installer, VS Code extension (Marketplace + VSIX), source
  steps, copy-to-clipboard commands, docs and language chip.
- **Scroll transitions** — Lenis inertial scrolling, a full-viewport starlit
  curtain driven by Anime.js when the active chapter changes, a chapter rail,
  top scroll-progress line, scroll-reveal choreography, and a reduced-motion
  path that turns animation off cleanly.

## Stack

| Layer | Choice |
|---|---|
| Framework | SolidJS 1.9 + Vite 8 |
| Components | `@suid/material` (Material UI for Solid) with a custom dark theme |
| Motion | Anime.js 5 + CSS keyframes + Lenis |
| Styling | Tailwind CSS 4 + hand-crafted brand CSS |
| Type | Syne, Manrope, Instrument Serif, JetBrains Mono (self-hosted via `@fontsource`) |
| 3D | `@google/model-viewer` 4 (dynamic import) |
| i18n | tiny reactive dictionary provider in [`src/i18n`](src/i18n) |
| Hosting | GitHub Pages via GitHub Actions |

## Run locally

Requirements: **Node.js 22+** and **pnpm 10.16**.

```bash
pnpm install
pnpm dev        # http://127.0.0.1:5173
pnpm build      # static bundle in dist/
pnpm preview    # http://127.0.0.1:4173
pnpm check      # production build + bundle/content sanity checks
```

## i18n

All user-facing copy lives in [`src/i18n/en.js`](src/i18n/en.js), read through
the reactive `<I18nProvider>` / `useI18n()` layer in
[`src/i18n/index.jsx`](src/i18n/index.jsx). Only **English** ships today. To add a
locale: copy `en.js`, translate it, register it in `dictionaries` and `LOCALES`.
The page sets `<html lang>` from the locale meta.

## Structure

```text
magic-web/
  src/
    App.jsx                 chapter observer, Lenis, scroll progress, page veil
    main.jsx                entry, fonts and styles
    i18n/                   English dictionary + reactive i18n provider
    lib/                    assets, syntax highlighter, scroll, motion helpers
    components/             Nav, Hero, Marquee, Language, Spellbook, Craft, A4D,
                            Install, Footer, InstallDialog, MagicCard, SceneRail,
                            Background, icons, Counter and SectionHeader
    styles/global.css        design tokens, Magic UI-inspired effects, responsive
  public/brand/             Magic logo + banner assets
  public/a4d/               elephant.glb, preview, recipe and report
  scripts/check-dist.mjs    CI/dist guard (required files, GLB header, content)
  docs/screenshots/         captures of the built site
  .github/workflows/deploy.yml
```

The site uses `base: './'` in [vite.config.js](vite.config.js), so the same
build works from a project page (`/<repo>/`) or a custom domain without editing
URLs.

## Deploy to GitHub Pages

1. Create a GitHub repository for this folder (for example
   `djjty/magic-web`) and push the code to `main` or `master`.
2. In the repository: **Settings → Pages → Build and deployment → Source =
   GitHub Actions**.
3. The [`Deploy website to GitHub Pages`](.github/workflows/deploy.yml) workflow
   installs with `pnpm install --frozen-lockfile`, runs `pnpm check`, uploads
   `dist/` with `actions/upload-pages-artifact@v3`, and deploys with
   `actions/deploy-pages@v4`.
4. Every push to `main`/`master` (or a manual `workflow_dispatch`) redeploys the
   site. The live site is **https://djjty.github.io/magic-web/**.
5. For a custom domain, add it under Pages and commit a `public/CNAME`; the
   relative base keeps working.

If this folder is not a repository yet, the first publish looks like this
(replace the repository URL with your own):

```bash
git init -b main
git add .
git commit -m "Launch the Magic website"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Repository links in the copy point to `https://github.com/djjty/magic`, the
installer and `magic-0.5.0.vsix` use the `releases/latest/download/` URLs, and
the VS Code extension ID is `magic-lang.magic-language`
([Marketplace page](https://marketplace.visualstudio.com/items?itemName=magic-lang.magic-language)).

## Assets

The logo, banner and elephant come from the main Magic repository:
`D:\Adoing\magic\assets` and `D:\Adoing\magic\examples\a4d\models`. The elephant
preview is a development render; the 3D scene is generated from the real
`elephant.glb` exported by a4d. All artwork and code in this site are covered
by the [MIT License](LICENSE).
