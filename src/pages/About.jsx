import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Gallery from '../components/about/Gallery.jsx';
import IPod from '../components/about/IPod.jsx';
import Countdown from '../components/about/Countdown.jsx';
import { aboutIntro, offTheClock } from '../data/about.js';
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
            <em>off the résumé.</em>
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

      <section className="section page about-split" aria-labelledby="music-title">
        <div className="about-music-copy" data-reveal="left">
          <h2 id="music-title">On repeat</h2>
          <p>
            What’s been playing on my walks to campus and late study nights. Pick a song on the screen, press the center button to
            play, and drag the bar to skip ahead.
          </p>
        </div>
        <div data-reveal="scale" style={{ '--i': 1 }}>
          <IPod />
        </div>
      </section>

      <section className="section page" aria-labelledby="grad-title">
        <div className="section-head" data-reveal="fade">
          <h2 id="grad-title">Countdown to graduation</h2>
          <span className="meta">Eastern Time</span>
        </div>
        <div data-reveal>
          <Countdown />
        </div>
      </section>

      <section className="section page about-off" aria-labelledby="off-title">
        <div className="section-head" data-reveal="fade">
          <h2 id="off-title">Off the clock</h2>
        </div>
        <p data-reveal>{offTheClock}</p>
        <Link className="btn" to="/#experience" data-reveal style={{ '--i': 1 }}>
          Back to my work
        </Link>
      </section>
    </div>
  );
}
