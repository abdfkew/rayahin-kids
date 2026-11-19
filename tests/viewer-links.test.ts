import { expect, test } from 'bun:test';
import { getSafeBackPath } from '../src/lib/youtube';
import { isEmbeddableSite } from '../src/lib/inSiteView';
import { decodePlaylist, readPlaylistError } from '../src/lib/playlist';

test('viewer back links preserve a catalog filter and search', () => {
  const catalog = '/age-3-5?filter=cartoon&q=koala';
  expect(getSafeBackPath(catalog)).toBe(catalog);
  expect(getSafeBackPath('/AGE-3-5//?filter=cartoon&q=koala')).toBe(catalog);
});

test('the viewer returns home when a back path is outside the catalog', () => {
  expect(getSafeBackPath('/settings')).toBe('/');
  expect(getSafeBackPath('/view')).toBe('/');
  expect(getSafeBackPath('https://example.com/')).toBe('/');
});

test('the site viewer accepts the existing Quran host over HTTPS', () => {
  expect(isEmbeddableSite('https://adnanquran.com/quran/page1.html')).toBe(true);
  expect(isEmbeddableSite('http://adnanquran.com/quran/page1.html')).toBe(false);
  expect(isEmbeddableSite('https://example.com/quran/page1.html')).toBe(false);
});

test('playlist responses keep valid video order and fall back to known thumbnail hosts', () => {
  const data = decodePlaylist({
    expectedCount: 5,
    isComplete: true,
    items: [
      { videoId: 'abcdefghijk', title: 'المقطع الأول', thumbnailUrl: 'https://example.com/poster.png' },
      { videoId: '', title: 'مقطع تالف' },
      { videoId: 'QglIIVvwmjw', title: 'المقطع الثاني', durationSeconds: 90 },
    ],
  });
  expect(data.items.map((item) => item.videoId)).toEqual(['abcdefghijk', 'QglIIVvwmjw']);
  expect(data.items[0].thumbnailUrl).toBe('https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg');
  expect(data.items[1].durationSeconds).toBe(90);
  expect(data.incomplete).toBe(true);
  expect(data.expectedCount).toBe(5);
});

test('only documented playlist errors reach user-facing messages', () => {
  expect(readPlaylistError({ errorCode: 'not_found' })).toBe('not_found');
  expect(readPlaylistError({ errorCode: 'new-status' })).toBeNull();
  expect(readPlaylistError(null)).toBeNull();
});
