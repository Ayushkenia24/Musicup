import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import lamejs from '@breezystack/lamejs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const coversDir = path.join(root, 'src', 'assets', 'covers');
const songsDir = path.join(root, 'src', 'assets', 'songs');
const iconsDir = path.join(root, 'src', 'assets', 'icons');

const albums = [
  {
    id: 'starboy',
    title: 'Starboy',
    artist: 'The Weeknd',
    cover: 'starboy.svg',
    audio: 'starboy.mp3',
    colors: ['#1005ff', '#ff2a68', '#06030f'],
    freq: 196,
    bpm: 93,
  },
  {
    id: 'demons',
    title: 'Demons',
    artist: 'Imagine Dragons',
    cover: 'demons.svg',
    audio: 'demons.mp3',
    colors: ['#894253', '#234a65', '#120c14'],
    freq: 164,
    bpm: 90,
  },
  {
    id: 'mouth-of-the-river',
    title: 'Mouth of the river',
    artist: 'Imagine Dragons',
    cover: 'mouth-of-the-river.svg',
    audio: 'mouth-of-the-river.mp3',
    colors: ['#0bd3d3', '#126f8c', '#071116'],
    freq: 146,
    bpm: 101,
  },
  {
    id: 'ghost-stories',
    title: 'Ghost Stories',
    artist: 'Coldplay',
    cover: 'ghost-stories.svg',
    audio: 'ghost-stories.mp3',
    colors: ['#c7d3ff', '#354b80', '#060914'],
    freq: 220,
    bpm: 84,
  },
  {
    id: 'sparks',
    title: 'Sparks',
    artist: 'Coldplay',
    cover: 'sparks.svg',
    audio: 'sparks.mp3',
    colors: ['#f5b335', '#f35a28', '#160a02'],
    freq: 175,
    bpm: 78,
  },
  {
    id: 'viva-la-vida',
    title: 'Viva La Vida',
    artist: 'Coldplay',
    cover: 'viva-la-vida.svg',
    audio: 'viva-la-vida.mp3',
    colors: ['#b98642', '#c83920', '#0a0704'],
    freq: 233,
    bpm: 138,
  },
  {
    id: 'hymn-for-the-weekend',
    title: 'Hymn for the weekend',
    artist: 'Coldplay',
    cover: 'hymn-for-the-weekend.svg',
    audio: 'hymn-for-the-weekend.mp3',
    colors: ['#3fd3a6', '#7255ec', '#0b1021'],
    freq: 208,
    bpm: 94,
  },
  {
    id: 'pain',
    title: 'Pain',
    artist: 'Ryan Jones',
    cover: 'pain.svg',
    audio: 'pain.mp3',
    colors: ['#ff9bd7', '#9a6bf4', '#100716'],
    freq: 185,
    bpm: 86,
  },
  {
    id: 'midnight-city',
    title: 'Midnight City',
    artist: 'M83',
    cover: 'midnight-city.svg',
    audio: 'midnight-city.mp3',
    colors: ['#ffcf54', '#2948ff', '#060816'],
    freq: 247,
    bpm: 105,
  },
  {
    id: 'instant-crush',
    title: 'Instant Crush',
    artist: 'Daft Punk',
    cover: 'instant-crush.svg',
    audio: 'instant-crush.mp3',
    colors: ['#e5513f', '#f4bd4f', '#130808'],
    freq: 155,
    bpm: 110,
  },
  {
    id: 'after-hours',
    title: 'After Hours',
    artist: 'Nova Lane',
    cover: 'after-hours.svg',
    audio: 'after-hours.mp3',
    colors: ['#b5073b', '#5e0b7c', '#100308'],
    freq: 207,
    bpm: 112,
  },
  {
    id: 'ocean-drive',
    title: 'Ocean Drive',
    artist: 'Luna Bay',
    cover: 'ocean-drive.svg',
    audio: 'ocean-drive.mp3',
    colors: ['#10e0d0', '#f7698b', '#031820'],
    freq: 174,
    bpm: 100,
  },
  {
    id: 'electric-feel',
    title: 'Electric Feel',
    artist: 'MGMT',
    cover: 'electric-feel.svg',
    audio: 'electric-feel.mp3',
    colors: ['#ffe156', '#00a878', '#0f1504'],
    freq: 213,
    bpm: 103,
  },
  {
    id: 'crimson-sky',
    title: 'Crimson Sky',
    artist: 'Aria North',
    cover: 'crimson-sky.svg',
    audio: 'crimson-sky.mp3',
    colors: ['#ec2246', '#f49f0a', '#150405'],
    freq: 138,
    bpm: 96,
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    artist: 'JVKE',
    cover: 'golden-hour.svg',
    audio: 'golden-hour.mp3',
    colors: ['#ffd166', '#ef476f', '#171006'],
    freq: 261,
    bpm: 95,
  },
  {
    id: 'northern-lights',
    title: 'Northern Lights',
    artist: 'Atlas Echo',
    cover: 'northern-lights.svg',
    audio: 'northern-lights.mp3',
    colors: ['#7cf7d4', '#5773ff', '#061117'],
    freq: 190,
    bpm: 89,
  },
];

