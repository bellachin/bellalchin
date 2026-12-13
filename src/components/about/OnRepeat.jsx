import { useEffect, useRef, useState } from 'react';
import { songs } from '../../data/about.js';
import { asset } from '../../hooks/useImageExists.js';
import { loadSpotifyApi, trackUri } from './spotify.js';
import { useSpotifyArt } from './useSpotifyArt.js';
import '@fontsource/silkscreen/latin-400.css';
import '@fontsource/silkscreen/latin-700.css';
import './OnRepeat.css';

const fmt = ms => {
  if (!ms) return '0:00';
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const searchUrl = s => `https://open.spotify.com/search/${encodeURIComponent(`${s.title} ${s.artist}`)}`;
const HEARTS_KEY = 'on-repeat-hearts';

// Pixel icons: '#' is the outline colour, 'o' the fill colour, '.' is empty.
const GRIDS = {
  prev: ['#...#...#', '#..##..##', '#.###.###', '#########', '#.###.###', '#..##..##', '#...#...#'],
  next: ['#...#...#', '##..##..#', '###.###.#', '#########', '###.###.#', '##..##..#', '#...#...#'],
  play: ['##.....', '#o##...', '#ooo##.', '#ooooo#', '#ooo##.', '#o##...', '##.....'],
  pause: ['##...##', '##...##', '##...##', '##...##', '##...##', '##...##', '##...##'],
  stop: ['#######', '#ooooo#', '#ooooo#', '#ooooo#', '#ooooo#', '#ooooo#', '#######'],
  heart: ['.##.##.', '#oo#oo#', '#ooooo#', '.#ooo#.', '..#o#..', '...#...'],
  heartOff: ['.##.##.', '#..#..#', '#.....#', '.#...#.', '..#.#..', '...#...'],
  star: ['..#..', '..#..', '#####', '..#..', '..#..'],
  menu: ['#######', '.......', '#######', '.......', '#######']
};

function Px({ name, className = '' }) {
  const rows = GRIDS[name];
  const w = rows[0].length;
  const h = rows.length;
  const cells = [];
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== '.') cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className={c === 'o' ? 'px-fill' : undefined} />);
    })
  );
  return (
    <svg className={`px-icon ${className}`} viewBox={`0 0 ${w} ${h}`} width={w * 3} height={h * 3} shapeRendering="crispEdges" aria-hidden="true">
      {cells}
    </svg>
  );
}

// Fallback cover: a pixel crescent moon in a starry square, drawn once.
const MOON_CELLS = (() => {
  const out = [];
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 20; x++) {
      const inMoon = (x - 9.5) ** 2 + (y - 10) ** 2 < 49;
      const inBite = (x - 12.5) ** 2 + (y - 8) ** 2 < 36;
      if (inMoon && !inBite) out.push([x, y, 'm']);
    }
  [[2, 2], [16, 3], [17, 15], [3, 16], [14, 18], [6, 1], [18, 9]].forEach(([x, y]) => out.push([x, y, 's']));
  return out;
})();

function PixelMoon() {
  return (
    <svg className="px-moon" viewBox="0 0 20 20" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="20" height="20" fill="#1b1460" />
      {MOON_CELLS.map(([x, y, t]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={t === 'm' ? '#f0b7e8' : '#ffffff'} />
      ))}
    </svg>
  );
}

// Album art, or the pixel moon while it loads or when a song has no link.
function Art({ song, className = '' }) {
  const art = useSpotifyArt(song.spotify, song.art ? asset(song.art) : null);
  return <span className={`art ${className}`}>{art ? <img src={art} alt="" loading="lazy" /> : <PixelMoon />}</span>;
}

