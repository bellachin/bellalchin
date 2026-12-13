import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Section from './Section.jsx';
import { education, resume } from '../../data/site.js';
import './Education.css';

// The resume link shows only once public/resume.pdf exists. A missing file is served as
// the HTML app shell, so check the content type rather than the status code.
function useResumeUrl() {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (!resume) return;
    const href = import.meta.env.BASE_URL + resume;
    let live = true;
    fetch(href, { method: 'HEAD' })
      .then(r => {
        if (live && r.ok && (r.headers.get('content-type') || '').includes('pdf')) setUrl(href);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return url;
}

export default function Education() {
  const resumeUrl = useResumeUrl();
  return (
    <Section id="education" title="Education" meta={education.when}>
      <div className="edu">
        <div className="edu-main" data-reveal>
          <h3>{education.school}</h3>
          <p className="meta">{education.college}</p>
          <p className="edu-degree">{education.degree}</p>
          <ul className="tags">
            {education.honors.map(h => (
              <li className="tag" key={h}>
                {h}
              </li>
            ))}
          </ul>
          <div className="edu-links">
            {resumeUrl && (
              <a className="btn btn-primary edu-resume" href={resumeUrl} download="Bella-Chin-Resume.pdf">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                </svg>
                Download my resume
              </a>
            )}
            <Link className="edu-more draw-link" to="/about">
              More about me, off the resume
            </Link>
          </div>
        </div>
        <div className="edu-side" data-reveal style={{ '--i': 1 }}>
          <h3 className="edu-sub">Relevant coursework</h3>
          <p className="edu-courses">{education.coursework.join(' · ')}</p>
          <h3 className="edu-sub">Clubs</h3>
          <ul className="edu-clubs">
            {education.clubs.map(([name, role]) => (
              <li key={name}>
                <span>{name}</span>
                {role && <span className="meta">{role}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
