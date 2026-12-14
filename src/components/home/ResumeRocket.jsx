import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { resume } from '../../data/site.js';
import { useReducedMotion } from '../../hooks/useMedia.js';
import './ResumeRocket.css';

// The rocket shows only once public/resume.pdf exists. A missing file is served as
// the HTML app shell, so check the content type rather than the status code.
function useResumeUrl() {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (!resume) return;
    const href = import.meta.env.BASE_URL + resume;
    let live = true;
    fetch(href, { method: 'HEAD' })
      .then(r => {
        if (live && r.ok && (r.headers.get('content-type') || '').includes('pdf')) setUrl(href);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return url;
}

const SPEED = 55; // px per second while cruising
const TURN = 0.7; // how quickly it steers toward the next waypoint
const rand = (a, b) => a + Math.random() * (b - a);

// Keep clear of the nav at the top and the screen edges.
const bounds = () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const m = w < 600 ? 44 : 80;
  return { x0: m, x1: w - m, y0: 130, y1: h - m };
};

const pickTarget = from => {
  const b = bounds();
  let t;
  for (let i = 0; i < 8; i++) {
    t = { x: rand(b.x0, b.x1), y: rand(b.y0, b.y1) };
    if (Math.hypot(t.x - from.x, t.y - from.y) > Math.min(b.x1 - b.x0, b.y1 - b.y0) * 0.45) break;
  }
  return t;
};

// A little ringed planet with a gold resume page tucked behind the ring.
const PLANET = (
  <svg viewBox="-60 -60 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="rp-body" cx="0.32" cy="0.3" r="0.85">
        <stop offset="0" stopColor="#d9d4ff" />
        <stop offset="0.55" stopColor="#8d86f0" />
        <stop offset="1" stopColor="#2c2f7c" />
      </radialGradient>
      <radialGradient id="rp-glow">
        <stop offset="0.6" stopColor="#aaa8ff" stopOpacity="0.5" />
        <stop offset="1" stopColor="#aaa8ff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="rp-shade" cx="0.28" cy="0.25" r="1">
        <stop offset="0.5" stopColor="#060a1f" stopOpacity="0" />
        <stop offset="1" stopColor="#060a1f" stopOpacity="0.75" />
      </radialGradient>
      <clipPath id="rp-clip">
        <circle r="30" />
      </clipPath>
      <clipPath id="rp-front">
        <rect x="-60" y="0" width="120" height="60" />
      </clipPath>
    </defs>
    <circle r="46" fill="url(#rp-glow)" />
    <ellipse rx="52" ry="11" fill="none" stroke="#f3dc9b" strokeOpacity="0.55" strokeWidth="4" transform="rotate(-18)" />
    <circle r="30" fill="url(#rp-body)" />
    <g clipPath="url(#rp-clip)">
      <g className="rp-bands">
        {[-16, -4, 8, 19].map((y, i) => (
          <g key={y}>
            <ellipse cx={-20 + i * 9} cy={y} rx="26" ry={2.4 + (i % 2) * 1.6} fill={i % 2 ? '#efeaff' : '#4b4cb8'} opacity="0.5" />
            <ellipse cx={40 + i * 9} cy={y} rx="26" ry={2.4 + (i % 2) * 1.6} fill={i % 2 ? '#efeaff' : '#4b4cb8'} opacity="0.5" />
            <ellipse cx={-80 + i * 9} cy={y} rx="26" ry={2.4 + (i % 2) * 1.6} fill={i % 2 ? '#efeaff' : '#4b4cb8'} opacity="0.5" />
          </g>
        ))}
      </g>
      <circle r="30" fill="url(#rp-shade)" />
    </g>
    <ellipse
      rx="52"
      ry="11"
      fill="none"
      stroke="#f3dc9b"
      strokeWidth="4"
      transform="rotate(-18)"
      clipPath="url(#rp-front)"
    />
    <circle cx="44" cy="-18" r="5" fill="#f3dc9b" className="rp-moonlet" />
  </svg>
);

// A little planet that wanders slowly around the page once you scroll past the hero.
// Hover to stop it; click to download the resume and it zips off into the distance, then drifts back.
export default function ResumeRocket() {
  const href = useResumeUrl();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);
  const [launched, setLaunched] = useState(false);
  const elRef = useRef(null);
  const shipRef = useRef(null);
  const state = useRef({ held: false, launch: 0 });

  // Appear once the hero (with the lanyard) is mostly out of view.
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return setShown(true);
    const io = new IntersectionObserver(([e]) => setShown(e.intersectionRatio < 0.35), { threshold: [0, 0.35, 0.6] });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!href || reduced) return;
    const el = elRef.current;
    const ship = shipRef.current;
    if (!el || !ship) return;
    const s = state.current;
    const b = bounds();
    const pos = { x: b.x1, y: b.y1 };
    const vel = { x: -SPEED, y: -SPEED * 0.4 };
    let target = pickTarget(pos);
    let last = performance.now();
    let raf = 0;
    let away = 0;
    let shrink = 1;

    const draw = () => {
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      // The planet leans a little into its drift; while launching it shrinks away into the distance.
      const lean = Math.max(-1, Math.min(1, vel.x / SPEED)) * 10;
      ship.style.transform = `rotate(${lean}deg) scale(${shrink})`;
    };

    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (s.launch) {
        // Blast off upward, wait off screen, then fly back in from a side.
        if (s.launch === 1) {
          vel.y -= 900 * dt;
          vel.x *= 0.96;
          shrink = Math.max(0.15, shrink - dt * 1.4);
          pos.x += vel.x * dt;
          pos.y += vel.y * dt;
          if (pos.y < -120) {
            s.launch = 2;
            away = now;
          }
        } else if (now - away > 2200) {
          const bb = bounds();
          const left = Math.random() < 0.5;
          pos.x = left ? -100 : window.innerWidth + 100;
          pos.y = rand(bb.y0, bb.y1);
          vel.x = left ? SPEED * 2 : -SPEED * 2;
          vel.y = 0;
          shrink = 1;
          target = pickTarget({ x: left ? bb.x0 : bb.x1, y: pos.y });
          s.launch = 0;
        }
      } else if (!s.held) {
        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, TURN * dt);
        vel.x += ((dx / d) * SPEED - vel.x) * k;
        vel.y += ((dy / d) * SPEED - vel.y) * k;
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;
        if (d < 70) target = pickTarget(pos);
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      const bb = bounds();
      pos.x = Math.min(Math.max(pos.x, bb.x0), bb.x1);
      pos.y = Math.min(Math.max(pos.y, bb.y0), bb.y1);
      target = pickTarget(pos);
    };

    draw();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [href, reduced]);

  if (!href) return null;

  const hold = on => () => {
    state.current.held = on;
  };
  const launch = () => {
    setLaunched(true);
    setTimeout(() => setLaunched(false), 3200);
    if (!reduced) state.current.launch = 1;
  };

  return createPortal(
    <a
      ref={elRef}
      className={`rocket${shown ? ' is-shown' : ''}${reduced ? ' is-still' : ''}`}
      href={href}
      download="Bella-Chin-Resume.pdf"
      onClick={launch}
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
      aria-label="Download my resume (PDF)"
      tabIndex={shown ? 0 : -1}
      aria-hidden={shown ? undefined : true}
    >
      <span className="rocket-tip" aria-hidden="true">
        {launched ? 'Resume on its way!' : 'Click me for my resume'}
      </span>
      <span className="rocket-bob">
        <span className="rocket-ship" ref={shipRef}>
          {PLANET}
        </span>
      </span>
    </a>,
    document.body
  );
}
