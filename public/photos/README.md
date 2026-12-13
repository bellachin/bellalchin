# Photos

Add your photos here. The site picks them up on the next push; no code changes needed for the lanyard.

## Lanyard card (home page hero)

- File: `lanyard.jpg` in this folder (`public/photos/lanyard.jpg`)
- Portrait, 3:4, at least 900 × 1200 px, under 400 KB (JPG or WebP; https://squoosh.app works)
- Until it exists, the card shows `placeholder-lanyard.svg`.

## About Me carousel

1. Put photos in `public/photos/gallery/` named `01.jpg`, `02.jpg`, … (at least 1200 px on the long side, under 400 KB each).
2. Add one line per photo to the `gallery` list in `src/data/about.js`:

   ```js
   { src: 'photos/gallery/01.jpg', caption: 'Boston, fall 2025', alt: 'Bella on the Charles River' },
   ```

3. Commit and push to `main`. GitHub Pages rebuilds in about 2 minutes.
