# Project rules

- Monthly YouTube reviews call the existing playlist endpoint, save append-only observations, and compare only warning-free complete snapshots; never modify work catalogs or playback UI during audits.
- Regenerate the review inventory with `bun scripts/update-youtube-review-inventory.ts` after editing work links so monthly checks follow the authoritative static catalog.
- Keep scheduler authentication in the service-only review configuration table; only server-side functions may read it or enqueue checks.
- Keep Bun regression tests in `tests/` outside the browser TypeScript compilation.