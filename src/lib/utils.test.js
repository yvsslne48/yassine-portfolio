import { describe, expect, it } from 'vitest';
import { buildMailto, cn, filterProjects, wrapIndex } from './utils.js';

describe('wrapIndex', () => {
  it('keeps an index that is already in range', () => {
    expect(wrapIndex(0, 3)).toBe(0);
    expect(wrapIndex(2, 3)).toBe(2);
  });

  it('wraps past the end back to the start', () => {
    expect(wrapIndex(3, 3)).toBe(0);
    expect(wrapIndex(5, 1)).toBe(0);
  });

  it('wraps before the start to the last item', () => {
    expect(wrapIndex(-1, 3)).toBe(2);
    expect(wrapIndex(-4, 3)).toBe(2);
  });

  it('returns 0 for an empty list instead of NaN', () => {
    expect(wrapIndex(2, 0)).toBe(0);
  });
});

describe('filterProjects', () => {
  const list = [
    { id: 'a', category: 'academic' },
    { id: 'b', category: 'personal' },
  ];

  it('returns every project for "all"', () => {
    expect(filterProjects(list, 'all')).toEqual(list);
  });

  it('keeps only the projects of the chosen category', () => {
    expect(filterProjects(list, 'personal').map((p) => p.id)).toEqual(['b']);
  });

  it('returns an empty list for a category with no projects', () => {
    expect(filterProjects(list, 'professional')).toEqual([]);
  });
});

describe('buildMailto', () => {
  const url = buildMailto({
    to: 'yassineamrani.dev@gmail.com',
    name: 'Sara',
    email: 'sara@x.ma',
    subject: 'PFE & stage',
    message: 'Hello\nBye',
  });

  it('addresses the mail to the portfolio owner', () => {
    expect(url.startsWith('mailto:yassineamrani.dev@gmail.com?subject=')).toBe(true);
  });

  it('encodes special characters in the subject', () => {
    expect(url).toContain('subject=PFE%20%26%20stage');
  });

  it('keeps line breaks and the sender details in the body', () => {
    expect(url).toContain('Hello%0ABye');
    expect(url).toContain('Sara');
    expect(url).toContain('sara%40x.ma');
  });
});

describe('cn', () => {
  it('joins truthy class names and drops the rest', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });
});