fs.mkdirSync(coversDir, { recursive: true });
fs.mkdirSync(songsDir, { recursive: true });
fs.mkdirSync(iconsDir, { recursive: true });

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function coverSvg(album, index) {
  const [a, b, c] = album.colors;
  const titleLines = album.title.length > 13 ? album.title.split(' ') : [album.title];
  const brush = Array.from({ length: 16 }, (_, brushIndex) => {
    const y = 110 + ((brushIndex * 47 + index * 31) % 390);
    const x = -40 + ((brushIndex * 79 + index * 17) % 260);
    const width = 260 + ((brushIndex * 19) % 240);
    const opacity = 0.1 + ((brushIndex % 5) * 0.045);
    const rotate = -18 + ((brushIndex * 11 + index * 7) % 36);
    return `<rect x="${x}" y="${y}" width="${width}" height="22" rx="11" fill="#fff" opacity="${opacity.toFixed(
      2,
    )}" transform="rotate(${rotate} 320 320)" />`;
  }).join('');

  const titleText = titleLines
    .slice(0, 3)
    .map((line, lineIndex) => {
      const y = 294 + lineIndex * 70;
      const size = titleLines.length === 1 ? 70 : 58;
      return `<text x="320" y="${y}" text-anchor="middle" font-size="${size}" font-family="Inter, Arial, sans-serif" font-weight="900" fill="#ffffff" letter-spacing="0">${escapeXml(
        line.toUpperCase(),
      )}</text>`;
    })
    .join('');

  return `<svg width="640" height="640" viewBox="0 0 640 640" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="base-${album.id}" x1="88" y1="47" x2="587" y2="594" gradientUnits="userSpaceOnUse">
      <stop stop-color="${a}"/>
      <stop offset="0.52" stop-color="${b}"/>
      <stop offset="1" stop-color="${c}"/>
    </linearGradient>
    <radialGradient id="halo-${album.id}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${210 + index * 12} ${190 + index * 7}) rotate(52) scale(470)">
      <stop stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="0.38" stop-color="${a}" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <filter id="noise-${album.id}" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.2"/>
      </feComponentTransfer>
    </filter>
  </defs>
  <rect width="640" height="640" rx="34" fill="url(#base-${album.id})"/>
  <rect width="640" height="640" rx="34" fill="url(#halo-${album.id})"/>
  <circle cx="${454 - index * 3}" cy="${152 + index * 5}" r="${120 + (index % 4) * 18}" fill="#ffffff" opacity="0.12"/>
  <circle cx="${124 + index * 11}" cy="${474 - index * 4}" r="${92 + (index % 3) * 14}" fill="#ffffff" opacity="0.08"/>
  <g opacity="0.92">${brush}</g>
  <path d="M75 ${455 - index * 4} C170 ${364 + index * 8} 284 ${525 - index * 6} 398 ${421 + index * 3} C477 ${349 + index * 4} 533 ${404 - index * 2} 580 ${346 + index * 4}" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
  <g filter="url(#noise-${album.id})">
    <rect width="640" height="640" rx="34" fill="#ffffff"/>
  </g>
  <text x="320" y="118" text-anchor="middle" font-size="26" font-family="Inter, Arial, sans-serif" font-weight="700" fill="#ffffff" opacity="0.84" letter-spacing="0">${escapeXml(
    album.artist.toUpperCase(),
  )}</text>
  ${titleText}
  <text x="320" y="552" text-anchor="middle" font-size="19" font-family="Inter, Arial, sans-serif" font-weight="700" fill="#ffffff" opacity="0.7" letter-spacing="0">STUDIO EDIT</text>
</svg>`;
}

