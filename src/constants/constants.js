export const DRINKS_TRANSITION_MS = 460
export const DRINKS_AUTOPLAY_MS = 5000

export const DAY_MS = 86_400_000

export const REVEAL_VARIANTS = {
  up: (d) => ({ y: d }),
  down: (d) => ({ y: -d }),
  left: (d) => ({ x: d }),
  right: (d) => ({ x: -d }),
  scale: (d) => ({ y: d * 0.7, s: 0.93 }),
}

export const HERO_SPARKS = Array.from({ length: 16 }, (_, i) => ({
  a: `${(i / 16) * 360 + (i % 3) * 9}deg`,
  d: `${110 + (i % 5) * 42}px`,
  size: i % 4 === 0 ? 7 : 4,
  color: ['#FFC900', '#ffffff', '#E6002E'][i % 3],
  delay: `${1 + (i % 4) * 0.015}s`,
}))

export const PLASMA_BASE_SCALE = 0.85
export const PLASMA_MIN_SCALE = 0.6
export const PLASMA_FRAME_MS = 1000 / 32
export const PLASMA_SLOW_FRAME_MS = 46
