import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Gallery from '../components/about/Gallery.jsx';
import OnRepeat from '../components/about/OnRepeat.jsx';
import Countdown from '../components/about/Countdown.jsx';
import { aboutIntro, offTheClock } from '../data/about.js';
import { asset } from '../hooks/useImageExists.js';
import { useReveal } from '../hooks/useReveal.js';
import './About.css';

export default function About() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref} className="about">
      <section className="about-intro page" aria-labelledby="about-title">
        <h1 id="about-title" className="about-title">
          <span className="line">
            <span>About me,</span>
          </span>
          <span className="line">
            <em>off the resume.</em>
          </span>
        </h1>
        <div className="about-lines">
          {aboutIntro.map((line, i) => (
            <p key={i} data-reveal style={{ '--i': i + 2 }}>
              {line}
            </p>
          ))}
        </div>
      </section>

      <section className="section about-gallery" aria-labelledby="gallery-title">
        <div className="page section-head" data-reveal="fade">
          <h2 id="gallery-title">Snapshots</h2>
          <span className="meta">Places, people, nights out</span>
        </div>
        <div className="page-wide" data-reveal="fade">
          <Gallery />
        </div>
      </section>

      <section className="section page" aria-label="Music on repeat">
        <div data-reveal="scale">
          <OnRepeat />
        </div>
      </section>

      <section className="section page about-grad" aria-label="Time until graduation">
        <div data-reveal>
          <Countdown />
        </div>
      </section>

      <section className="section page about-off" aria-labelledby="off-title">
        <div className="section-head" data-reveal="fade">
          <h2 id="off-title">Off the clock</h2>
        </div>
        <div className="off-grid">
          <div className="off-copy">
            <p className="off-lead" data-reveal>
              {offTheClock.lead}
            </p>
            <ul className="off-list">
              {offTheClock.items.map((item, i) => (
                <li key={i} data-reveal style={{ '--i': i + 1 }}>
                  {item.text}
                  {item.link && (
                    <a className="draw-link" href={item.link.href} target="_blank" rel="noreferrer">
                      {item.link.label}
                    </a>
                  )}
                  {item.after}
                </li>
              ))}
            </ul>
            <Link className="btn" to="/#experience" data-reveal style={{ '--i': 1 }}>
              Back to my work
            </Link>
          </div>
          <div className="off-cards">
            {offTheClock.beli && (
              <a className="beli-card" href={offTheClock.beli.href} target="_blank" rel="noreferrer">
                <img src={asset(offTheClock.beli.image)} alt={offTheClock.beli.alt} width="640" height="800" loading="lazy" />
                <span className="beli-cap">
                  {offTheClock.beli.caption}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            )}
            {offTheClock.rank && (
              <figure className="rank-card">
                <img src={asset(offTheClock.rank.image)} alt={offTheClock.rank.alt} width="700" height="413" loading="lazy" />
                <figcaption className="beli-cap">{offTheClock.rank.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
