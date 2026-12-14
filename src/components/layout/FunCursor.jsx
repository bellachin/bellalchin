import { useEffect } from 'react';
import { useFinePointer, useReducedMotion } from '../../hooks/useMedia.js';
import './FunCursor.css';

const COLORS = ['#f3dc9b', '#aaa8ff', '#7ef0c9', '#ffffff'];

// Star cursor (set in FunCursor.css) plus a little sparkle trail behind the pointer.
// Mouse and trackpad only; the trail is skipped when motion is reduced.
export default function FunCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add('fun-cursor');
    if (reduced) return () => root.classList.remove('fun-cursor');

    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let live = 0;
    const onMove = e => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastT < 40 || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 14 || live > 18) return;
      lastT = now;
      lastX = e.clientX;
      lastY = e.clientY;
      const s = document.createElement('span');
      s.className = 'cursor-spark';
      const size = 5 + Math.random() * 6;
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;color:${COLORS[(Math.random() * COLORS.length) | 0]}`;
      document.body.appendChild(s);
      live++;
      const dx = (Math.random() - 0.5) * 30;
      const dy = 10 + Math.random() * 24;
      const a = s.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 0.95 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2) rotate(120deg)`, opacity: 0 }
        ],
        { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      );
      a.onfinish = () => {
        s.remove();
        live--;
      };
    };
    // Click: a burst of little stars plus a shooting star that streaks off from the pointer.
    const onDown = e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const { clientX: x, clientY: y } = e;
      const n = 9;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.className = 'cursor-spark';
        const size = 9 + Math.random() * 8;
        s.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;color:${COLORS[i % COLORS.length]}`;
        document.body.appendChild(s);
        const ang = (i / n) * Math.PI * 2 + Math.random() * 0.4;
        const d = 34 + Math.random() * 30;
        const a = s.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 1 },
            { opacity: 1, offset: 0.55 },
            {
              transform: `translate(calc(-50% + ${Math.cos(ang) * d}px), calc(-50% + ${Math.sin(ang) * d}px)) scale(1.1) rotate(160deg)`,
              opacity: 0
            }
          ],
          { duration: 850 + Math.random() * 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
        );
        a.onfinish = () => s.remove();
      }

      const streak = document.createElement('span');
      streak.className = 'cursor-shoot';
      streak.style.left = `${x}px`;
      streak.style.top = `${y}px`;
      document.body.appendChild(streak);
      // Head off up and away, toward whichever side has more room.
      const right = x < window.innerWidth / 2;
      const deg = right ? -(18 + Math.random() * 22) : -(180 - 18 - Math.random() * 22);
      const dist = 320 + Math.random() * 200;
      const b = streak.animate(
        [
          { transform: `rotate(${deg}deg) translateX(-150px)`, opacity: 0 },
          { opacity: 1, offset: 0.1 },
          { opacity: 1, offset: 0.6 },
          { transform: `rotate(${deg}deg) translateX(${dist}px)`, opacity: 0 }
        ],
        { duration: 1000 + Math.random() * 300, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' }
      );
      b.onfinish = () => streak.remove();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      root.classList.remove('fun-cursor');
    };
  }, [fine, reduced]);

  return null;
}
