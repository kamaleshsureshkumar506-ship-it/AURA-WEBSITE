import type { FeatureItem, ScreenshotItem } from '../types/release';

/**
 * Features strictly matching VYBRIX's actual Android implementation.
 */
export const AURA_FEATURES: FeatureItem[] = [
  {
    id: 'offline-playback',
    title: 'Offline Music Playback',
    badge: 'Media3 ExoPlayer',
    description:
      'Play local MP3, FLAC, WAV, AAC, and OGG files with gapless queue transitions, background MediaSessionService playback, sleep timer, and track bookmarks.',
  },
  {
    id: 'premium-audio',
    title: '32-bit Float & Spatial Studio',
    badge: 'Real-Time DSP',
    description:
      'Optional 32-bit float PCM processing with Mid/Side stereo width, Orbit 3D, Sweep, Figure-8, Front/Back, Wander, Schroeder Room Reverb, Speaker-Safe mode, and anti-clipping limiter.',
  },
  {
    id: 'library-management',
    title: 'Music Library Management',
    badge: 'MediaStore',
    description:
      'Fast local device scanning organized by Songs, Albums, Artists, Genres, and Folders with instant search, sorting, folder exclusions, and embedded artwork.',
  },
  {
    id: 'playlists-queue',
    title: 'Playlists & Drag-Reorder Queue',
    badge: 'Gapless Queue',
    description:
      'Create and manage local playlists, mark favorites, and reorder your active playback queue with drag-and-drop handles, Repeat All, Repeat One, and Shuffle.',
  },
  {
    id: 'equalizer',
    title: '10-Band Equalizer',
    badge: 'DynamicsProcessing',
    description:
      'Hardware-backed 10-band ISO equalizer (31 Hz to 16 kHz) with dedicated Bass and Treble shelf boosts plus a brickwall output limiter on Android 9+.',
  },
  {
    id: 'listening-history',
    title: 'Listening History & Insights',
    badge: '100% Local',
    description:
      'Track local play counts, listening time, top tracks, top artists, and recently played songs completely offline with one-tap reset.',
  },
  {
    id: 'bluetooth-controls',
    title: 'Bluetooth & Headset Controls',
    badge: 'A2DP / Wired',
    description:
      'Live output route detection for Bluetooth, wired USB-C/3.5mm, and built-in speaker with headset button controls, automatic unplug pause, and Speaker-Safe protection.',
  },
  {
    id: 'offline-ai',
    title: 'Offline AI Music Assistant',
    badge: 'No Cloud Required',
    description:
      'On-device natural-language library search, explainable similar-song ranking, duration-aware smart playlists, and conservative Studio EQ suggestions—zero internet required.',
  },
];

export const SCREENSHOT_ITEMS: ScreenshotItem[] = [
  {
    id: 'home',
    title: 'Home & Quick Mixes',
    description: 'Personalized offline home screen with Continue Listening, Similar Songs, and Most Played.',
    src: '/screenshots/home.png',
    alt: 'VYBRIX Android Home screen showing Shuffle All, Continue Listening, and Similar Songs',
  },
  {
    id: 'now-playing',
    title: 'Now Playing',
    description: 'Full-screen player with embedded album art, format badge, speed controls, and seek bar.',
    src: '/screenshots/now-playing.png',
    alt: 'VYBRIX Now Playing screen displaying track artwork, MP3 320 kbps badge, and playback controls',
  },
  {
    id: 'audio-studio',
    title: 'Audio Studio & Assistant',
    description: 'Intelligent Studio Assistant, Source Quality analyzer, Output Device routing, and Spatial/EQ controls.',
    src: '/screenshots/audio-studio.png',
    alt: 'VYBRIX Audio Studio screen with Intelligent Studio Assistant and Source Quality details',
  },
  {
    id: 'library',
    title: 'Music Library',
    description: 'Browse local audio by Songs, Albums, Artists, Genres, and Folders with instant search.',
    src: '/screenshots/library.png',
    alt: 'VYBRIX Music Library screen listing local songs with search and sort filters',
  },
  {
    id: 'playlists',
    title: 'Playlists',
    description: 'Smart playlists (Favorites, Most Played, Recently Played) alongside custom user playlists.',
    src: '/screenshots/playlists.png',
    alt: 'VYBRIX Playlists screen with Smart Playlists and Custom Playlists',
  },
  {
    id: 'settings',
    title: 'Settings & Privacy',
    description: '100% offline privacy controls, library rescan, Audio Studio shortcut, and OLED theme info.',
    src: '/screenshots/settings.png',
    alt: 'VYBRIX Settings screen showing Audio Studio Controls, Theme, Library Management, and Privacy',
  },
];
