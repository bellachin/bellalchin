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

**Vercel** (recommended): import the repo; Vercel detects Vite. `vercel.json` sends `/about` and other routes to the app.

**GitHub Pages** (optional): `.github/workflows/deploy.yml` builds with `BASE=/bellalchin/` and deploys on push to `main`.
To use it, go to Settings → Pages and set Source to **GitHub Actions**. Delete the workflow if you only use Vercel.
