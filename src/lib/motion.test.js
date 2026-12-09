import { describe, expect, it } from 'vitest';
import { secondsUntil, VIEWPORT } from './motion.js';

describe('secondsUntil', () => {
  // The hero stats counted up while their row was still invisible on desktop;
  // counting now waits for the moment the row starts to fade in.
  it('returns the wait left before a performance.now() moment, in seconds', () => {
    expect(secondsUntil(1800, 1000)).toBeCloseTo(0.8);
  });

  it('never waits once that moment has passed', () => {
    expect(secondsUntil(1000, 1800)).toBe(0);
  });

  it('does not wait when no moment is given', () => {
    expect(secondsUntil(undefined, 1000)).toBe(0);
  });
});

describe('VIEWPORT', () => {
  // A negative margin on every side hid small elements near the screen edge
  // from IntersectionObserver: the first hero stat never counted up at 375px.
  it('insets only the bottom edge, so narrow elements beside the side padding still trigger', () => {
    const [top, right, bottom, left] = VIEWPORT.margin.split(' ');
    expect([top, right, left]).toEqual(['0px', '0px', '0px']);
    expect(bottom).toMatch(/^-\d+px$/);
  });

  it('triggers each reveal once', () => {
    expect(VIEWPORT.once).toBe(true);
  });
});
