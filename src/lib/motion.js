/** Shared motion settings so every animation feels like the same hand. */
export const EASE = [0.22, 1, 0.36, 1];

export const SPRING = { type: 'spring', stiffness: 380, damping: 32 };

// Bottom inset only: a side inset hides narrow elements that sit next to the page padding.
export const VIEWPORT = { once: true, margin: '0px 0px -80px 0px' };

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smooth-scrolls to a section (instantly for reduced motion) and records the hash. */
export function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  window.history.pushState(null, '', `#${id}`);
}
