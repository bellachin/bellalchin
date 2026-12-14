// Loads Spotify's iFrame API once and resolves with the IFrameAPI object.
let apiPromise;
export function loadSpotifyApi() {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    if (window.__spotifyIFrameAPI) return resolve(window.__spotifyIFrameAPI);
    const prev = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = api => {
      window.__spotifyIFrameAPI = api;
      prev?.(api);
      resolve(api);
    };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.async = true;
    s.onerror = () => reject(new Error('Spotify player failed to load'));
    document.body.appendChild(s);
    setTimeout(() => reject(new Error('Spotify player timed out')), 12000);
  });
  return apiPromise;
}

export const trackUri = url => {
  const m = /track\/([A-Za-z0-9]+)/.exec(url || '');
  return m ? `spotify:track:${m[1]}` : null;
};
