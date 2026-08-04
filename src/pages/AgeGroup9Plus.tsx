import AgeGroupPage, { type AgeGroupPageConfig } from '@/components/AgeGroupPage';
import { works9Plus } from '@/data/works-9-plus';

const config: AgeGroupPageConfig = {
  ageGroup: '9+',
  accent: 'blue',
  accentColorClass: 'text-rayahen-blue',
  accentLightBg: 'bg-rayahen-light-blue/40',
  accentStickyBg: 'bg-rayahen-light-blue/70',
  accentRing: 'ring-rayahen-blue/30',
  title: 'الفئة العمرية 9+ سنوات',
  subtitle: 'قصص وبرامج تفاعلية للأطفال في سن المدرسة',
  slug: 'age-9-plus',
  statsGradient: 'bg-gradient-to-r from-rayahen-light-blue to-rayahen-light-green',
  works: works9Plus,
};

const AgeGroup9Plus = () => <AgeGroupPage config={config} />;

export default AgeGroup9Plus;
