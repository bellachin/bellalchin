import Section from './Section.jsx';
import { certs } from '../../data/site.js';
import './Certs.css';

export default function Certs() {
  return (
    <Section id="certs" title="Certifications" meta="Scroll sideways">
      <ul className="cert-row" data-reveal="left" tabIndex={0} aria-label="Certifications, scrollable">
        {certs.map(([name, issuer, when]) => (
          <li key={name} className="cert surface">
            <span className="meta">{[issuer, when].filter(Boolean).join(' · ')}</span>
            <h3>{name}</h3>
          </li>
        ))}
      </ul>
    </Section>
  );
}
