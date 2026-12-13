import { useEffect, useRef, useState } from 'react';
import ElasticSlider from '../bits/ElasticSlider.jsx';
import { songs } from '../../data/about.js';
import { loadSpotifyApi, trackUri } from './spotify.js';
import './IPod.css';

const fmt = ms => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const searchUrl = song => `https://open.spotify.com/search/${encodeURIComponent(`${song.title} ${song.artist}`)}`;

const Icon = {
  prev: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor" />
    </svg>
  ),
  playpause: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5v14l9-7zM14 5h2.5v14H14zM19 5h2.5v14H19z" fill="currentColor" />
    </svg>
  )
};

// A classic click-wheel iPod that plays songs through Spotify's embed player.
export default function IPod() {
  const [index, setIndex] = useState(0);
  const [state, setState] = useState({ paused: true, position: 0, duration: 0 });
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const embedRef = useRef(null);
  const controllerRef = useRef(null);
  const scrubbing = useRef(false);
  const [scrubVal, setScrubVal] = useState(null);
  const song = songs[index];
  const uri = trackUri(song.spotify);

  // Create the Spotify controller when the iPod first scrolls near the viewport.
  useEffect(() => {
    const el = embedRef.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setStatus('loading');
        loadSpotifyApi()
          .then(api => {
            if (cancelled) return;
            const first = songs.map(s => trackUri(s.spotify)).find(Boolean);
            api.createController(el, { uri: first, width: '100%', height: 80 }, controller => {
              controllerRef.current = controller;
              controller.addListener('ready', () => setStatus('ready'));
              controller.addListener('playback_update', ev => {
                if (scrubbing.current) return;
                const d = ev.data;
                setState({ paused: d.isPaused, position: d.position, duration: d.duration });
              });
            });
          })
          .catch(() => !cancelled && setStatus('error'));
      },
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      controllerRef.current?.destroy?.();
    };
  }, []);

  // Load the selected song into the player.
  useEffect(() => {
    const c = controllerRef.current;
    setState(s => ({ ...s, position: 0, duration: 0, paused: true }));
    if (c && uri) c.loadUri(uri);
  }, [uri]);

  const go = dir => setIndex(i => (i + dir + songs.length) % songs.length);
  const toggle = () => {
    if (!uri) {
      window.open(searchUrl(song), '_blank', 'noopener');
      return;
    }
    controllerRef.current?.togglePlay();
  };

  const onKey = e => {
    if (e.target.closest('iframe')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      go(-1);
    }
  };

  const pct = state.duration ? (state.position / state.duration) * 100 : 0;

  return (
    <div className="ipod-wrap">
      <div className="ipod" role="group" aria-label="iPod: songs on repeat" onKeyDown={onKey}>
        <div className="ipod-screen">
          <div className="ipod-bar">
            <span>On Repeat</span>
            <span className="ipod-count">
              {index + 1} of {songs.length}
            </span>
          </div>
          <div className={`ipod-embed${uri ? '' : ' is-empty'}`}>
            <div ref={embedRef} />
            {!uri && (
              <a className="ipod-missing" href={searchUrl(song)} target="_blank" rel="noreferrer">
                Not linked yet. Find it on Spotify
              </a>
            )}
            {status === 'error' && uri && (
              <a className="ipod-missing" href={song.spotify} target="_blank" rel="noreferrer">
                Player unavailable. Open in Spotify
              </a>
            )}
          </div>
          <ol className="ipod-list">
            {songs.map((s, i) => (
              <li key={s.title} className={i === index ? 'is-current' : ''}>
                <button type="button" onClick={() => setIndex(i)} aria-current={i === index ? 'true' : undefined}>
                  <span className="ipod-title">{s.title}</span>
                  <span className="ipod-artist">{s.artist}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="ipod-scrub">
          <span className="ipod-time">{fmt(state.position)}</span>
          <ElasticSlider
            className="ipod-slider"
            value={scrubVal ?? pct}
            maxValue={100}
            ariaLabel={`Seek in ${song.title}`}
            disabled={!uri || !state.duration}
            valuePosition="none"
            thickness={4}
            activeThickness={8}
            maxStretch={36}
            rangeColor="#2b3256"
            trackColor="rgba(43, 50, 86, 0.18)"
            onChange={v => {
              scrubbing.current = true;
              setScrubVal(v);
            }}
            onChangeEnd={v => {
              scrubbing.current = false;
              setScrubVal(null);
              if (state.duration) controllerRef.current?.seek(((v / 100) * state.duration) / 1000);
            }}
          />
          <span className="ipod-time">{fmt(state.duration)}</span>
        </div>

        <div className="wheel">
          <a className="wheel-btn wheel-menu" href={uri ? song.spotify : searchUrl(song)} target="_blank" rel="noreferrer">
            MENU
            <span className="sr-only"> (open {song.title} in Spotify)</span>
          </a>
          <button type="button" className="wheel-btn wheel-prev" onClick={() => go(-1)} aria-label="Previous song">
            {Icon.prev}
          </button>
          <button type="button" className="wheel-btn wheel-next" onClick={() => go(1)} aria-label="Next song">
            {Icon.next}
          </button>
          <button type="button" className="wheel-btn wheel-play" onClick={toggle} aria-label={state.paused ? 'Play' : 'Pause'}>
            {Icon.playpause}
          </button>
          <button type="button" className="wheel-center" onClick={toggle} aria-label={state.paused ? 'Play' : 'Pause'} />
        </div>
      </div>
      <p className="ipod-note meta">
        Plays through Spotify: a 30-second preview, or the full song if you're logged in to Spotify in this browser.
      </p>
    </div>
  );
}
