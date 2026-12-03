export const SITE_URL = 'https://rayahin-kids.lovable.app';
const AGE_GROUP_PATHS: readonly string[] = ['/age-3-5', '/age-6-8', '/age-9-plus'];

export function getAgeGroupPath(path: string): string | undefined {
  const normalized = path.replace(/\/+$/, '').toLowerCase();
  return AGE_GROUP_PATHS.includes(normalized) ? normalized : undefined;
}
