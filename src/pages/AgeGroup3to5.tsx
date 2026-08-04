import AgeGroupPage, { type AgeGroupPageConfig } from '@/components/AgeGroupPage';
import { works3to5 } from '@/data/works-3-5';

const config: AgeGroupPageConfig = {
  ageGroup: '3-5',
  accent: 'orange',
  accentColorClass: 'text-rayahen-orange',
  accentLightBg: 'bg-rayahen-light-orange/40',
  accentStickyBg: 'bg-rayahen-light-orange/70',
  accentRing: 'ring-rayahen-orange/30',
  title: 'الفئة العمرية 3-5 سنوات',
  subtitle: 'محتوى تعليمي وترفيهي مناسب للأطفال الصغار',
  slug: 'age-3-5',
  statsGradient: 'bg-gradient-to-r from-rayahen-light-orange to-rayahen-light-blue',
  works: works3to5,
};

const AgeGroup3to5 = () => <AgeGroupPage config={config} />;

export default AgeGroup3to5;
