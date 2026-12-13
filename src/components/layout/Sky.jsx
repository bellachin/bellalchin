import { useEffect, useState } from 'react';
import Galaxy from '../bits/Galaxy.jsx';
import { hasWebGL, useMedia, useReducedMotion } from '../../hooks/useMedia.js';
import { shoot } from '../../lib/shootingStar.js';

// Interactive galaxy behind both pages. Stars drift away from the cursor on desktop.
export default function Sky() {
  const reduced = useReducedMotion();
  const small = useMedia('(max-width: 760px)');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Let the first paint happen before starting WebGL.
    const id = requestAnimationFrame(() => setReady(hasWebGL()));
    return () => cancelAnimationFrame(id);
  }, []);

  // Shooting stars every few seconds, as on the original site.
  useEffect(() => {
    if (reduced) return;
    let t;
    const loop = () => {
      shoot();
      t = setTimeout(loop, 2200 + Math.random() * 4200);
    };
    t = setTimeout(loop, 1200);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <div className="sky-layer" aria-hidden="true">
      <div className="sky-gradient" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="sky-fallback" />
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
    </div>
  );
}
