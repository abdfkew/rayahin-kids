/** External sites trusted to be shown inside the site's own viewer (/view). */
const EMBEDDABLE_HOSTS = ['adnanquran.com'];

export const isEmbeddableSite = (raw: string | null | undefined): boolean => {
  if (!raw) return false;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.port || url.username || url.password) return false;
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    return EMBEDDABLE_HOSTS.includes(host);
  } catch {
    return false;
  }
};

export const buildViewUrl = (opts: { link: string; title: string; accent?: string; back?: string }) => {
  const p = new URLSearchParams({ url: opts.link, title: opts.title });
  if (opts.accent) p.set('accent', opts.accent);
  if (opts.back) p.set('back', opts.back);
  return `/view?${p.toString()}`;
};
