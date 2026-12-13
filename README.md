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

Deployed on Vercel, which detects Vite and builds on every push. `vercel.json` sends `/about` and other routes to the app.

## Files to drop in

| File | What it does |
| --- | --- |
| `public/photos/lanyard.jpg` | Photo on the lanyard card (portrait 3:4, about 900 × 1200, under 400 KB). |
| `public/resume.pdf` | Adds a "Download my resume" button to Education once it exists. |
| Phone in `src/data/site.js` | Set the `phone` contact's `href` to `tel:+1…` to add it to the Let's Talk loop. |
