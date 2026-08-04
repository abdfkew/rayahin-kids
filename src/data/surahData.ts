// Surah data for all age groups
export interface SurahWork {
  name: string;
  description: string;
  link: string;
  type: 'القرآن الكريم';
}

// Build a meaningful description per surah based on its name + a generic educational framing.
// Avoids the previous identical template "تعلم سورة X بطريقة تفاعلية وممتعة."
function describe(name: string): string {
  if (name === 'آية الكرسي') {
    return 'تعلّم آية الكرسي تلاوةً وكتابة وفهمًا للمعاني، بطريقة تفاعلية تناسب الأطفال.';
  }
  const bare = name.startsWith('سورة ') ? name.slice('سورة '.length) : name;
  return `تعلّم سورة ${bare} تلاوةً وحفظًا مع فهم معانيها، عبر سلسلة تفاعلية ممتعة تُيسّر الحفظ للأطفال.`;
}

type RawSurah = { name: string; link: string };

const RAW: RawSurah[] = [
  { name: 'سورة الفاتحة', link: 'https://t.me/alfaateeha' },
  { name: 'آية الكرسي', link: 'https://adnanquran.com/quran/page66.html' },
  { name: 'سورة الناس', link: 'https://adnanquran.com/quran/page1.html' },
  { name: 'سورة الفلق', link: 'https://adnanquran.com/quran/page2.html' },
  { name: 'سورة الإخلاص', link: 'https://adnanquran.com/quran/page3.html' },
  { name: 'سورة المسد', link: 'https://adnanquran.com/quran/page4.html' },
  { name: 'سورة النصر', link: 'https://adnanquran.com/quran/page5.html' },
  { name: 'سورة الكافرون', link: 'https://adnanquran.com/quran/page6.html' },
  { name: 'سورة الكوثر', link: 'https://adnanquran.com/quran/page7.html' },
  { name: 'سورة الماعون', link: 'https://adnanquran.com/quran/page8.html' },
  { name: 'سورة قريش', link: 'https://adnanquran.com/quran/page9.html' },
  { name: 'سورة الفيل', link: 'https://adnanquran.com/quran/page10.html' },
  { name: 'سورة الهُمَزة', link: 'https://adnanquran.com/quran/page11.html' },
  { name: 'سورة العصر', link: 'https://adnanquran.com/quran/page12.html' },
  { name: 'سورة التكاثر', link: 'https://adnanquran.com/quran/page13.html' },
  { name: 'سورة القارعة', link: 'https://adnanquran.com/quran/page14.html' },
  { name: 'سورة العاديات', link: 'https://adnanquran.com/quran/page15.html' },
  { name: 'سورة الزلزلة', link: 'https://adnanquran.com/quran/page16.html' },
  { name: 'سورة البينة', link: 'https://adnanquran.com/quran/page17.html' },
  { name: 'سورة القدر', link: 'https://adnanquran.com/quran/page18.html' },
  { name: 'سورة العلق', link: 'https://adnanquran.com/quran/page19.html' },
  { name: 'سورة التين', link: 'https://adnanquran.com/quran/page20.html' },
  { name: 'سورة الشرح', link: 'https://adnanquran.com/quran/page21.html' },
  { name: 'سورة الضحى', link: 'https://adnanquran.com/quran/page22.html' },
  { name: 'سورة الليل', link: 'https://adnanquran.com/quran/page23.html' },
  { name: 'سورة الشمس', link: 'https://adnanquran.com/quran/page24.html' },
  { name: 'سورة البلد', link: 'https://adnanquran.com/quran/page25.html' },
  { name: 'سورة الفجر', link: 'https://adnanquran.com/quran/page26.html' },
  { name: 'سورة الغاشية', link: 'https://adnanquran.com/quran/page27.html' },
  { name: 'سورة الأعلى', link: 'https://adnanquran.com/quran/page28.html' },
  { name: 'سورة الطارق', link: 'https://adnanquran.com/quran/page29.html' },
  { name: 'سورة البروج', link: 'https://adnanquran.com/quran/page30.html' },
  { name: 'سورة الانشقاق', link: 'https://adnanquran.com/quran/page31.html' },
  { name: 'سورة المطففين', link: 'https://adnanquran.com/quran/page32.html' },
  { name: 'سورة الإنفطار', link: 'https://adnanquran.com/quran/page33.html' },
  { name: 'سورة التكوير', link: 'https://adnanquran.com/quran/page34.html' },
  { name: 'سورة عبس', link: 'https://adnanquran.com/quran/page35.html' },
  { name: 'سورة النازعات', link: 'https://adnanquran.com/quran/page36.html' },
  { name: 'سورة النبأ', link: 'https://adnanquran.com/quran/page37.html' },
  { name: 'سورة المرسلات', link: 'https://adnanquran.com/quran/page38.html' },
  { name: 'سورة الإنسان', link: 'https://adnanquran.com/quran/page39.html' },
  { name: 'سورة القيامة', link: 'https://adnanquran.com/quran/page40.html' },
  { name: 'سورة المدّثر', link: 'https://adnanquran.com/quran/page41.html' },
  { name: 'سورة المزّمِّل', link: 'https://adnanquran.com/quran/page42.html' },
  { name: 'سورة الجن', link: 'https://adnanquran.com/quran/page43.html' },
  { name: 'سورة نوح', link: 'https://adnanquran.com/quran/page44.html' },
  { name: 'سورة المعارج', link: 'https://adnanquran.com/quran/page45.html' },
  { name: 'سورة الحاقة', link: 'https://adnanquran.com/quran/page46.html' },
  { name: 'سورة القلم', link: 'https://adnanquran.com/quran/page47.html' },
  { name: 'سورة الملك', link: 'https://adnanquran.com/quran/page48.html' },
  { name: 'سورة التحريم', link: 'https://adnanquran.com/quran/page49.html' },
  { name: 'سورة الطلاق', link: 'https://adnanquran.com/quran/page50.html' },
  { name: 'سورة التغابن', link: 'https://adnanquran.com/quran/page51.html' },
  { name: 'سورة المنافقون', link: 'https://adnanquran.com/quran/page52.html' },
  { name: 'سورة الجمعة', link: 'https://adnanquran.com/quran/page53.html' },
  { name: 'سورة الصف', link: 'https://adnanquran.com/quran/page54.html' },
  { name: 'سورة الممتحنة', link: 'https://adnanquran.com/quran/page55.html' },
  { name: 'سورة الحشر', link: 'https://adnanquran.com/quran/page56.html' },
  { name: 'سورة المجادلة', link: 'https://adnanquran.com/quran/page57.html' },
  { name: 'سورة الحديد', link: 'https://adnanquran.com/quran/page58.html' },
  { name: 'سورة الواقعة', link: 'https://adnanquran.com/quran/page59.html' },
  { name: 'سورة الرحمن', link: 'https://adnanquran.com/quran/page60.html' },
  { name: 'سورة القمر', link: 'https://adnanquran.com/quran/page61.html' },
  { name: 'سورة النجم', link: 'https://adnanquran.com/quran/page62.html' },
  { name: 'سورة الطور', link: 'https://adnanquran.com/quran/page63.html' },
  { name: 'سورة الذاريات', link: 'https://adnanquran.com/quran/page64.html' },
];

export const surahWorks: SurahWork[] = RAW.map((r) => ({
  name: r.name,
  description: describe(r.name),
  link: r.link,
  type: 'القرآن الكريم' as const,
}));
