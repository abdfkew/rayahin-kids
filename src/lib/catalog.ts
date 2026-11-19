export const CATALOG_FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'favorites', label: '❤️ المفضلة' },
  { id: 'cartoon', label: 'كرتون', type: 'كرتون' },
  { id: 'segment', label: 'فاصل', type: 'فاصل' },
  { id: 'program', label: 'برنامج', type: 'برنامج' },
  { id: 'nasheed', label: 'أناشيد', type: 'أناشيد' },
  { id: 'quran', label: 'القرآن الكريم', type: 'القرآن الكريم' },
  { id: 'apps', label: 'تطبيقات', type: 'تطبيقات' },
] as const;

export type CatalogFilter = (typeof CATALOG_FILTERS)[number];

export function getCatalogFilter(id: string | null): CatalogFilter {
  return CATALOG_FILTERS.find((filter) => filter.id === id) ?? CATALOG_FILTERS[0];
}

export function normalizeArabicSearch(text: string): string {
  return text.toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}
