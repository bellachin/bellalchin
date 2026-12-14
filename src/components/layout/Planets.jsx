import { useEffect, useRef } from 'react';
import './Planets.css';

// Three painted planets at the edges of the sky. They drift a little as you scroll
// (bounded, so they never wander into the middle of the page) and their clouds turn slowly.
function Planet({ id, size, light, dark, band, glow, ring, className }) {
  const r = 50;
  return (
    <svg className={`planet ${className}`} viewBox="-70 -70 140 140" width={size} height={size} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-atmo`}>
          <stop offset="0.68" stopColor={glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-body`} cx="0.32" cy="0.3" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={band} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <radialGradient id={`${id}-shade`} cx="0.25" cy="0.22" r="1">
          <stop offset="0.3" stopColor="#060a1f" stopOpacity="0" />
          <stop offset="0.75" stopColor="#060a1f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#060a1f" stopOpacity="0.92" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle r={r} />
        </clipPath>
        <clipPath id={`${id}-front`}>
          <rect x="-70" y="0" width="140" height="70" />
        </clipPath>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <circle r="66" fill={`url(#${id}-atmo)`} />
      {ring && (
        <ellipse rx="72" ry="13" fill="none" stroke={ring} strokeOpacity="0.55" strokeWidth="5" transform="rotate(-16)" />
      )}
      <circle r={r} fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <g className="planet-clouds" filter={`url(#${id}-soft)`} opacity="0.55">
          {[-30, -12, 6, 22, 36].map((y, i) => (
            <g key={i}>
              <ellipse cx={-40 + i * 17} cy={y} rx="46" ry={4 + (i % 3) * 2.5} fill={i % 2 ? light : dark} opacity={i % 2 ? 0.55 : 0.4} />
              <ellipse cx={60 + i * 17} cy={y} rx="46" ry={4 + (i % 3) * 2.5} fill={i % 2 ? light : dark} opacity={i % 2 ? 0.55 : 0.4} />
              <ellipse cx={-140 + i * 17} cy={y} rx="46" ry={4 + (i % 3) * 2.5} fill={i % 2 ? light : dark} opacity={i % 2 ? 0.55 : 0.4} />
            </g>
          ))}
        </g>
        <circle r={r} fill={`url(#${id}-shade)`} />
      </g>
      <circle r={r - 0.6} fill="none" stroke={glow} strokeOpacity="0.5" strokeWidth="1.2" />
      {ring && (
        <ellipse
          rx="72"
          ry="13"
          fill="none"
          stroke={ring}
          strokeOpacity="0.8"
          strokeWidth="5"
          transform="rotate(-16)"
          clipPath={`url(#${id}-front)`}
        />
      )}
    </svg>
  );
}

export default function Planets({ still = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (still) return;
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      el?.style.setProperty('--sp', Math.min(1, window.scrollY / max).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [still]);

  return (
    <div className={`planets${still ? ' is-still' : ''}`} ref={ref}>
      <Planet id="pl-big" className="planet-big" light="#bdb6ff" band="#5a5cc4" dark="#1d2160" glow="#a9a3ff" />
      <Planet id="pl-moon" className="planet-top" light="#9fb6ff" band="#3a4fb0" dark="#141a4d" glow="#8fa4ff" />
      <Planet id="pl-ring" className="planet-ring" light="#b8f3f0" band="#4fa8c6" dark="#1b3f78" glow="#8fe6ff" ring="#e6ecff" />
    </div>
  );
}
