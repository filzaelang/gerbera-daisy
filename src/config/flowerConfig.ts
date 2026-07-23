import { DaisyTheme, LyricLine, Quote } from '../types';

/**
 * CONFIGURATION FILE
 * Customizing quotes, music lyrics, audio timestamps, and Gerbera Daisy themes.
 */

// Primary Quote explicitly requested
export const MAIN_QUOTE: Quote = {
  id: 'main-1',
  quote: "Look in the mirror when you feel down, and let your own beauty remind you of your strength.",
  translationId: "Tatataplah cermin saat kamu merasa lelah, dan biarkan keindahan dirimu mengingatkanmu akan kekuatanmu.",
  category: 'strength'
};

// Additional uplifting strength & beauty quotes for self-reflection
export const REFLECTION_QUOTES: Quote[] = [
  MAIN_QUOTE,
  {
    id: 'quote-2',
    quote: "You carry a garden within your soul; even in silence, your strength blossoms like a gerbera in full light.",
    translationId: "Kamu membawa taman di dalam jiwamu; bahkan dalam keheningan, kekuatanmu mekar seperti gerbera di terik cahaya.",
    category: 'beauty'
  },
  {
    id: 'quote-3',
    quote: "Never dull your shine for a world that isn't ready to see how brightly you glow.",
    translationId: "Jangan pernah meredupkan sinarmu hanya karena dunia belum siap melihat betapa terangnya engkau bercahaya.",
    category: 'hope'
  },
  {
    id: 'quote-4',
    quote: "The flower that blooms in adversity is the rarest and most beautiful of all.",
    translationId: "Bunga yang mekar di tengah badai adalah bunga yang paling langka dan paling indah dari semuanya.",
    category: 'reflection'
  }
];

// Gerbera Daisy Color Palettes
export const DAISY_THEMES: DaisyTheme[] = [
  {
    id: 'velvet-pink',
    name: 'Blushing Rose (Pink Gerbera)',
    primaryColor: '#f43f5e',
    secondaryColor: '#fb7185',
    accentColor: '#fecdd3',
    centerColor: '#fbbf24',
    coreColor: '#451a03',
    glowColor: 'rgba(244, 63, 94, 0.35)',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(30, 27, 75, 0.8), rgba(15, 23, 42, 0.98))'
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral (Oranye Hangat)',
    primaryColor: '#f97316',
    secondaryColor: '#fb923c',
    accentColor: '#ffedd5',
    centerColor: '#facc15',
    coreColor: '#3b0764',
    glowColor: 'rgba(249, 115, 22, 0.35)',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(67, 20, 7, 0.8), rgba(15, 23, 42, 0.98))'
  },
  {
    id: 'sunshine-yellow',
    name: 'Golden Sunshine (Kuning Cerah)',
    primaryColor: '#eab308',
    secondaryColor: '#fde047',
    accentColor: '#fef08a',
    centerColor: '#ea580c',
    coreColor: '#1c1917',
    glowColor: 'rgba(234, 179, 8, 0.35)',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(42, 33, 10, 0.8), rgba(15, 23, 42, 0.98))'
  },
  {
    id: 'crimson-passion',
    name: 'Crimson Velvet (Merah Elegan)',
    primaryColor: '#dc2626',
    secondaryColor: '#ef4444',
    accentColor: '#fca5a5',
    centerColor: '#d97706',
    coreColor: '#18181b',
    glowColor: 'rgba(220, 38, 38, 0.35)',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(69, 10, 10, 0.8), rgba(15, 23, 42, 0.98))'
  },
  {
    id: 'pearl-white',
    name: 'Pure Pearl (Putih Murni)',
    primaryColor: '#f8fafc',
    secondaryColor: '#e2e8f0',
    accentColor: '#ffffff',
    centerColor: '#eab308',
    coreColor: '#292524',
    glowColor: 'rgba(248, 250, 252, 0.25)',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.98))'
  }
];

// Audio Settings for "Love me not - ravyn lenae"
export const MUSIC_CONFIG = {
  title: "Love Me Not",
  artist: "Ravyn Lenae",
  albumArt: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop",
  // Default chorus audio start offset in seconds (Chorus section)
  defaultChorusStartSec: 52,
  
  // Streaming audio URL (with fallback synth / user audio upload or edit capabilities)
  // Working royalty-free chill lo-fi/R&B stream or preview link
  audioUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-chill-110855.mp3",
  
  // Explicitly requested lyrics from the prompt
  lyrics: [
    {
      id: 1,
      time: 52,
      text: "I need you right now, once I leave you I'm strung out",
      isChorus: true
    },
    {
      id: 2,
      time: 56,
      text: "If I get you, I'm slowly breaking down",
      isChorus: true
    },
    {
      id: 3,
      time: 60,
      text: "And, oh, it's hard to see you, but I wish you were right here",
      isChorus: true
    },
    {
      id: 4,
      time: 65,
      text: "Oh, it's hard to leave you when I get you everywhere",
      isChorus: true
    },
    {
      id: 5,
      time: 70,
      text: "All this time I'm thinking we could never be a pair",
      isChorus: true
    },
    {
      id: 6,
      time: 75,
      text: "Oh, no, I don't need you, but I miss you, come here",
      isChorus: true
    }
  ] as LyricLine[]
};
