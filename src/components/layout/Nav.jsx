import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import MoonMark from './MoonMark.jsx';
import './Nav.css';

const SECTIONS = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['leadership', 'Leadership'],
  ['skills', 'Skills'],
  ['contact', 'Contact']
];

export default function Nav() {
  const { pathname } = useLocation();
  const onHome = pathname === '/' || pathname === '';
  const [active, setActive] = useState(null);
  const navRef = useRef(null);
  const linksRef = useRef(null);
  const pillRef = useRef(null);

  // Track which home section is in view.
  useEffect(() => {
    if (!onHome) {
      setActive('about-page');
      return;
    }
    setActive(null);
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    els.forEach(el => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [onHome]);

  // Slide the indicator pill under the active link (transform only).
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const wrap = linksRef.current;
    if (!pill || !wrap) return;
    const link = wrap.querySelector(`[data-key="${active}"]`);
    if (!link) {
      pill.style.opacity = '0';
      return;
    }
    const x = link.offsetLeft;
    const w = link.offsetWidth;
    pill.style.opacity = '1';
    pill.style.transform = `translateX(${x}px) scaleX(${w / 100})`;
  }, [active]);

  const onMove = e => {
    const r = navRef.current.getBoundingClientRect();
    navRef.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
  };

  return (
    <header className="nav-wrap page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav className="nav" ref={navRef} onPointerMove={onMove} aria-label="Primary">
        <span className="nav-nebula" aria-hidden="true" />
        <Link to="/" className="brand" aria-label="Bella Chin, home">
          <MoonMark />
          <span>Bella Chin</span>
        </Link>
        <div className="nav-links" ref={linksRef}>
          <span className="nav-pill" ref={pillRef} aria-hidden="true" />
          {SECTIONS.map(([id, label]) => (
            <Link key={id} data-key={id} to={`/#${id}`} className={active === id ? 'is-active' : ''}>
              {label}
            </Link>
          ))}
          <NavLink data-key="about-page" to="/about">
            About me
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
