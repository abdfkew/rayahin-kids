export type WorkType =
  | 'كرتون'
  | 'فاصل'
  | 'برنامج'
  | 'أناشيد'
  | 'تطبيقات'
  | 'القرآن الكريم';

export interface Work {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: WorkType;
  classification?: 'تعليمي' | 'ترفيهي' | 'تربوي' | 'ديني';
}
