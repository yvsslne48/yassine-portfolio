import { describe, expect, it } from 'vitest';
import { makeSiblingsInert } from './useInertSiblings.js';

// Just enough of an element for the helper: a parent's children and attributes.
function element(name, attributes = []) {
  const attrs = new Set(attributes);
  return {
    name,
    hasAttribute: (key) => attrs.has(key),
    setAttribute: (key) => attrs.add(key),
    removeAttribute: (key) => attrs.delete(key),
  };
}

function siblings(...children) {
  const parent = { children };
  children.forEach((child) => {
    child.parentElement = parent;
  });
  return children;
}

const inert = (elements) => elements.filter((el) => el.hasAttribute('inert')).map((el) => el.name);

describe('makeSiblingsInert', () => {
  // With the mobile menu open, Tab after its last link moved focus into the
  // page hidden behind the overlay; the rest of the page is now inert.
  it('makes everything beside the element inert and leaves the element usable', () => {
    const [skip, header, main, footer] = siblings(element('skip'), element('header'), element('main'), element('footer'));
    makeSiblingsInert(header);
    expect(inert([skip, header, main, footer])).toEqual(['skip', 'main', 'footer']);
  });

  it('undoes only what it changed', () => {
    const [header, main, footer] = siblings(element('header'), element('main', ['inert']), element('footer'));
    const restore = makeSiblingsInert(header);
    restore();
    expect(inert([header, main, footer])).toEqual(['main']);
  });
});
