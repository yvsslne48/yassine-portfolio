import { describe, expect, it } from 'vitest';
import { VIEWPORT } from './motion.js';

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
