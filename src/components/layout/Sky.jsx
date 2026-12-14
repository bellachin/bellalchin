import { useEffect, useState } from 'react';
import Galaxy from '../bits/Galaxy.jsx';
import Nebula from './Nebula.jsx';
import Planets from './Planets.jsx';
import { hasWebGL, useMedia, useReducedMotion } from '../../hooks/useMedia.js';

// Background for both pages, back to front: a painted nebula with a slowly turning spiral
// galaxy, the interactive star field (stars drift away from the cursor on desktop), then planets.
export default function Sky() {
  const reduced = useReducedMotion();
  const small = useMedia('(max-width: 760px)');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Let the first paint happen before starting WebGL.
    const id = requestAnimationFrame(() => setReady(hasWebGL()));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="sky-layer" aria-hidden="true">
      <div className="sky-fallback" />
      {ready && <Nebula still={reduced} scale={small ? 0.35 : 0.5} />}
      {ready && (
        <Galaxy
          className="sky-galaxy"
          density={small ? 0.6 : 1}
          starSpeed={0.3}
          speed={0.6}
          rotationSpeed={0.04}
          glowIntensity={0.22}
          saturation={0.35}
          hueShift={225}
          twinkleIntensity={0.35}
          mouseInteraction={!small}
          mouseRepulsion={!small}
          repulsionStrength={1.6}
          clickWarp={false}
          disableAnimation={reduced}
          starColors={['#ffffff', '#f3dc9b', '#aaa8ff', '#7ef0c9']}
          dpr={Math.min(window.devicePixelRatio || 1, 1.5)}
          transparent
        />
      )}
      <Planets still={reduced} />
    </div>
  );
}
