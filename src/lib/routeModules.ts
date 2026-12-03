export const routeModules = {
  '/age-3-5': () => import('@/pages/AgeGroup3to5'),
  '/age-6-8': () => import('@/pages/AgeGroup6to8'),
  '/age-9-plus': () => import('@/pages/AgeGroup9Plus'),
  '/watch': () => import('@/pages/WatchPage'),
  '/view': () => import('@/pages/SiteViewPage'),
};

type PreloadableRoute = keyof typeof routeModules;

export function preloadPages(...paths: PreloadableRoute[]) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  for (const path of paths) {
    // The route's error boundary handles a failed import if the user opens it.
    void routeModules[path]().catch(() => {});
  }
}
