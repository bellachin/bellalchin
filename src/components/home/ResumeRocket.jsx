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

const ROCKET = (
  <svg viewBox="0 0 120 60" aria-hidden="true">
    <g className="rocket-flame">
      <path d="M22 30 L2 22 Q10 30 2 38 Z" fill="#f3dc9b" />
      <path d="M22 30 L10 26 Q14 30 10 34 Z" fill="#ff9be0" />
    </g>
    <path d="M36 21 L24 6 L50 18 Z" fill="#aaa8ff" />
    <path d="M36 39 L24 54 L50 42 Z" fill="#aaa8ff" />
    <path d="M20 30 C30 13 72 12 102 30 C72 48 30 47 20 30 Z" fill="#e9eeff" />
    <path d="M86 21.5 C94 24.5 99 27.5 102 30 C99 32.5 94 35.5 86 38.5 C88.5 33 88.5 27 86 21.5 Z" fill="#f3dc9b" />
    <path d="M20 30 C24 25 28 22 32 20.5 L32 39.5 C28 38 24 35 20 30 Z" fill="#c7cdf0" />
    <circle cx="62" cy="30" r="7.5" fill="#1d2a6e" stroke="#f3dc9b" strokeWidth="2.5" />
    <circle cx="59.5" cy="27.5" r="2" fill="#e9eeff" opacity=".8" />
  </svg>
);

// A rocket that wanders slowly around the page once you scroll past the hero.
// Hover to stop it; click to download the resume and send it off. It flies back in later.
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
    let angle = Math.atan2(vel.y, vel.x);
    let last = performance.now();
    let raf = 0;
    let away = 0;

    const draw = () => {
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      // Nose follows the heading; flip vertically when flying left so it is never upside down.
      ship.style.transform = `rotate(${angle}rad) scaleY(${Math.cos(angle) < 0 ? -1 : 1})`;
    };

    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (s.launch) {
        // Blast off upward, wait off screen, then fly back in from a side.
        if (s.launch === 1) {
          vel.y -= 1400 * dt;
          vel.x *= 0.96;
          pos.x += vel.x * dt;
          pos.y += vel.y * dt;
          angle = Math.atan2(vel.y, vel.x);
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
        // Smooth the nose so turns look like banking, not snapping.
        const want = Math.atan2(vel.y, vel.x);
        let diff = want - angle;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        angle += diff * Math.min(1, dt * 3);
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
        {launched ? 'Resume launched!' : 'Click me for my resume'}
      </span>
      <span className="rocket-bob">
        <span className="rocket-ship" ref={shipRef}>
          {ROCKET}
        </span>
      </span>
    </a>,
    document.body
  );
}
