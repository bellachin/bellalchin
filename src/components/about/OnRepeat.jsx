import { useEffect, useRef, useState } from 'react';
import ElasticSlider from '../bits/ElasticSlider.jsx';
import { songs } from '../../data/about.js';
import { asset } from '../../hooks/useImageExists.js';
import { loadSpotifyApi, trackUri } from './spotify.js';
import { useSpotifyArt } from './useSpotifyArt.js';
import './OnRepeat.css';

const fmt = ms => {
  if (!ms) return '0:00';
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const searchUrl = s => `https://open.spotify.com/search/${encodeURIComponent(`${s.title} ${s.artist}`)}`;
const HEARTS_KEY = 'on-repeat-hearts';

const I = {
  share: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <circle cx="18" cy="18" r="2.4" />
      <path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  prev: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 6l-7 6 7 6zM20 6l-7 6 7 6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6l7 6-7 6zM13 6l7 6-7 6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 7l8 5-8 5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  pause: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 7v10M15 7v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  heart: filled => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  sparkle: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c.6 5 3 8.4 10 10-7 1.6-9.4 5-10 10-.6-5-3-8.4-10-10 7-1.6 9.4-5 10-10z" fill="currentColor" />
    </svg>
  )
};

// Album art, or a drawn fallback tile while it loads or when a song has no link.
function Art({ song, className = '' }) {
  const art = useSpotifyArt(song.spotify, song.art ? asset(song.art) : null);
  return (
    <span className={`art ${className}`}>
      {art ? (
        <img src={art} alt="" loading="lazy" />
      ) : (
        <span className="art-fallback" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="46" r="20" fill="#f3dc9b" />
            <circle cx="58" cy="40" r="18" fill="#5c6bb8" />
            <circle cx="22" cy="24" r="1.6" fill="#fff" />
            <circle cx="80" cy="70" r="1.4" fill="#fff" />
            <circle cx="74" cy="22" r="1" fill="#fff" />
          </svg>
        </span>
      )}
    </span>
  );
}

