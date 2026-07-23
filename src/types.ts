export interface DaisyTheme {
  id: string;
  name: string;
  primaryColor: string;    // main outer petals color
  secondaryColor: string;  // inner petal shade
  accentColor: string;     // petal tip / highlight
  centerColor: string;     // disk florets outer ring
  coreColor: string;       // dark center velvet core
  glowColor: string;       // ambient lighting tint
  bgGradient: string;      // canvas backdrop style
}

export interface LyricLine {
  id: number;
  time: number;          // in seconds
  text: string;
  isChorus?: boolean;
}

export interface Quote {
  id: string;
  quote: string;
  author?: string;
  translationId?: string;
  category: 'strength' | 'beauty' | 'reflection' | 'hope';
}

export interface FlowerAnimationSettings {
  swaySpeed: number;     // wind sway speed
  petalCount: number;    // number of ray florets per ring
  bloomScale: number;    // size multiplier
  showParticles: boolean;
  interactiveCursor: boolean;
}
