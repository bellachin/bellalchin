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
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      root.classList.remove('fun-cursor');
    };
  }, [fine, reduced]);

  return null;
}
