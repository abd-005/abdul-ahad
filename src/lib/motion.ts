/**
 * Motion scale. Every duration steps by the golden ratio (phi = 1.618), so timings relate to each other
 * the way proportions do in a layout. Use these instead of ad-hoc numbers.
 */
export const PHI = 1.618;
export const T = {
  quick: 0.5 / PHI, // ~0.31s  micro feedback
  base: 0.5, //        0.50s  most transitions
  slow: 0.5 * PHI, //  ~0.81s section entrances
  epic: 0.5 * PHI * PHI, // ~1.31s big moments (page reveal)
} as const;
/** Gap between siblings in a stagger: base / phi^4 (~0.07s). Keep staggers short or lists feel slow. */
export const STAGGER = T.base / PHI ** 4;
/** Travel distance for entrances in px. Small and subtle; 24 is roughly 40 / phi. */
export const DIST = 24;
/** One easing for entrances everywhere, so the page moves with a single character. */
export const EASE = "power3.out";
