import { expect, test } from 'bun:test';
import { compareEpisodes, trustworthyComplete } from '../supabase/functions/youtube-review/rules';
import inventory from '../supabase/functions/youtube-review/inventory.json';
import { works3to5 } from '../src/data/works-3-5';
import { works6to8 } from '../src/data/works-6-8';
import { works9Plus } from '../src/data/works-9-plus';
import { parseYouTubeLink } from '../src/lib/youtube';

test('Every current YouTube work is checked monthly without reintroducing removed works', () => {
  const links = [...new Set([...works3to5, ...works6to8, ...works9Plus].map(work => work.link))]
    .filter(link => ['playlist', 'video', 'channel'].includes(parseYouTubeLink(link).kind));
  expect(inventory).toEqual(links);
});
test('Partial reviews never infer episode removals or replace a complete baseline', () => {
  const partial = { isComplete: false, items: [{ videoId: 'new', title: 'New' }] };
  expect(trustworthyComplete(partial)).toBe(false);
  expect(compareEpisodes([{ videoId: 'old', title: 'Old' }], partial)).toBeNull();
});
test('Warnings prevent questionable results being treated as complete', () => {
  expect(trustworthyComplete({ isComplete: true, warning: 'header_mismatch', items: [{ videoId: 'a', title: 'A' }] })).toBe(false);
});
test('Complete review records differences only and does not mutate existing episodes', () => {
  const previous = [{ videoId: 'old', title: 'Old' }];
  expect(compareEpisodes(previous, { isComplete: true, items: [{ videoId: 'new', title: 'New' }] }))
    .toEqual({ added: ['new'], noLongerListed: ['old'], orderChanged: true });
  expect(previous).toEqual([{ videoId: 'old', title: 'Old' }]);
});