function Dots() {
  return (
    <span className="px-dots" aria-hidden="true">
      <i />
      <i />
      <i />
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
  const play = () => {
    if (!uri) return window.open(searchUrl(song), '_blank', 'noopener');
    const c = controllerRef.current;
    if (!c) return flash('Player still loading');
    if (!player.paused) return;
    if (player.position && c.resume) c.resume();
    else if (c.play) c.play();
    else c.togglePlay();
  };
  const pause = () => {
    const c = controllerRef.current;
    if (c && !player.paused) (c.pause ? c.pause() : c.togglePlay());
  };
  const stop = () => {
    const c = controllerRef.current;
    if (!c) return;
    if (!player.paused) (c.pause ? c.pause() : c.togglePlay());
    c.seek(0);
    setPlayer(p => ({ ...p, paused: true, position: 0 }));
  };
  const commitSeek = () => {
    if (!scrubbing.current) return;
    scrubbing.current = false;
    const v = scrubVal;
    setScrubVal(null);
    if (v != null && player.duration) controllerRef.current?.seek(((v / 100) * player.duration) / 1000);
  };
  const toggleHeart = title => setHearts(h => (h.includes(title) ? h.filter(t => t !== title) : [...h, title]));

  const pct = player.duration ? (player.position / player.duration) * 100 : 0;

  return (
    <div className="on-repeat">
      {/* now playing window */}
      <section className="px-window" aria-labelledby="music-title">
        <header className="px-bar">
          <Dots />
          <h2 id="music-title">On_repeat.app</h2>
          <span className="px-owner" aria-hidden="true">
            Bella
            <Px name="menu" />
          </span>
        </header>
        <div className="px-body">
          <div className="px-now" aria-live="polite">
            <div className="px-frame" key={`art-${song.title}`}>
              <Art song={song} className="px-cover" />
            </div>
            <div className="px-info">
              <div className="px-swap" key={song.title}>
                <h3 className="px-title">{song.title}</h3>
                <p className="px-artist">{song.artist}</p>
              </div>
              <div className="px-seek">
                <input
                  type="range"
                  className="px-range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={scrubVal ?? pct}
                  style={{ '--pct': `${scrubVal ?? pct}%` }}
                  disabled={!uri || !player.duration}
                  aria-label={`Seek in ${song.title}`}
                  aria-valuetext={`${fmt(player.position)} of ${fmt(player.duration)}`}
                  onChange={e => {
                    scrubbing.current = true;
                    setScrubVal(Number(e.target.value));
                  }}
                  onPointerUp={commitSeek}
                  onKeyUp={commitSeek}
                  onBlur={commitSeek}
                />
                <span className="px-time">
                  {fmt(player.position)}
                  <span aria-hidden="true"> / </span>
                  {fmt(player.duration)}
                </span>
              </div>
              <div className="px-controls">
                <button type="button" onClick={() => go(-1)} aria-label="Previous song">
                  <Px name="prev" />
                </button>
                <button
                  type="button"
                  className={!player.paused ? 'is-on' : ''}
                  onClick={play}
                  aria-label={uri ? 'Play' : `Find ${song.title} on Spotify`}
                >
                  <Px name="play" />
                </button>
                <button type="button" className={player.paused && player.position ? 'is-on' : ''} onClick={pause} aria-label="Pause">
                  <Px name="pause" />
                </button>
                <button type="button" onClick={stop} aria-label="Stop">
                  <Px name="stop" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next song">
                  <Px name="next" />
                </button>
              </div>
            </div>
          </div>
          <div className={`px-embed${uri ? '' : ' is-empty'}`}>
            <div ref={embedRef} />
            {!uri && (
              <a className="px-embed-note" href={searchUrl(song)} target="_blank" rel="noreferrer">
                Not linked yet. Find it on Spotify
              </a>
            )}
            {status === 'error' && uri && (
              <a className="px-embed-note" href={song.spotify} target="_blank" rel="noreferrer">
                Player unavailable. Open in Spotify
              </a>
            )}
          </div>
        </div>
      </section>

      {/* playlist window */}
      <section className="px-window px-playlist" aria-labelledby="playlist-title">
        <header className="px-bar">
          <Dots />
          <h3 id="playlist-title">Top_6.txt</h3>
          <span className="px-owner" aria-hidden="true">
            <Px name="star" />
            {songs.length} songs
          </span>
        </header>
        <div className="px-body">
          <ul className="px-list">
            {songs.map((s, i) => {
              const on = hearts.includes(s.title);
              const current = i === index;
              return (
                <li key={s.title} className={current ? 'is-current' : ''}>
                  <button type="button" className="px-song" onClick={() => choose(i)} aria-current={current ? 'true' : undefined}>
                    <span className="px-num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Art song={s} className="px-song-art" />
                    <span className="px-song-text">
                      <span className="px-song-title">{s.title}</span>
                      <span className="px-song-artist">{s.artist}</span>
                    </span>
                    {current && !player.paused && (
                      <span className="px-eq" aria-label="Playing">
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    className={`px-heart${on ? ' is-on' : ''}`}
                    onClick={() => toggleHeart(s.title)}
                    aria-pressed={on}
                    aria-label={`Love ${s.title}`}
                  >
                    <Px name={on ? 'heart' : 'heartOff'} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <p className="or-note meta">
        Plays through Spotify: a 30-second preview, or the full song if you’re logged in to Spotify in this browser.
        {toast && <span className="or-toast"> {toast}</span>}
      </p>
    </div>
  );
}