function writeCover(album, index) {
  fs.writeFileSync(path.join(coversDir, album.cover), coverSvg(album, index));
}

function writeAvatar() {
  const avatar = `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="96" height="96" rx="48" fill="#151515"/>
  <circle cx="48" cy="34" r="16" fill="#b6bdca"/>
  <path d="M22 82c5.8-17.8 16-26.6 26-26.6S68.2 64.2 74 82" fill="#2f3746"/>
  <circle cx="42" cy="33" r="3" fill="#111"/>
  <circle cx="54" cy="33" r="3" fill="#111"/>
  <path d="M40 43c4.3 3.2 10.6 3.2 15.2 0" stroke="#111" stroke-width="3" stroke-linecap="round"/>
</svg>`;
  fs.writeFileSync(path.join(iconsDir, 'user-avatar.svg'), avatar);
}

function encodeMp3(album, index) {
  const sampleRate = 44100;
  const seconds = 26 + (index % 5) * 2;
  const totalSamples = sampleRate * seconds;
  const blockSize = 1152;
  const encoder = new lamejs.Mp3Encoder(1, sampleRate, 64);
  const chunks = [];
  const rootFreq = album.freq;
  const beatHz = album.bpm / 60;

  for (let offset = 0; offset < totalSamples; offset += blockSize) {
    const size = Math.min(blockSize, totalSamples - offset);
    const samples = new Int16Array(size);

    for (let i = 0; i < size; i += 1) {
      const sampleIndex = offset + i;
      const t = sampleIndex / sampleRate;
      const fadeIn = Math.min(1, t / 1.4);
      const fadeOut = Math.min(1, (seconds - t) / 1.8);
      const envelope = Math.max(0, Math.min(fadeIn, fadeOut));
      const pulse = Math.pow(Math.max(0, Math.sin(2 * Math.PI * beatHz * t)), 10);
      const wobble = Math.sin(2 * Math.PI * 0.08 * t + index) * 4;
      const lead = Math.sin(2 * Math.PI * (rootFreq + wobble) * t);
      const fifth = Math.sin(2 * Math.PI * rootFreq * 1.5 * t + Math.sin(t * 0.7));
      const bass = Math.sin(2 * Math.PI * (rootFreq / 2) * t);
      const pad = Math.sin(2 * Math.PI * (rootFreq / 4) * t + Math.sin(t * 0.21) * 2);
      const value = (lead * 0.28 + fifth * 0.13 + bass * 0.22 + pad * 0.17 + pulse * 0.12) * envelope;
      samples[i] = Math.max(-32768, Math.min(32767, Math.round(value * 32767)));
    }

    const encoded = encoder.encodeBuffer(samples);
    if (encoded.length) {
      chunks.push(Buffer.from(encoded));
    }
  }

  const flushed = encoder.flush();
  if (flushed.length) {
    chunks.push(Buffer.from(flushed));
  }

  fs.writeFileSync(path.join(songsDir, album.audio), Buffer.concat(chunks));
}

albums.forEach((album, index) => {
  writeCover(album, index);
  encodeMp3(album, index);
});

writeAvatar();

console.log(`Generated ${albums.length} covers, ${albums.length} MP3 files, and avatar artwork.`);
