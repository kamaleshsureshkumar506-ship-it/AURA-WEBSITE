import type {
  FeatureItem,
  ReleaseHistoryEntry,
  ScreenshotItem,
  UpdateManifest,
} from '../types/release';

/**
 * Phase 2 manifest structure placeholder.
 * apkUrl and sha256 are intentionally blank until a signed APK is published.
 */
export const LATEST_MANIFEST: UpdateManifest = {
  versionCode: 3,
  versionName: '1.2',
  apkUrl: '',
  sha256: '',
  changelog: [],
};

export const RELEASE_META = {
  minAndroid: 'Android 9+ (API 28+)',
  apkSizeLabel: 'Pending signed release',
  manifestEndpointEnv: import.meta.env.VITE_UPDATE_MANIFEST_URL || '',
};

/**
 * Features strictly matching AURA's actual Android implementation.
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
    alt: 'AURA Android Home screen showing Shuffle All, Continue Listening, and Similar Songs',
  },
  {
    id: 'now-playing',
    title: 'Now Playing',
    description: 'Full-screen player with embedded album art, format badge, speed controls, and seek bar.',
    src: '/screenshots/now-playing.png',
    alt: 'AURA Now Playing screen displaying track artwork, MP3 320 kbps badge, and playback controls',
  },
  {
    id: 'audio-studio',
    title: 'Audio Studio & Assistant',
    description: 'Intelligent Studio Assistant, Source Quality analyzer, Output Device routing, and Spatial/EQ controls.',
    src: '/screenshots/audio-studio.png',
    alt: 'AURA Audio Studio screen with Intelligent Studio Assistant and Source Quality details',
  },
  {
    id: 'library',
    title: 'Music Library',
    description: 'Browse local audio by Songs, Albums, Artists, Genres, and Folders with instant search.',
    src: '/screenshots/library.png',
    alt: 'AURA Music Library screen listing local songs with search and sort filters',
  },
  {
    id: 'playlists',
    title: 'Playlists',
    description: 'Smart playlists (Favorites, Most Played, Recently Played) alongside custom user playlists.',
    src: '/screenshots/playlists.png',
    alt: 'AURA Playlists screen with Smart Playlists and Custom Playlists',
  },
  {
    id: 'settings',
    title: 'Settings & Privacy',
    description: '100% offline privacy controls, library rescan, Audio Studio shortcut, and OLED theme info.',
    src: '/screenshots/settings.png',
    alt: 'AURA Settings screen showing Audio Studio Controls, Theme, Library Management, and Privacy',
  },
];

/**
 * Placeholder release history structured for Phase 2 GitHub Releases integration.
 */
export const VERSION_HISTORY: ReleaseHistoryEntry[] = [
  {
    versionCode: 3,
    versionName: '1.2',
    releaseDate: 'Pending release date',
    isPlaceholder: true,
    newFeatures: [
      'Placeholder: Offline AURA AI assistant, similar-song ranking, and smart duration playlists',
      'Placeholder: Redesigned drag-and-drop Playback Queue with 64dp album art and Repeat/Shuffle pills',
      'Placeholder: Expanded Spatial Audio modes (Orbit 3D, Sweep, Figure-8, Wander) & Schroeder Room Reverb',
    ],
    improvements: [
      'Placeholder: Output-device-aware Speaker-Safe protection and Intelligent Studio suggestions',
    ],
    bugFixes: [
      'Placeholder: Pending final device verification notes',
    ],
  },
  {
    versionCode: 2,
    versionName: '1.1',
    releaseDate: 'Placeholder date',
    isPlaceholder: true,
    newFeatures: [
      'Placeholder: Home, Library, Playlists, Insights, and initial AURA AI tab',
    ],
    improvements: [
      'Placeholder: MediaSessionService background playback and CPU wake lock support',
    ],
    bugFixes: [
      'Placeholder: Duplicate generated mix cleanup',
    ],
  },
];
