import { useRef } from 'react';
import { useReveal } from '../../hooks/useReveal.js';

export default function Section({ id, title, meta, className = '', children }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section id={id} ref={ref} className={`section page ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section-head" data-reveal="fade">
        <h2 id={`${id}-title`}>{title}</h2>
        {meta && <span className="meta">{meta}</span>}
      </div>
      {children}
    </section>
  );
}
