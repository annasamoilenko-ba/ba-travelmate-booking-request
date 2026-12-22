/**
 * CSS scroll-driven animations run on the compositor in lock-step with native scrolling
 * (incl. trackpad / touch momentum). JS scroll handlers paint a frame late and visibly lag,
 * so they are only a fallback for browsers without `animation-timeline`.
 * Safe during pre-rendering and in test environments without `CSS.supports` (returns false).
 */
export const supportsScrollTimeline = () =>
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()')
