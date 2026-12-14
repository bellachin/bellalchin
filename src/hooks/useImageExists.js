import { useEffect, useState } from 'react';

// Resolves to the URL if the image loads, or null if it 404s. Lets photos be added later without code changes.
export function useImageExists(url) {
  const [state, setState] = useState(undefined);
  useEffect(() => {
    if (!url) return setState(null);
    let alive = true;
    const img = new Image();
    img.onload = () => alive && setState(url);
    img.onerror = () => alive && setState(null);
    img.src = url;
    return () => {
      alive = false;
    };
  }, [url]);
  return state;
}

export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
