import { useState } from 'react';
import Section from './Section.jsx';
import { skills } from '../../data/site.js';
import './Skills.css';

// Hovering a pill dims the others in its group, instead of lifting it.
export default function Skills() {
  const [focus, setFocus] = useState(null);
  return (
    <Section id="skills" title="What I work with" meta={`${skills.reduce((n, g) => n + g.items.length, 0)} tools`}>
      <div className="skill-groups">
        {skills.map((g, gi) => (
          <div key={g.group} className="skill-group" data-reveal="fade" style={{ '--i': gi }}>
            <h3>{g.group}</h3>
            <ul className={`pills${focus?.[0] === gi ? ' has-focus' : ''}`}>
              {g.items.map((s, si) => (
                <li
                  key={s}
                  className={`pill${focus?.[0] === gi && focus[1] === si ? ' is-focus' : ''}`}
                  style={{ '--j': si }}
                  onPointerEnter={() => setFocus([gi, si])}
                  onPointerLeave={() => setFocus(null)}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