export default function OnRepeat() {
  const [index, setIndex] = useState(0);
  const [player, setPlayer] = useState({ paused: true, position: 0, duration: 0 });
  const [status, setStatus] = useState('idle');
  const [scrubVal, setScrubVal] = useState(null);
  const [toast, setToast] = useState('');
  const [hearts, setHearts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(HEARTS_KEY)) ?? songs.map(s => s.title).slice(0, 3);
    } catch {
      return [];
    }
  });
  const embedRef = useRef(null);
  const controllerRef = useRef(null);
  const scrubbing = useRef(false);
  const song = songs[index];
  const uri = trackUri(song.spotify);

  useEffect(() => {
    try {
      localStorage.setItem(HEARTS_KEY, JSON.stringify(hearts));
    } catch {
      /* private mode */
    }
  }, [hearts]);

  // Create the Spotify controller when the player first scrolls near the viewport.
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
                setPlayer({ paused: d.isPaused, position: d.position, duration: d.duration });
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

  useEffect(() => {
    setPlayer({ paused: true, position: 0, duration: 0 });
    if (controllerRef.current && uri) controllerRef.current.loadUri(uri);
  }, [uri]);

  const flash = msg => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };

  const choose = i => {
    setIndex(i);
    if (i === index && uri) controllerRef.current?.togglePlay();
  };
  const go = dir => setIndex(i => (i + dir + songs.length) % songs.length);
  const toggle = () => {
    if (!uri) return window.open(searchUrl(song), '_blank', 'noopener');
    controllerRef.current?.togglePlay();
  };
  const share = async () => {
    const url = song.spotify || searchUrl(song);
    try {
      if (navigator.share) await navigator.share({ title: `${song.title} · ${song.artist}`, url });
      else {
        await navigator.clipboard.writeText(url);
        flash('Link copied');
      }
    } catch {
      /* share cancelled */
    }
  };
  const toggleHeart = title => setHearts(h => (h.includes(title) ? h.filter(t => t !== title) : [...h, title]));

  const pct = player.duration ? (player.position / player.duration) * 100 : 0;
  const liked = hearts.includes(song.title);

  return (
    <div className="on-repeat">
      <div className="or-brand">
        <h2 id="music-title">
          <i className="or-spark">{I.sparkle}</i>On repeat
        </h2>
        <span aria-hidden="true">Bella Chin</span>
      </div>

      {/* now playing */}
      <section className="or-card or-now" aria-label="Now playing" aria-live="polite">
        <div className="or-now-info">
          <div className="or-eyebrow">
            <span>bella’s playlist</span>
            <span className="or-rule" />
          </div>
          <div className="or-swap" key={song.title}>
            <h3 className="or-title">{song.title}</h3>
            <div className="or-meta">
              <span>{song.artist}</span>
              <span className="or-time">
                {fmt(player.position)}
                {player.duration ? ` / ${fmt(player.duration)}` : ''}
              </span>
            </div>
          </div>
          <ElasticSlider
            className="or-slider"
            value={scrubVal ?? pct}
            maxValue={100}
            thumb
            thumbColor="#5c6bb8"
            ariaLabel={`Seek in ${song.title}`}
            disabled={!uri || !player.duration}
            valuePosition="none"
            thickness={3}
            activeThickness={6}
            maxStretch={30}
            rangeColor="#5c6bb8"
            trackColor="rgba(74, 31, 43, 0.22)"
            onChange={v => {
              scrubbing.current = true;
              setScrubVal(v);
            }}
            onChangeEnd={v => {
              scrubbing.current = false;
              setScrubVal(null);
              if (player.duration) controllerRef.current?.seek(((v / 100) * player.duration) / 1000);
            }}
          />
          <div className="or-controls">
            <button type="button" onClick={share} aria-label={`Share ${song.title}`}>
              {I.share}
            </button>
            <button type="button" onClick={() => go(-1)} aria-label="Previous song">
              {I.prev}
            </button>
            <button type="button" className="or-play" onClick={toggle} aria-label={!uri ? `Find ${song.title} on Spotify` : player.paused ? 'Play' : 'Pause'}>
              {player.paused ? I.play : I.pause}
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next song">
              {I.next}
            </button>
            <button type="button" className={`or-heart${liked ? ' is-on' : ''}`} onClick={() => toggleHeart(song.title)} aria-pressed={liked} aria-label={`Love ${song.title}`}>
              {I.heart(liked)}
            </button>
          </div>
        </div>
        <div className="or-now-art" key={`art-${song.title}`}>
          <Art song={song} />
        </div>
        <div className={`or-embed${uri ? '' : ' is-empty'}`}>
          <div ref={embedRef} />
          {!uri && (
            <a className="or-embed-note" href={searchUrl(song)} target="_blank" rel="noreferrer">
              This one isn’t linked yet. Find it on Spotify
            </a>
          )}
          {status === 'error' && uri && (
            <a className="or-embed-note" href={song.spotify} target="_blank" rel="noreferrer">
              Player unavailable. Open in Spotify
            </a>
          )}
        </div>
      </section>

      {/* song list */}
      <section className="or-card or-list" aria-label="Songs on repeat">
        <ul>
          {songs.map((s, i) => {
            const on = hearts.includes(s.title);
            const current = i === index;
            return (
              <li key={s.title} className={current ? 'is-current' : ''}>
                <button type="button" className="or-song" onClick={() => choose(i)} aria-current={current ? 'true' : undefined}>
                  <Art song={s} className="or-song-art" />
                  <span className="or-song-text">
                    <span className="or-song-title">{s.title}</span>
                    <span className="or-song-artist">{s.artist}</span>
                  </span>
                  {current && !player.paused && (
                    <span className="or-eq" aria-label="Playing">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  className={`or-heart${on ? ' is-on' : ''}`}
                  onClick={() => toggleHeart(s.title)}
                  aria-pressed={on}
                  aria-label={`Love ${s.title}`}
                >
                  {I.heart(on)}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="or-note meta">
        Plays through Spotify: a 30-second preview, or the full song if you’re logged in to Spotify in this browser.
        {toast && <span className="or-toast"> {toast}</span>}
      </p>
    </div>
  );
}
