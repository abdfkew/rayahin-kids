import { describe, expect, test } from 'bun:test';
import { works3to5 } from '../src/data/works-3-5';
import { works6to8 } from '../src/data/works-6-8';
import { works9Plus } from '../src/data/works-9-plus';

describe('Requested catalog removals', () => {
  test('حكايا ظريفة is absent from ages 6-8', () => {
    expect(works6to8.some((work) => work.name === 'برنامج حكايا ظريفة')).toBe(false);
  });
  test('حكايا ظريفة is absent from ages 9+', () => {
    expect(works9Plus.some((work) => work.name === 'برنامج حكايا ظريفة')).toBe(false);
  });
  test('سفير المعرفة is absent from ages 6-8', () => {
    expect(works6to8.some((work) => work.name.trim() === 'كرتون سفير المعرفة')).toBe(false);
  });
  test('باح يباح is absent from ages 9+', () => {
    expect(works9Plus.some((work) => work.name === 'كرتون باح يباح')).toBe(false);
  });
  test('القرصان الأسود is absent from every age group', () => {
    expect([...works3to5, ...works6to8, ...works9Plus].some(
      (work) => work.name === 'فيلم كرتون القرصان الأسود',
    )).toBe(false);
  });
});