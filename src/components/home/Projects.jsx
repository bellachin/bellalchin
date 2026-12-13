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
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
