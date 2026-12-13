// About Me page content. Edit this file to update photos, songs and copy.

// DRAFT: rewrite in your own voice.
export const aboutIntro = [
  'I grew up loving both spreadsheets and sketchbooks, and I still can’t pick one.',
  'Most days I’m somewhere between a SQL query and a Figma file, and most nights I’m queuing ranked with friends.',
  'I care about building things that make people feel welcome: first-time hackers, new TAs, anyone opening a tool for the first time.'
];

// TODO(photo): add carousel photos.
// 1. Put each photo in public/photos/gallery/ (JPG or WebP, under 400 KB, at least 1200 px on the long side).
// 2. Add one entry per photo below, for example:
//    { src: 'photos/gallery/01.jpg', caption: 'Boston, fall 2025', alt: 'Bella on the Charles River' },
// `src` is relative to the site root, with no leading slash.
// While this list is empty, the carousel shows "photo coming soon" placeholders.
export const gallery = [];

export const placeholderCaptions = ['Boston', 'PawHacks', 'Co-op life', 'Game night', 'Campus', 'Off the clock'];

// Songs on repeat. Add a song with its Spotify track link to make it playable.
// Songs without a link still show and open a Spotify search instead.
// Album art comes from Spotify automatically. To use your own picture instead, add
// `art: 'music/love-is-blind.jpg'` and put the image in public/music/ (square, at least 400 px).
export const songs = [
  {
    title: 'Love Is Blind',
    artist: 'CODE KUNST ft. Jungkook',
    spotify: 'https://open.spotify.com/track/6DBSLZM0XwIeRtlb5RaFw7'
  },
  {
    title: 'Beep Beep',
    artist: 'LNGSHOT',
    spotify: 'https://open.spotify.com/track/5Mt7NIYiJohBRRmZgXRyNJ'
  },
  { title: 'Never Let Go', artist: 'LNGSHOT', spotify: '' },
  { title: 'Joyride', artist: 'CORTIS', spotify: '' },
  {
    title: 'anything 4 u',
    artist: 'LANY',
    spotify: 'https://open.spotify.com/track/4M1wfKr9MlDT2jVgDCMAnA'
  },
  {
    title: 'you!',
    artist: 'LANY',
    spotify: 'https://open.spotify.com/track/2VMhO32IsyhshnUoKhjCBE'
  }
];

// Graduation: May 6, 2027, midnight Eastern Time (EDT, UTC-4).
export const graduation = new Date('2027-05-06T00:00:00-04:00');

export const offTheClock =
  'Esports, game marketing, player engagement, online communities, digital storytelling and content creation. I play VALORANT, League of Legends and Teamfight Tactics.';
