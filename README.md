# Bella Chin · portfolio

Two pages: the portfolio (`/`) and About Me (`/about`). Built with Vite + React, with interactive pieces from [React Bits](https://github.com/DavidHDev/react-bits) (see `src/components/bits/LICENSE.md`).

## Run it

```bash
npm install
npm run dev
```

## Edit content

| What | Where |
| --- | --- |
| Résumé content (experience, projects, skills, contact links) | `src/data/site.js` |
| Hero intro lines | `intro` in `src/data/site.js` |
| About Me intro, songs, photos, graduation date | `src/data/about.js` |
| Photos | `public/photos/` (see `public/photos/README.md`) |

Search the code for `TODO(photo)` to find every photo spot.

## Songs

Each song in `src/data/about.js` takes a Spotify track link. Songs play through Spotify's embed player: a 30-second preview, or the full track for visitors logged in to Spotify.

## Deploy

Pushing to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
One-time setup: in the repo on GitHub, go to Settings → Pages and set Source to **GitHub Actions**.
The site is served at `https://bellachin.github.io/bellalchin/`. For a custom domain, build with `BASE=/`.
