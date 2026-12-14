import { useEffect, useState } from 'react';
import Counter from '../bits/Counter.jsx';
import { graduation } from '../../data/about.js';
import './Countdown.css';

const parts = ms => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
};

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = graduation.getTime() - now;
  if (left <= 0) {
    return <p className="countdown-done">Graduated · Class of 2027</p>;
  }
  const p = parts(left);
  const units = [
    ['days', p.days, 3],
    ['hours', p.hours, 2],
    ['minutes', p.minutes, 2],
    ['seconds', p.seconds, 2]
  ];
  const summary = `${p.days} days and ${p.hours} hours until graduation on May 6, 2027`;

  return (
    <div className="countdown">
      <p className="sr-only">{summary}</p>
      <div className="countdown-row" aria-hidden="true">
        {units.map(([label, value, digits]) => (
          <div className="cd-unit" key={label}>
            <Counter value={value} minDigits={digits} fontSize={64} duration={0.5} bounce={0.15} intro={label !== 'seconds'} />
            <span className="meta">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-caption">until I graduate from Northeastern · May 6, 2027</p>
    </div>
  );
}
