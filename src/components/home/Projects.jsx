import Section from './Section.jsx';
import { projects } from '../../data/site.js';
import { useFinePointer, useReducedMotion } from '../../hooks/useMedia.js';
import './Projects.css';

function Constellation({ stars }) {
  const path = stars.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <svg className="constellation" viewBox="0 0 100 100" aria-hidden="true">
      <path d={path} pathLength="1" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 2.4 : 1.7} style={{ '--i': i }} />
      ))}
    </svg>
  );
}

export default function Projects() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const tilt = fine && !reduced;

  const onMove = e => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };
  const onLeave = e => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <Section id="projects" title="Projects" meta="Things I've built">
      <div className="proj-grid">
        {projects.map((p, i) => (
          <article
            key={p.name}
            className={`proj surface${tilt ? ' can-tilt' : ''}`}
            data-reveal="scale"
            style={{ '--i': i }}
            onPointerMove={tilt ? onMove : undefined}
            onPointerLeave={tilt ? onLeave : undefined}
          >
            <Constellation stars={p.stars} />
            <div className="proj-body">
              <div className="proj-top">
                <span className="meta">{p.when}</span>
                {p.award && <span className="proj-award">{p.award}</span>}
              </div>
              <h3>{p.name}</h3>
              <ul className="bullets">
                {p.points.map(pt => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="tags proj-tags">
                {p.tags.map(t => (
                  <li className="tag" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
              {p.repo && (
                <a className="proj-repo draw-link" href={p.repo} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
                  </svg>
                  View the repo
                  <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
