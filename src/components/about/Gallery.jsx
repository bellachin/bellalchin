import CircularGallery from '../bits/CircularGallery.jsx';
import { gallery, placeholderCaptions } from '../../data/about.js';
import { asset } from '../../hooks/useImageExists.js';
import { hasWebGL, useFinePointer, useReducedMotion } from '../../hooks/useMedia.js';
import './Gallery.css';

// TODO(photo): carousel photos come from `gallery` in src/data/about.js.
const PLACEHOLDER = asset('photos/placeholder-gallery.svg');

export default function Gallery() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const items = gallery.length
    ? gallery.map(g => ({ image: asset(g.src), text: g.caption, alt: g.alt }))
    : placeholderCaptions.map(text => ({ image: PLACEHOLDER, text, alt: '' }));
  const live = !reduced && hasWebGL();

  if (!live) {
    return (
      <ul className="gallery-row" tabIndex={0} aria-label="Photos, scrollable">
        {items.map((it, i) => (
          <li key={i}>
            <img src={it.image} alt={it.alt} loading="lazy" width="800" height="1000" />
            <span className="meta">{it.text}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="gallery-stage">
      <CircularGallery
        items={items}
        bend={fine ? 2.4 : 1.2}
        textColor="#e9eeff"
        font="600 26px 'Instrument Sans Variable'"
        fontUrl=""
        borderRadius={0.06}
        scrollEase={0.06}
        itemAspect={0.8}
        openOnClick={false}
      />
      <p className="meta gallery-hint">Drag or scroll sideways</p>
    </div>
  );
}
