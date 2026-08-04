import AgeGroupPage, { type AgeGroupPageConfig } from '@/components/AgeGroupPage';
import { works6to8 } from '@/data/works-6-8';

const config: AgeGroupPageConfig = {
  ageGroup: '6-8',
  accent: 'green',
  accentColorClass: 'text-rayahen-green',
  accentLightBg: 'bg-rayahen-light-green/40',
  accentStickyBg: 'bg-rayahen-light-green/70',
  accentRing: 'ring-rayahen-green/30',
  title: 'الفئة العمرية 6-8 سنوات',
  subtitle: 'محتوى متنوع للأطفال في المرحلة الابتدائية',
  slug: 'age-6-8',
  statsGradient: 'bg-gradient-to-r from-rayahen-light-green to-rayahen-light-blue',
  works: works6to8,
};

const AgeGroup6to8 = () => <AgeGroupPage config={config} />;

export default AgeGroup6to8;
