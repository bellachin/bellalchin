import { useEffect, useRef, useState } from 'react';
import Section from './Section.jsx';
import { experience } from '../../data/site.js';
import { useReducedMotion } from '../../hooks/useMedia.js';
import './Experience.css';

const featured = experience.slice(0, 3);
const more = experience.slice(3);

// Vertical timeline: the gold line draws as you scroll, nodes light as they cross the middle.
export default function Experience() {
  const trackRef = useRef(null);
  const [lit, setLit] = useState(0);
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const el0 = trackRef.current;
    if (reduced) {
      el0?.style.setProperty('--progress', 1);
      setLit(featured.length);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      el.style.setProperty('--progress', p.toFixed(4));
      setLit(Math.floor(p * featured.length + 0.85));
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
  }, [reduced]);

  return (
    <Section id="experience" title="Experience" meta="Three finance co-ops, most recent first">
      <ol className="timeline" ref={trackRef}>
        <span className="timeline-line" aria-hidden="true" />
        {featured.map((job, i) => {
          const isLit = i < lit;
          return (
            <li key={job.org} className={`tl-item${isLit ? ' is-lit' : ''}`}>
              <span className="tl-node" aria-hidden="true" />
              <article className="tl-card surface" data-reveal="left" style={{ '--i': i }}>
                <header className="tl-head">
                  <div>
                    <h3>{job.org}</h3>
                    <p className="tl-role">{job.role}</p>
                  </div>
                  <span className="meta">{job.when}</span>
                </header>
                <ul className="bullets">
                  {job.points.map(p => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="tags tl-tags">
                  {job.tags.map(t => (
                    <li className="tag" key={t}>
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>

      <div className="more-roles" data-reveal style={{ '--i': 1 }}>
        <h3 className="more-title">Also</h3>
        <ul className="role-list">
          {more.map((job, i) => {
            const isOpen = open === i;
            return (
              <li key={job.role + job.org} className={isOpen ? 'is-open' : ''}>
                <button type="button" className="role-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="role-name">
                    {job.role}
                    {job.upcoming && <span className="role-badge">{job.upcoming}</span>}
                  </span>
                  <span className="role-org">{job.org}</span>
                  <span className="meta">{job.when}</span>
                  <svg className="role-chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="role-body" hidden={!isOpen}>
                  {job.note && <p className="meta">{job.note}</p>}
                  <ul className="bullets">
                    {job.points.map(p => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {job.tags && (
                    <ul className="tags role-tags">
                      {job.tags.map(t => (
                        <li className="tag" key={t}>
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  {job.link && (
                    <a className="role-link draw-link" href={job.link.href} target="_blank" rel="noreferrer">
                      {job.link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
