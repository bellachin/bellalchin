// About Me page content. Edit this file to update photos, songs and copy.

export const aboutIntro = [
  'I grew up loving both technology and games, and I still can’t pick one.',
  'Most days, I’m debugging code or figuring out what the data is telling me. Most nights, I’m queuing ranked with friends and questioning my teammates’ decisions.',
  'I’m always looking for opportunities to learn, collaborate, and build something useful for either myself or my community.'
];

// Carousel photos. To add one, put it in public/photos/gallery/ (JPG, under 400 KB,
// about 1200 px on the long side) and add a line below. `src` has no leading slash.
export const gallery = [
  { src: 'photos/gallery/01.jpg', caption: 'mt. fuji from trip to japan', alt: 'Mount Fuji behind a pagoda in Japan' },
  { src: 'photos/gallery/02.jpg', caption: 'bts concert', alt: 'A BTS concert stage lit up in a packed stadium' },
  { src: 'photos/gallery/03.jpg', caption: 'stars from cape cod', alt: 'Stars over Cape Cod at night' },
  { src: 'photos/gallery/04.jpg', caption: 'some aqua valorant gaming', alt: 'A VALORANT scoreboard from game night' },
  { src: 'photos/gallery/05.jpg', caption: 'chitown', alt: 'Bella taking a selfie at the Bean in Chicago' },
  { src: 'photos/gallery/06.jpg', caption: 'recent  eats', alt: 'A tuna poke bowl' },
  { src: 'photos/gallery/07.jpg', caption: 'life @ co-op', alt: 'Bella and co-op friends under a neon sign' },
  { src: 'photos/gallery/08.jpg', caption: 'PawHacks', alt: 'Bella on stage at PawHacks in front of the sponsors slide' },
  { src: 'photos/gallery/09.jpg', caption: 'fav animal', alt: 'A fluffy white Samoyed up close' }
];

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
  {
    title: 'Never Let Go',
    artist: 'LNGSHOT',
    spotify: 'https://open.spotify.com/track/37xebnhvUyM8VyyDDeo65d'
  },
  {
    title: 'Joyride',
    artist: 'CORTIS',
    spotify: 'https://open.spotify.com/track/6T17ZI0glfM2IGLdUwtnLK'
  },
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

// Off the clock. Each item is one thing you might catch me doing; `link` is optional.
export const offTheClock = {
  lead: 'Catch me doing one of the following:',
  items: [
    { text: 'eating (check out my Beli ', link: { label: '@snazzyhoes', href: 'https://beliapp.co/profile/snazzyhoes' }, after: ')' },
    { text: 'playing Valorant for 5 years and still hardstuck Diamond' }
  ],
  // Screenshot of the Beli profile shown beside the list (public/photos/beli.jpg).
  beli: {
    href: 'https://beliapp.co/profile/snazzyhoes',
    image: 'photos/beli.jpg',
    alt: 'Bella’s Beli profile: @snazzyhoes, top 5% worldwide, 359 restaurants been',
    caption: '359 restaurants and counting'
  },
  // Valorant rank history screenshot (public/photos/valorant-rank.jpg).
  rank: {
    image: 'photos/valorant-rank.jpg',
    alt: 'Valorant ranked history for 2026: peak Diamond 2, with Diamond 1 and 2 every act',
    caption: 'Peak Diamond 2, still climbing'
  }
};
