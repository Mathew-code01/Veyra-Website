export const MOTION = {
  duration: {
    instant: 0.08,
    fast: 0.16,
    base: 0.28,
    slow: 0.48,
    cinematic: 0.78,
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as const,
    inOut: [0.65, 0, 0.35, 1] as const,
    emphasized: [0.2, 0.75, 0.25, 1] as const,
  },
  spring: {
    product: { type: 'spring' as const, stiffness: 160, damping: 22, mass: 0.9 },
    overlay: { type: 'spring' as const, stiffness: 210, damping: 26, mass: 0.8 },
    snappy: { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.7 },
  },
} as const;

export function motionOrNone(reduce: boolean, duration: number) {
  return reduce ? 0 : duration;
}
