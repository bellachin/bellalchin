import { lazy, Suspense, useEffect, useState } from 'react';
import { asset, useImageExists } from '../../hooks/useImageExists.js';
import { hasWebGL, useFinePointer, useReducedMotion } from '../../hooks/useMedia.js';
import './MoonLanyard.css';

const Lanyard = lazy(() => import('../bits/Lanyard.jsx'));

// TODO(photo): add public/photos/lanyard.jpg (portrait 3:4, at least 900 x 1200 px).
// It is picked up automatically; until then the placeholder card is shown.
const PHOTO = asset('photos/lanyard.jpg');
const PLACEHOLDER = asset('photos/placeholder-lanyard.svg');

function Moon({ blink }) {
  return (
    <svg className={`moon-svg${blink ? ' is-blinking' : ''}`} viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <radialGradient id="moon-fill" cx="40%" cy="35%">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset=".7" stopColor="#ddd7c2" />
          <stop offset="1" stopColor="#aab0cf" />
        </radialGradient>
        <radialGradient id="moon-halo">
          <stop offset=".55" stopColor="#f3dc9b" stopOpacity=".3" />
          <stop offset="1" stopColor="#f3dc9b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="moon-halo" cx="150" cy="150" r="148" fill="url(#moon-halo)" />
      <circle cx="150" cy="150" r="105" fill="url(#moon-fill)" />
      <circle cx="112" cy="125" r="16" fill="#000" opacity=".07" />
      <circle cx="185" cy="175" r="22" fill="#000" opacity=".07" />
      <circle cx="140" cy="205" r="10" fill="#000" opacity=".07" />
      <g fill="#0a0d26" transform="translate(-6 8)">
        <path d="M205 64c-10 0-18 8-18 18 0 5 2 9 5 12l-4 14h34l-4-14c3-3 5-7 5-12 0-10-8-18-18-18z" />
        <path d="M188 66l-2-18 14 10zM222 66l2-18-14 10z" />
        <path className="cat-tail" d="M220 112c14 2 22 10 20 22" fill="none" stroke="#0a0d26" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="cat-eyes">
        <ellipse cx="195" cy="82" rx="3" ry="3" />
        <ellipse cx="212" cy="82" rx="3" ry="3" />
      </g>
    </svg>
  );
}

export default function MoonLanyard() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const photo = useImageExists(PHOTO);
  const [blink, setBlink] = useState(false);
  const [swing, setSwing] = useState(false);
  const live = fine && !reduced && typeof window !== 'undefined' && hasWebGL();
  const image = photo === undefined ? null : photo || PLACEHOLDER;

  // Cat blinks once as the card settles, then now and then.
  useEffect(() => {
    if (reduced) return;
    let t;
    const doBlink = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 260);
    };
    const first = setTimeout(doBlink, 2200);
    const loop = () => {
      t = setTimeout(() => {
        doBlink();
        loop();
      }, 5000 + Math.random() * 5000);
    };
    loop();
    return () => {
      clearTimeout(first);
      clearTimeout(t);
    };
  }, [reduced]);

  return (
    <div className="moon-lanyard">
      <div className="moon-wrap">
        <Moon blink={blink} />
      </div>
      <div className="lanyard-stage">
        {live && image ? (
          <Suspense fallback={null}>
            <Lanyard
              frontImage={image}
              backImage={PLACEHOLDER}
              cardColor="#0c1338"
              strapColor="#1d2a6e"
              metal="gold"
              size={0.62}
              strapLength={0.45}
              breeze={0.35}
              finish="glossy"
            />
          </Suspense>
        ) : (
          image && (
            <button
              type="button"
              className={`static-card${swing ? ' is-swinging' : ''}`}
              onClick={() => {
                setSwing(false);
                requestAnimationFrame(() => setSwing(true));
              }}
              onAnimationEnd={() => setSwing(false)}
              aria-label="Bella's ID card. Tap to swing it."
            >
              <span className="static-strap" aria-hidden="true" />
              <img src={image} alt={photo ? 'Bella Chin' : ''} width="600" height="800" />
            </button>
          )
        )}
      </div>
    </div>
  );
}
