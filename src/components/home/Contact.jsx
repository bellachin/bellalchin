import { useRef, useState } from 'react';
import LogoLoop from '../bits/LogoLoop.jsx';
import { contacts } from '../../data/site.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Contact.css';

const ICONS = {
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 3.4 5.2 1.6 1.6 0 0 1 5 3.5z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  )
};

export default function Contact() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  useReveal(ref);

  const copy = text => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const logos = contacts.filter(c => c.href).map(c => ({
    title: c.label,
    ariaLabel: c.label,
    href: c.href,
    node: (
      <span className="contact-logo" onClick={c.copy ? () => copy(c.copy) : undefined}>
        {ICONS[c.id] ?? <span className="contact-initial">{c.label[0]}</span>}
      </span>
    )
  }));

  const email = contacts.find(c => c.copy);

  return (
    <section id="contact" ref={ref} className="section contact" aria-labelledby="contact-title">
      <div className="page contact-head" data-reveal>
        <h2 id="contact-title">Let’s talk</h2>
        <p>Open to conversations about data, finance, Valorant, and music.</p>
        {email && (
          <button type="button" className="contact-email draw-link" onClick={() => copy(email.copy)}>
            {email.copy}
            <span className="meta">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        )}
      </div>
      <div className="contact-loop" data-reveal="fade" style={{ '--i': 2 }}>
        <LogoLoop
          logos={logos}
          speed={36}
          direction="left"
          logoHeight={40}
          gap={96}
          pauseOnHover
          scaleOnHover
          labels="below"
          fadeOut
          fadeOutWidth={0.18}
          ariaLabel="Contact links"
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </p>
    </section>
  );
}
