// Space Theme Colors
export const COLORS = {
  spaceBlack: '#0A0E1A',
  nebulaPurple: '#6B46C1',
  thrustCyan: '#06B6D4',
  white: '#FFFFFF',
  starWhite: 'rgba(255, 255, 255, 0.8)',
} as const;

// Gravity Depth Levels
export const GRAVITY_LEVELS = {
  MIN: 1,
  MAX: 10,
  THRESHOLDS: {
    LEVEL_2: 20,
    LEVEL_4: 40,
    LEVEL_6: 60,
    LEVEL_8: 80,
  },
} as const;

// Timer Defaults
export const TIMER_DEFAULTS = {
  MIN_DURATION: 1, // minutes
  MAX_DURATION: 120, // minutes
  DEFAULT_DURATION: 25, // minutes (Pomodoro)
} as const;

// Animation Durations
export const ANIMATIONS = {
  ORBITAL_RING_1: 30, // seconds
  ORBITAL_RING_2: 45, // seconds
  ORBITAL_RING_3: 60, // seconds
  STAR_PULSE: 2, // seconds
  PROGRESS_TRANSITION: 1, // seconds
} as const;

