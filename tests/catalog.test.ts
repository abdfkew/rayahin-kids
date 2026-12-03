import { expect, test } from 'bun:test';
import { getCatalogFilter, normalizeArabicSearch } from '../src/lib/catalog';
import { decodeFavorites } from '../src/lib/favorites';

test('legacy favorites with app links survive malformed entries', () => {
  const favorite = {
    name: 'تطبيق تعليمي',
    description: 'تطبيق للأطفال',
    link: 'https://example.com/',
    type: 'تطبيقات',
    ageGroup: '6-8',
    androidLink: 'https://play.google.com/',
    iosLink: 'https://apps.apple.com/',
  };
  expect(decodeFavorites(JSON.stringify([null, {}, favorite]))).toEqual([favorite]);
  expect(decodeFavorites('{}')).toEqual([]);
  expect(decodeFavorites('invalid JSON')).toEqual([]);
});

test('catalog search handles Arabic diacritics, spelling and spaces', () => {
  expect(normalizeArabicSearch('  سُورَة   الإِخْلَاص  ')).toBe(normalizeArabicSearch('سورة الاخلاص'));
  expect(normalizeArabicSearch('قِــصَّة')).toBe(normalizeArabicSearch('قصة'));
});

test('catalog filter URLs use known filters and default to all works', () => {
  expect(getCatalogFilter('quran').label).toBe('القرآن الكريم');
  expect(getCatalogFilter('unknown').id).toBe('all');
});
