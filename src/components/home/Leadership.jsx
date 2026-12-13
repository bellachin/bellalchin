import Section from './Section.jsx';
import { leadership } from '../../data/site.js';
import './Leadership.css';

export default function Leadership() {
  return (
    <Section id="leadership" title="Community & Leadership" meta="Clubs & organizations I’ve been involved with">
      <div className="lead-list">
        {leadership.map((item, i) => (
          <article key={item.name} className="lead" data-reveal style={{ '--i': i % 2 }}>
            <div className="lead-head">
              <h3>{item.name}</h3>
              <p className="meta">{item.when}</p>
              {item.note && <p className="lead-note">{item.note}</p>}
              {item.tags && (
                <ul className="tags">
                  {item.tags.map(t => (
                    <li className="tag" key={t}>
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="lead-body">
              {item.blurb && <p className="lead-blurb">{item.blurb}</p>}
              <ul className="bullets">
                {item.points.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
