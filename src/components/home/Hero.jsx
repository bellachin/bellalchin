import { Link } from 'react-router-dom';
import TextType from '../bits/TextType.jsx';
import MoonLanyard from './MoonLanyard.jsx';
import { intro } from '../../data/site.js';
import { useReducedMotion } from '../../hooks/useMedia.js';
import './Hero.css';

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="hero page" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          <span className="line">
            <span>{intro.greeting}</span>
          </span>
        </h1>
        <p className="hero-typed" aria-label={intro.lines.join(' ')}>
          {reduced ? (
            <span aria-hidden="true">{intro.lines[0]}</span>
          ) : (
            <TextType
              as="span"
              aria-hidden="true"
              text={intro.lines}
              typingSpeed={38}
              deletingSpeed={22}
              pauseDuration={2500}
              initialDelay={900}
              cursorCharacter="▍"
              cursorColor="var(--gold)"
              cursorBlinkDuration={0.55}
            />
          )}
        </p>
        <p className="hero-summary">{intro.summary}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/#experience">
            See my work
          </Link>
          <Link className="btn" to="/about">
            More about me
          </Link>
        </div>
        <ul className="hero-facts meta" aria-label="Quick facts">
          {intro.facts.map(f => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <MoonLanyard />
    </section>
  );
}
