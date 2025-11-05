export const SPACE_THEME = {
    colors: {
      spaceBlack: '#0A0E1A',
      nebulaPurple: '#6B46C1', 
      starWhite: '#F9FAFB',
      thrustCyan: '#06B6D4',
      warningRed: '#EF4444',
      fuelGreen: '#10B981',
    },
    gradients: {
      orbit: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      nebula: 'linear-gradient(135deg, #6B46C1 0%, #06B6D4 100%)',
    },
  } as const
  
  export const MISSION_TYPES = {
    DEEP_SPACE: {
      name: 'Deep Space',
      duration: 90,
      gravity: 9,
      color: '#6B46C1',
    },
    ORBIT: {
      name: 'Orbital',
      duration: 45,
      gravity: 6,
      color: '#667eea',
    },
    QUICK_BURN: {
      name: 'Quick Burn',
      duration: 25,
      gravity: 4,
      color: '#06B6D4',
    },
  } as const