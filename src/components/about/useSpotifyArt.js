import { useEffect, useState } from 'react';

const cache = new Map();

// Fetches album art from Spotify's public oEmbed endpoint (no login). Returns null until loaded or if it fails.
export function useSpotifyArt(url, override) {
  const [art, setArt] = useState(() => override || cache.get(url) || null);
  useEffect(() => {
    if (override) return setArt(override);
    if (!url) return setArt(null);
    if (cache.has(url)) return setArt(cache.get(url));
    let alive = true;
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => {
        cache.set(url, d.thumbnail_url || null);
        if (alive) setArt(d.thumbnail_url || null);
      })
      .catch(() => alive && setArt(null));
    return () => {
      alive = false;
    };
  }, [url, override]);
  return art;
}
