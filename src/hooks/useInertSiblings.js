import { useEffect } from 'react';

/** Makes every sibling of `element` inert; returns a function that undoes exactly that. */
export function makeSiblingsInert(element) {
  const siblings = [...element.parentElement.children].filter(
    (sibling) => sibling !== element && !sibling.hasAttribute('inert'),
  );
  siblings.forEach((sibling) => sibling.setAttribute('inert', ''));
  return () => siblings.forEach((sibling) => sibling.removeAttribute('inert'));
}

/**
 * While `active`, the rest of the page beside `ref`'s element is inert, so
 * keyboard focus and screen readers stay inside it (the open mobile menu).
 */
export function useInertSiblings(ref, active) {
  useEffect(() => {
    if (!active || !ref.current?.parentElement) return undefined;
    return makeSiblingsInert(ref.current);
  }, [ref, active]);
}
