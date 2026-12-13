import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { asset, useImageExists } from '../../hooks/useImageExists.js';
import { hasWebGL, useFinePointer, useReducedMotion } from '../../hooks/useMedia.js';
import './MoonLanyard.css';

const Lanyard = lazy(() => import('../bits/Lanyard.jsx'));

// Lanyard card: public/photos/lanyard.jpg (portrait 3:4, 900 x 1200 px). To swap the photo,
// replace that file. If it goes missing, the placeholder card is shown instead.
const PHOTO = asset('photos/lanyard.jpg');
const PLACEHOLDER = asset('photos/placeholder-lanyard.svg');
const BACK = asset('photos/card-back.svg');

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

const STAR = 'M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z';

// A streak across the upper sky, like the original site's shooting stars.
function shoot() {
  if (document.hidden) return;
  const el = document.createElement('div');
  el.className = 'shoot';
  const x = Math.random() * window.innerWidth * 0.8;
  const y = Math.random() * window.innerHeight * 0.45;
  const ang = 20 + Math.random() * 20;
  const dist = 380 + Math.random() * 320;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  const a = el.animate(
    [
      { transform: `rotate(${ang}deg) translateX(0)`, opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { transform: `rotate(${ang}deg) translateX(${dist}px)`, opacity: 0 }
    ],
    { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
  );
  a.onfinish = () => el.remove();
}

function burst(host) {
  if (!host) return;
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}"/></svg>`;
    host.appendChild(spark);
    const angle = Math.random() * Math.PI * 2;
    const d = 90 + Math.random() * 80;
    const a = spark.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(angle) * d}px), calc(-50% + ${Math.sin(angle) * d}px)) scale(1.3) rotate(180deg)`,
          opacity: 0
        }
      ],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
    );
    a.onfinish = () => spark.remove();
  }
  for (let k = 0; k < 3; k++) setTimeout(shoot, k * 280);
}

export default function MoonLanyard() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const photo = useImageExists(PHOTO);
  const [blink, setBlink] = useState(false);
  const [swing, setSwing] = useState(false);
  const [glow, setGlow] = useState(false);
  const [frame, setFrame] = useState(null);
  const moonRef = useRef(null);
  const colRef = useRef(null);
  const stageRef = useRef(null);
  const lastBurst = useRef(0);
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

  // The live lanyard draws on a canvas that covers the whole hero, so the card can be
  // dragged over the text or above the moon without being clipped. Pin its strap to the moon.
  useLayoutEffect(() => {
    if (!live) return;
    const measure = () => {
      const stage = stageRef.current;
      const moon = moonRef.current;
      const col = colRef.current;
      if (!stage || !moon || !col) return;
      const sr = stage.getBoundingClientRect();
      const mr = moon.getBoundingClientRect();
      if (!sr.width || !sr.height) return;
      const drop = Math.max(260, col.clientHeight - mr.height * 0.75);
      setFrame({
        x: (mr.left + mr.width / 2 - sr.left) / sr.width,
        y: (mr.top + mr.height * 0.56 - sr.top) / sr.height,
        cardPx: drop * 0.62,
        strapPx: drop * 0.255 + 38
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (colRef.current) ro.observe(colRef.current);
    return () => ro.disconnect();
  }, [live]);

  const sparkle = useCallback(() => {
    if (reduced) return;
    const now = performance.now();
    if (now - lastBurst.current < 700) return;
    lastBurst.current = now;
    burst(moonRef.current);
  }, [reduced]);

  const toggle = () => {
    setGlow(g => !g);
    lastBurst.current = 0;
    sparkle();
  };

  const card = live ? null : (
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
  );

  return (
    <div className={`moon-lanyard${live ? ' is-live' : ''}`}>
      <div className="moon-col" ref={colRef}>
        <div className="moon-wrap">
          <button
            type="button"
            ref={moonRef}
            className={`moon-btn${glow ? ' is-on' : ''}`}
            aria-pressed={glow}
            aria-label="Light up the moon"
            onPointerEnter={e => e.pointerType === 'mouse' && sparkle()}
            onClick={toggle}
          >
            <span className="moon-neb" aria-hidden="true" />
            <Moon blink={blink} />
          </button>
        </div>
        {!live && <div className="lanyard-stage">{card}</div>}
      </div>
      {live && (
        <div className="lanyard-stage is-wide" ref={stageRef}>
          {image && frame && (
            <Suspense fallback={null}>
              <Lanyard
                frontImage={image}
                backImage={BACK}
                cardColor="#0c1338"
                strapColor="#1d2a6e"
                metal="gold"
                frame={frame}
                passthrough
                breeze={0.35}
                finish="glossy"
              />
            </Suspense>
          )}
        </div>
      )}
    </div>
  );
}
