import { afterEach, expect, mock, spyOn, test } from 'bun:test';
import { readCachedPlaylist, loadPlaylist } from '../src/lib/playlistLoader';

const invoke = mock();
mock.module('../src/integrations/supabase/client', () => ({
  supabase: { functions: { invoke } },
}));

const complete = {
  items: [{ videoId: 'QglIIVvwmjw', title: 'مقطع تجريبي' }],
  isComplete: true,
};

afterEach(() => invoke.mockReset());

test('a complete playlist is reused on return without waiting for the endpoint', async () => {
  const id = 'PLTestComplete001';
  const signal = new AbortController().signal;
  invoke.mockResolvedValue({ data: complete, error: null });

  await loadPlaylist(id, signal);
  expect(readCachedPlaylist(id)?.items[0]?.videoId).toBe('QglIIVvwmjw');
  await loadPlaylist(id, signal);

  expect(invoke).toHaveBeenCalledTimes(1);
  expect(invoke).toHaveBeenCalledWith(`youtube-playlist?playlistId=${id}`, expect.objectContaining({ method: 'GET' }));
});

test('incomplete playlists can be retried with a fresh request', async () => {
  const id = 'PLTestPartial001';
  const signal = new AbortController().signal;
  invoke
    .mockResolvedValueOnce({ data: { ...complete, isComplete: false }, error: null })
    .mockResolvedValueOnce({ data: complete, error: null });

  await loadPlaylist(id, signal);
  expect(readCachedPlaylist(id)).toBeNull();

  await loadPlaylist(id, signal, true);
  expect(invoke).toHaveBeenLastCalledWith('youtube-playlist', expect.objectContaining({
    method: 'POST',
    body: { playlistId: id },
  }));
  expect(readCachedPlaylist(id)?.items).toHaveLength(1);
});

test('playlist errors keep their documented code and are never reused', async () => {
  const id = 'PLTestMissing001';
  invoke.mockResolvedValue({
    data: null,
    error: new Error('HTTP error'),
    response: Response.json({ errorCode: 'not_found' }, { status: 404 }),
  });

  const result = await loadPlaylist(id, new AbortController().signal);
  expect(result.errorCode).toBe('not_found');
  expect(readCachedPlaylist(id)).toBeNull();
});

test('a playlist with unconfirmed completeness is not reused', async () => {
  const id = 'PLTestUnconfirmed1';
  invoke.mockResolvedValue({ data: { items: complete.items }, error: null });

  await loadPlaylist(id, new AbortController().signal);
  expect(readCachedPlaylist(id)).toBeNull();
});

test('a cached playlist expires after an hour', async () => {
  const id = 'PLTestExpiry0001';
  const now = spyOn(Date, 'now').mockReturnValue(10_000);
  invoke.mockResolvedValue({ data: complete, error: null });
  try {
    await loadPlaylist(id, new AbortController().signal);
    expect(readCachedPlaylist(id)?.items).toHaveLength(1);
    now.mockReturnValue(10_000 + 60 * 60 * 1000);
    expect(readCachedPlaylist(id)).toBeNull();
  } finally {
    now.mockRestore();
  }
});

test('an abandoned load cannot put a playlist in the cache', async () => {
  const id = 'PLTestCanceled001';
  const controller = new AbortController();
  invoke.mockImplementation(async () => {
    controller.abort();
    return { data: complete, error: null };
  });

  await expect(loadPlaylist(id, controller.signal)).rejects.toThrow();
  expect(readCachedPlaylist(id)).toBeNull();
});
