import { useEffect, useRef, useState } from 'react';
import './ResumeRocket.css';

// A little rocket that cruises slowly back and forth. Clicking it downloads the resume
// and sends the rocket off with a blast; it drifts back a moment later.
export default function ResumeRocket({ href }) {
  const [launching, setLaunching] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const launch = () => {
    setLaunching(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLaunching(false), 2600);
  };

  return (
    <div className="rocket-lane">
      <span className="rocket-orbit" aria-hidden="true" />
      <a
        className={`rocket${launching ? ' is-launching' : ''}`}
        href={href}
        download="Bella-Chin-Resume.pdf"
        onClick={launch}
        aria-label="Download my resume (PDF)"
      >
        <span className="rocket-tip" aria-hidden="true">
          {launching ? 'Resume launched!' : 'Click me for my resume'}
        </span>
        <span className="rocket-launch">
          <span className="rocket-bob">
            <svg className="rocket-ship" viewBox="0 0 120 60" aria-hidden="true">
              <g className="rocket-flame">
                <path d="M22 30 L2 22 Q10 30 2 38 Z" fill="#f3dc9b" />
                <path d="M22 30 L10 26 Q14 30 10 34 Z" fill="#ff9be0" />
              </g>
              <path d="M36 21 L24 6 L50 18 Z" fill="#aaa8ff" />
              <path d="M36 39 L24 54 L50 42 Z" fill="#aaa8ff" />
              <path d="M20 30 C30 13 72 12 102 30 C72 48 30 47 20 30 Z" fill="#e9eeff" />
              <path d="M86 21.5 C94 24.5 99 27.5 102 30 C99 32.5 94 35.5 86 38.5 C88.5 33 88.5 27 86 21.5 Z" fill="#f3dc9b" />
              <path d="M20 30 C24 25 28 22 32 20.5 L32 39.5 C28 38 24 35 20 30 Z" fill="#c7cdf0" />
              <circle cx="62" cy="30" r="7.5" fill="#1d2a6e" stroke="#f3dc9b" strokeWidth="2.5" />
              <circle cx="59.5" cy="27.5" r="2" fill="#e9eeff" opacity=".8" />
            </svg>
          </span>
        </span>
      </a>
    </div>
  );
}
