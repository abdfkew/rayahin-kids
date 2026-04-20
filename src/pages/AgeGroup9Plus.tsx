import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Search, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { surahWorks } from '@/data/surahData';
import { useFavorites } from '@/hooks/useFavorites';
import { useClickTracking } from '@/hooks/useClickTracking';

// Type definitions
interface Work {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: 'كرتون' | 'فاصل' | 'برنامج' | 'أناشيد' | 'تطبيقات' | 'القرآن الكريم';
}

const AgeGroup9Plus = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { favorites, isFavorite, toggleFavorite, favoritesCount } = useFavorites('9+');
  const { trackClick } = useClickTracking('9+');
  const works: Work[] = [
    // Cartoons for 9+ age group
    {
      name: 'كرتون لبيب وحبيب',
      description: 'شريران في الغابة مع الحيوانات.',
      link: 'https://youtube.com/playlist?list=PLIPFGKUJIZPydALBwV0h8ba0IjZQGUNV7&si=X9KqLodNpfs2s2CR',
      type: 'كرتون'
    },
    {
      name: 'كرتون علي بابا',
      description: 'كرتون لقصة علي بابا والأربعين حرامي، حلقة واحدة متصلة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRQirLIhkvHQMPgAhjofFgr&si=ry2sybt59vI0sfBs',
      type: 'كرتون'
    },
    {
      name: 'كرتون شهاب',
      description: 'ملاحقة سارقوا الآثار، حلقة واحدة متصلة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWT8g4c8jgwr8vvXaCDn8RQb&si=1MrITVE4jSpDXduA',
      type: 'كرتون'
    },
    {
      name: 'كرتون رحلة الأصدقاء',
      description: 'مغامرات الأصدقاء الذين انتهى بهم المطاف في جزيرة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQTDapxuZEKCUGkoffgwZFZ&si=zk_0JbtbyCSWvHHC',
      type: 'كرتون'
    },
    {
      name: 'كرتون عائلة عبقري',
      description: 'عائلة تعيش مغامرات عديدة، ثلاثة أجزاء في كل منهم عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PLJ1GltoI8ofdXmE0y-oGtB24nEdY5v3mL&si=xUca8ZukIGHjd32R',
      type: 'كرتون'
    },
    {
      name: 'كرتون أبو لمعة',
      description: 'تتوالى المصاعب للأرنب بسبب اعتياده على الكذب وفي الأخير تعلم.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTyHfO969-PSK4vjAQTajbL&si=FyyOlj24JdxrhEzk',
      type: 'كرتون'
    },
    {
      name: 'كرتون المحقق تعلوب',
      description: 'المحقق تعلوب يساعد الناس ويحل قضايا ويلاحق المجرمين.',
      link: 'https://youtube.com/playlist?list=PL7mw5OpVcxHwlypEKy6hN4csqam5JYEeg&si=d5hXiVYKmThzqdYO',
      type: 'كرتون'
    },
    {
      name: 'كرتون البط المحققون',
      description: 'يواجه المحققون قضايا المجرمين يحلون ألغازها.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOpO8l5w0pRhcZJuuO5Cb4BU&si=o16KgNK8kWRmsVpe',
      type: 'كرتون'
    },
    {
      name: 'كرتون قصة يوسف عليه السلام',
      description: 'عمل يتضمن القصة دون تمثيل أو دبلجة لشخصية النبي الكريم مع ذكر آيات من سورة يوسف.',
      link: 'https://youtu.be/LGCxCTLGR2w?si=JKCvaq4vmWcjqfSy',
      type: 'كرتون'
    },
    {
      name: 'كرتون ماهر وزاهر',
      description: 'الصحفيان، العمل من أربعة أجزاء في كل جزء عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PLJ1GltoI8offKWC5TcXey0zbuHhr_rSfw&si=6x-EX9lxo_q_FMcI',
      type: 'كرتون'
    },
    {
      name: 'كرتون مغامرات أنس',
      description: 'أنس الطفل الشقي مع والده.',
      link: 'https://t.me/+j5usuIV4rCcxYWQ0',
      type: 'كرتون'
    },
    {
      name: 'كرتون أبطال العجلات',
      description: 'العمل من جزء واحد متصل الأحداث.',
      link: 'https://www.youtube.com/watch?v=bIFkWRRh3CQ',
      type: 'كرتون'
    },
    {
      name: 'كرتون سندباد',
      description: 'سندباد الرحالة، عمل متعدد الأجزاء في كل جزء عدة حلقات.',
      link: 'https://www.youtube.com/playlist?list=PLJ1GltoI8ofd-lDrjXlek-qEi2zoxaTjH',
      type: 'كرتون'
    },
    {
      name: 'كرتون أنا وأخي',
      description: 'الكرتون المعروف، عدة أجزاء في كل جزء عدة حلقات.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWRIL94OBXrFaLP4ky4hAwLu',
      type: 'كرتون'
    },
    {
      name: 'كرتون المحقق فرهود',
      description: 'أحداث شيقة وألغاز غامضة يحقق بها فرهود ليكتشف الفاعل.',
      link: 'https://www.youtube.com/playlist?list=PLNej9S8yDTOpfGtjf9Dnn7N1DB1bVVlM_',
      type: 'كرتون'
    },
    {
      name: 'كرتون مسرور',
      description: 'يزور مسرور جزيرة اللؤلؤ ليكتشف سرها.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWRgs1LDJQCRtCi182h5aPwP',
      type: 'كرتون'
    },
    {
      name: 'كرتون قندس',
      description: 'حكايات يرويها قندس الحكيم.',
      link: 'https://www.youtube.com/playlist?list=PLgD04Hi_KDRWIfUUCT8wT6xqz0Av9AuE1',
      type: 'كرتون'
    },
    {
      name: 'كرتون استمتعوا بالطبخ',
      description: 'كرتون الطهي لمعرفة أصل بعض الأطعمة وطريقة تحضيرها.',
      link: 'https://www.youtube.com/playlist?list=PLNej9S8yDTOpY2GPOQWhaJN3UGfV0dIaE',
      type: 'كرتون'
    },
    {
      name: 'كرتون فتح الأندلس',
      description: 'أحداث وتفاصيل تاريخية لفتح الأندلس في حلقة واحدة متصلة.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWTq3u-0eUnECXXjoV2ZBnJL',
      type: 'كرتون'
    },
    {
      name: 'كرتون مكتوب والأصدقاء',
      description: 'يساعد الكتاب مكتوب أصدقاءه في مشاكلهم بقصص من الماضي لحل مشاكلهم.',
      link: 'https://www.youtube.com/playlist?list=PLlL4Y4-VWY4QUse4kctC3m5UH7JRRadMK',
      type: 'كرتون'
    },
    {
      name: 'كرتون باح يباح',
      description: 'قصص رائعة بلغة عربية مسجوعة، العمل من جزأين توجد مقدمة في بداية المقطع يمكن تخطيها.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWQzcs6jhru5cv9Mgc4LqEPj',
      type: 'كرتون'
    },
    {
      name: 'كرتون الذئب المثابر',
      description: 'الذئب الذي أمره والده أن يرقى قمة الجبل ليتخلص من ضعفه.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWSRT6Yjl9Bo5NEvW_OPKv95',
      type: 'كرتون'
    },
    {
      name: 'كرتون ابن ماجد',
      description: 'أحداث متسلسلة في كل حلقة لمغامرات الشخصيات في البحر.',
      link: 'https://www.youtube.com/playlist?list=PLEmGwyAXPir1WZIHDDahGfZ3RqQolwB_W',
      type: 'كرتون'
    },
    {
      name: 'كرتون الأمير سرحان',
      description: 'يسعى الأب الحاكم أن يعلم ابنه الأمير.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWTk_Xdps7j5Q1V_SGVZV5XF',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكاية التجويد',
      description: 'تعليم أحكام التجويد بشكل كرتوني مبتكر.',
      link: 'https://www.youtube.com/playlist?list=PL921qE6zItpwbnKYuQBmFcq6OGwzD9gfE',
      type: 'كرتون'
    },
    {
      name: 'كرتون رحلة الخلود',
      description: 'تروى قصة أصحاب الأخدود.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQ16QtS68Jl1J-p8uhFHQ3k&si=Dfsn8DoRuiJNbt1T',
      type: 'كرتون'
    },
    {
      name: 'كرتون أبو الريش',
      description: 'مغامرات أبو الريش الشيقة، العمل من عدة حلقات موزعة على ثلاثة مقاطع.',
      link: 'https://youtube.com/playlist?list=PLm_n8cl7QSUF0otXqWjsw4t8UVF8fD8PM&si=2UiIUI4F0-k_9zGI',
      type: 'كرتون'
    },
    {
      name: 'كرتون حامل المسك',
      description: 'الأبطال الكشافة يخوضون مغامرات ويساعدهم المشرف في حل مشاكلهم من بعض آيات القرآن.',
      link: 'https://t.me/+j0quoaJggE8wMGI0',
      type: 'كرتون'
    },
    {
      name: 'كرتون الراوي',
      description: 'أحداث للراوي الحكيم مع الحاكم وابنه.',
      link: 'https://youtube.com/playlist?list=PLHYFyXcdlHP11RJODvVoEObLWKmWBXaTt&si=HRDr7_NFzqr6Yj19',
      type: 'كرتون'
    },
    {
      name: 'كرتون كنز الحياة',
      description: 'في الأخير الأخوة هي كنز الحياة، عمل من حلقة واحدة متصلة الأحداث.',
      link: 'https://youtu.be/baypl1aZGGU?si=UFXSyCzfW4T0OE4P',
      type: 'كرتون'
    },
    {
      name: 'كرتون نوادر جحا',
      description: 'قصص جحا الطريفة والمنوعة.',
      link: 'https://youtube.com/playlist?list=PLGchhhaNoBRjiMD1ntfzxJhlb1YofsUQS&si=kad3bYxz8dHiR_FP',
      type: 'كرتون'
    },
    {
      name: 'كرتون المفتش زكي',
      description: 'يلاحق دائمًا زكي المفتش المجرم لكنه يفلت منه.',
      link: 'https://youtube.com/playlist?list=PLvsRpwRnV--hE5uCemtebIVfyssdOnd2-&si=SJNcU7DOrgvgA9cV',
      type: 'كرتون'
    },
    {
      name: 'كرتون غابة الغضنفر',
      description: 'يصبح الأسد المتكبر على الحيوانات محبوبًا لديهم بعد ما كان منبوذًا.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTtmdGPTNscLt7CSEyA8J9s&si=L1Rb54TSXQnuh3gU',
      type: 'كرتون'
    },
    {
      name: 'كرتون للبيت رب يحميه',
      description: 'قصة أبرهة وقصة عبد المطلب مع بئر زمزم.',
      link: 'https://youtu.be/LSR9TrXAS6c?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون الابن البار',
      description: 'عمل مدبلج بشكل رائع ومشوق، كل مقطع به عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PL8Lj2mMCc6n4gLXzfjAfVK3QX6AbifXtv&si=Z1GxIXn_PXsmD_g2',
      type: 'كرتون'
    },
    {
      name: 'كرتون أسرار الحياة',
      description: 'مغامرات شيقة في جسم الإنسان تبرز عظيم صنع الخالق سبحانه.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQENQZMWBJtDFDEBeXv2cgO&si=rnFwa_yXm9Hof7nU',
      type: 'كرتون'
    },
    {
      name: 'كرتون الجوهرة',
      description: 'من حلقة واحدة ويركز على الاستعانة بالله في الشدائد.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTzg7o72weAJZ9DpF9TXqz8&si=9naZ7TA5KBm5yr6I',
      type: 'كرتون'
    },
    {
      name: 'كرتون النمر الأبيض',
      description: 'النمر الأبيض النادر يهرب من الصيادان.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRpnAiFcD7NyO8FuSHJ2oci&si=Tgpq06jEtuzVwXRr',
      type: 'كرتون'
    },
    {
      name: 'كرتون ذات الوشاح',
      description: 'قصة ليلى مع جدتها والذئب في حلقة واحدة.',
      link: 'https://youtu.be/UAYbN7h316k?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون رائد',
      description: 'كرتون من حلقة واحدة متصلة الأحداث.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRnHG6ahdg58Crs12Z9hZNh&si=4wdaXlH05EXG3xKP',
      type: 'كرتون'
    },
    {
      name: 'كرتون تن تن',
      description: 'كرتون من حلقة واحدة متسلسلة الأحداث.',
      link: 'https://youtu.be/ZFiA92MKJCE?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون أصدقاء الحي',
      description: 'مغامرات الأصدقاء الشجعان في الحي.',
      link: 'https://youtube.com/playlist?list=PLv2S1hPlILO3t0TerFgPi-YmHjiAxU4pg&si=ESy31gO8-NmWahTS',
      type: 'كرتون'
    },
    {
      name: 'كرتون قصص من التاريخ',
      description: 'كرتون قصص من التاريخ.',
      link: 'https://youtube.com/playlist?list=PLB7rtFFiP_CzasGOU1L2-KTNoWmafFAGy&si=cghSrkQi_QnTrDTd',
      type: 'كرتون'
    },
    {
      name: 'كرتون تل الأحلام',
      description: 'كرتون تل الأحلام.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRtItBlpQpXkGv0DSvq2DN4&feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون قصص الإنسان في القرآن',
      description: 'كرتون قصص الإنسان في القرآن.',
      link: 'https://youtube.com/playlist?list=PLB7rtFFiP_CytRqMzct5nng3Wh1wwsL7Q&feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون مغامرات خلد',
      description: 'كرتون مغامرات خلد.',
      link: 'https://youtu.be/Ethb0ADv-T8?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون الولد الصالح',
      description: 'مسلسل رسوم متحركة يروي قصة صبي صغير يواجه مصاعب الحياة في مدينة كبيرة، ويتغلب عليها بتمسكه بقيمه وإيمانه وأخلاقه الحميدة.',
      link: 'https://drive.google.com/drive/folders/10OQg29QFAo-vo5jlT3KFfcUX0dVUDWds',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكاية الجرة (الأمانة)',
      description: 'العمل حول قصة عائلة فقيرة تجد كنزًا (جرة ذهب) في منزل اشترته، فتواجه صراعًا أخلاقيًا بين الاحتفاظ بالمال أو رده لصاحبه الأصلي بدافع التمسك بقيمة الأمانة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQgHEUZG96QADa0SdA6Chf4&si=dcHht92zF4mr-4wb',
      type: 'كرتون'
    },
    {
      name: 'فيلم كرتون القرصان الأسود',
      description: 'فيلم كرتون القرصان الأسود.',
      link: 'https://youtu.be/t81e1NT1B7Y?si=OwzRSu5Ek9ppxuJK',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكايات نطوط',
      description: 'كرتون "حكايات نطوط" هو مسلسل كرتوني كوميدي يروي مغامرات نطوط القرد الذي يسعى للعثور على وظيفة مناسبة ويتنقل نطوط بين مهن مختلفة.',
      link: 'https://t.me/eayyrw',
      type: 'كرتون'
    },
    {
      name: 'كرتون ماهر صديق البيئة',
      description: 'كرتون ماهر صديق البيئة.',
      link: 'https://t.me/+RE8yyrIDd2w3Yzdk',
      type: 'كرتون'
    },
    {
      name: 'فيلم كرتون الراكون وليد',
      description: 'فيلم كرتون الراكون وليد.',
      link: 'https://t.me/+7HL9wd13RWFlNzg0',
      type: 'كرتون'
    },
    {
      name: 'فيلم كرتون حارس الغابة',
      description: 'فيلم كرتون حارس الغابة.',
      link: 'https://t.me/+aJI3qJAm4vZjYTI0',
      type: 'كرتون'
    },
    {
      name: 'برنامج أسماء الله الحسنى',
      description: 'سلسلة تبسط معاني أسماء الله الحسنى بأسلوب إيماني ورائع للصغار.',
      link: 'https://youtube.com/playlist?list=PLcitu3ZrbYgRXYg5_q5LTJHFeinSnXZc6&si=z3lNaBHLmRR-F1s-',
      type: 'برنامج'
    },
    // All the segments, programs and songs from the 6+ age groups apply here too
    {
      name: 'فاصل فاكهة أو خضار وفائدة',
      description: 'في كل مرة نعرف مميزات ثمرة معينة وخصائصها الفريدة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQAOgWP8AaV5G8YU_rQeCfO&si=6DtLroaFe6gb3O7V',
      type: 'فاصل'
    },
    {
      name: 'فاصل سبحان من علمه',
      description: 'الحيوانات مخلوقات متنوعة لنتفكر في عظم من علمها تدبير شؤونها.',
      link: 'https://youtube.com/playlist?list=PLXwTDEZdV1jrKsEAK3fzo47qzXH38CIUj&si=fl2zur2BaLdqehPK',
      type: 'فاصل'
    },
    {
      name: 'فاصل آداب وأخلاق',
      description: 'آداب وأخلاق متنوعة.',
      link: 'https://youtube.com/playlist?list=PLdMfjfvej80qvB3mDC2P83dMs0BrrpjoJ&si=G65pvqGHxu5L24uH',
      type: 'فاصل'
    },
    {
      name: 'فاصل قطاف الأفانين',
      description: 'أروع اللطائف التفسيرية المنتقاة، عمل لا يتجاوز دقيقتين لكل مرة.',
      link: 'https://youtube.com/playlist?list=PLYL0v0WHaeCEmbqmNJIVenj7oqhT-DzOB&si=D6oAAB-25HyN_t-V',
      type: 'فاصل'
    },
    {
      name: 'فاصل دمتم سالمين',
      description: 'فاصل كرتوني ظريف ومتنوع.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOr_3dQe-_VzSWLkVuLOwgPs&si=yuCbQbsjbCdCF2R9',
      type: 'فاصل'
    },
    {
      name: 'فاصل اللؤلؤ والمرجان',
      description: 'فاصل كرتوني أحاديث نبينا كاللؤلؤ والمرجان تقومنا.',
      link: 'https://youtube.com/playlist?list=PLuuMS5dKUsUJIxLTfLQXOFAzVe7vSIBFD&si=UHSuaWcCuapXNByX',
      type: 'فاصل'
    },
    {
      name: 'فاصل شخصية في دقيقة',
      description: 'في دقيقة نتعرف على سيرة مختصرة لأعلام من أهل العلم.',
      link: 'https://youtube.com/playlist?list=PLXwTDEZdV1jrBy7_xgfPysX-27HglKSk5&si=N1PMKM4UHX_cOCQ-',
      type: 'فاصل'
    },
    {
      name: 'فاصل الصلاة + أخلاق',
      description: 'فاصل كرتوني فيه توجيهات متعلقة بجانب الصلاة وجانب الأخلاق.',
      link: 'https://www.youtube.com/playlist?list=PL9IvgYFQrMWQOV0Foi16bCgOhI81EaU7X',
      type: 'فاصل'
    },
    {
      name: 'فاصل دروس أبي (العقيدة)',
      description: 'فاصل كرتوني تعليمي لبعض أساسيات العقيدة في شكل أناشيد والعمل أنتج لقنوات المجد.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQYSuYpy7qBbS7_U2a2GTTi&si=9iI_B7pmaNWo6x8x',
      type: 'فاصل'
    },
    {
      name: 'فاصل نصيحة حلا',
      description: 'فاصل كرتوني تقوم حلا بعرض في كل حلقة فوائد أحد الأطعمة.',
      link: 'https://youtube.com/playlist?list=PLIPFGKUJIZPyA_xZAgTahmBwKVGywf9yq&si=FiLNnV4yaOj0-wNV',
      type: 'فاصل'
    },
    {
      name: 'فاصل مع الحبيب',
      description: 'يتضمن في كل مرة أحد المواقف المزهرة من سيرة نبينا الكريم.',
      link: 'https://youtube.com/playlist?list=PLYL0v0WHaeCE30RwTrTBxmuChh7aTwQiH&si=fHvuKn9A4nS3w_gp',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني بيت المرح',
      description: 'فاصل كرتوني بيت المرح.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm3tlrZm3ErhAgfWmaATDnhA&si=7p1yOhIpiJB9zsyx',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني إسلامنا',
      description: 'فاصل كرتوني إسلامنا.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm1Avx9HS-wRMmBafYJSEwsH&si=Z4eDt16HGjw8x1sk',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني مغامرات سلمى',
      description: 'فاصل كرتوني مغامرات سلمى.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm2zAxUxq_5o6hg8nXtfkOG4&si=7k0n1LiPX_bs_UsN',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني عظماء الإسلام',
      description: 'فاصل كرتوني عظماء الإسلام.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm1x621KME1f5N2pZ8ltP6XC&si=3L_tXZUN1vynkad1',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني قصص من القران الكريم',
      description: 'فاصل كرتوني قصص من القران الكريم.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm1D9pM7kXa_5nvvBFB4ey5s&si=25n2h22E6HwLB-fq',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني قصص الأنبياء',
      description: 'فاصل كرتوني قصص الأنبياء.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm0CXXl-HuAn7XDIUQJuw0Tp&si=km0GAHi8RU0TNoT-',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني قصص من حياة النبي',
      description: 'فاصل كرتوني قصص من حياة النبي.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm2LmGpB4u7ZcCTNcVwu5iaW&si=ei6tzh-X1PVIQVFF',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني رحلات الحافلة العجيبة',
      description: 'فاصل كرتوني رحلات الحافلة العجيبة.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm2XQ0pA8YMont0nEndnXhPQ&si=PID4fzG_LS936kI7',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني مكارم الأخلاق',
      description: 'فاصل كرتوني مكارم الأخلاق.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm3xqabM5vUw69-sqWywSFz7&si=qiK8gFmvA3OWFW06',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني بيئتنا خضراء',
      description: 'فاصل كرتوني بيئتنا خضراء.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm1QDLrWHC8Xv4v65ifoeguH&si=oqYEsv_tfM241_mx',
      type: 'فاصل'
    },
    {
      name: 'فاصل كرتوني بنين وبنات',
      description: 'فاصل كرتوني بنين وبنات.',
      link: 'https://youtube.com/playlist?list=PL0XvsQvmdRm0a30PidJL9DBuXsMcJtqkP&si=_0sGyKUVcHkj2F74',
      type: 'فاصل'
    },
    {
      name: 'فاصل صيامي',
      description: 'فاصل تعليمي للأطفال لأهم أحكام الصوم.',
      link: 'https://youtube.com/playlist?list=PLdMfjfvej80piCv1M0H6z4moU5pOYXAgu&si=C3PLWmBidK5FTf4B',
      type: 'فاصل'
    },
    {
      name: 'فاصل قصص أبي (السيرة)',
      description: 'فاصل كرتوني تعليمي لقصص الأنبياء في شكل أناشيد والعمل أنتج لقنوات المجد.',
      link: 'https://youtube.com/playlist?list=PLIet3vFnH7GbLWue_VTnFc5flLwHU0eGs&si=Dd1dHeNvYAgf8TVf',
      type: 'فاصل'
    },
    {
      name: 'فاصل أنيس المتدبر',
      description: 'لطائف وهدايات من كتاب رب البريات سبحانه.',
      link: 'https://youtube.com/playlist?list=PLYL0v0WHaeCGCtzqeFXM5-gSJVpsj1Fn3&si=x07wJ0df1QsE4U7-',
      type: 'فاصل'
    },
    {
      name: 'فاصل عشعوش و منفوش',
      description: 'مواقف عشعوش ومنفوش مع الجار.',
      link: 'https://youtube.com/playlist?list=PLk9U9GgNbZ2LCiqQRjIazPdwB6mHKo6-4&si=l1ddoZcFKftUFAYp',
      type: 'فاصل'
    },
    {
      name: 'فاصل منطاد الأحلام',
      description: 'في كل مرة نتعرف على أحد الأماكن والمعالم التاريخية لحضارتنا.',
      link: 'https://youtube.com/playlist?list=PL4SNO4EnpLqVGDYif8AStPcIB55q1t8ui&si=8VYgMOGN8XD-8OGi',
      type: 'فاصل'
    },
    {
      name: 'فاصل عندي سؤال',
      description: 'فاصل عندي سؤال.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWT3O5hpwu1aJC6i2JjYlc7J&feature=shared',
      type: 'فاصل'
    },
    {
      name: 'فاصل العشرة المبشرون بالجنة',
      description: 'فاصل العشرة المبشرون بالجنة.',
      link: 'https://youtube.com/playlist?list=PLtcnX4DLfL4w83ZOXqtr0UE2nDSWBLo7Y&si=EpzG58IWnYTDNwCb',
      type: 'فاصل'
    },
    {
      name: 'فاصل من قصص القران + من أسباب النزول',
      description: 'فاصل من قصص القران + من أسباب النزول.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSUM1aXQ_uTAZblFfr66lUf&si=bOcNrgucHatLBQC7',
      type: 'فاصل'
    },
    {
      name: 'فاصل أمهات المؤمنين + صحابيات',
      description: 'فاصل أمهات المؤمنين + صحابيات.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWR2yOChzysoCATmv_VlwmRe&si=hIAm96vtKJxX9a9C',
      type: 'فاصل'
    },
    // Programs
    {
      name: 'برنامج قصص الرسول',
      description: 'برنامج مميز وفريد للأطفال للقصص المشهورة من الكتاب والسنة.',
      link: 'https://youtube.com/playlist?list=PL3s_Rb1g39esbFRv6Mu73cbx-s52P-U0j&si=XWYIdjD1KiAnYC1P',
      type: 'برنامج'
    },
    {
      name: 'برنامج قصص الرسول ج2',
      description: 'برنامج مميز وفريد للأطفال للقصص المشهورة من الكتاب والسنة.',
      link: 'https://youtube.com/playlist?list=PLlL4Y4-VWY4SulcfWXFrx6b6sKs6hH166&si=ok0afNOMKw1zxBN2',
      type: 'برنامج'
    },
    {
      name: 'برنامج حي اللوز',
      description: 'أحداث مشوقة بلغة فصحى، النصف الأول من المقطع هو الذي به الأحداث.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTmbWaqkolOur7u-S7NXc0D&si=goZRWl4DMcfhY86V',
      type: 'برنامج'
    },
    {
      name: 'برنامج ميدان التحدي',
      description: 'برنامج رياضي تنافسي مشوق.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWR9JFszqAiHjD17r8RRexgF&si=2uw_OXp7bto4nOJQ',
      type: 'برنامج'
    },
    {
      name: 'برنامج يحكى أن',
      description: 'يروي لنا العم مروان قصة باللغة الفصحى بأسلوب مشوق للطفل.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRS4SYCsD3pccsvmqmVMD5R&si=DCjVQYH9oc4A7z0Y',
      type: 'برنامج'
    },
    {
      name: 'برنامج أوان',
      description: 'برنامج ثقافي تنافسي متعلق بالصلاة.',
      link: 'https://youtube.com/playlist?list=PLXwTDEZdV1jp-Rso9SX_mmvk16bPonek4&si=9QNrgOG48wXPT46a',
      type: 'برنامج'
    },
    {
      name: 'برنامج مسابقة الصحب الكرام',
      description: 'برنامج ثقافي تنافسي متعلق بالصحابة رضوان الله عليهم.',
      link: 'https://youtube.com/playlist?list=PLXwTDEZdV1jq9SPhRUJj0yktN6kpJIxBf&si=ujtjJ7jGf2i0GSk6',
      type: 'برنامج'
    },
    {
      name: 'برنامج حكايا ظريفة',
      description: 'برنامج حكايا ظريفة.',
      link: 'https://youtube.com/playlist?list=PLG1oN-I474WsQElOq75QAvbzhfaNTBcVs&si=2CsKQn5KiD_M1cz4',
      type: 'برنامج'
    },
    {
      name: 'برنامج قصص الأنبياء',
      description: 'برنامج قصص الأنبياء.',
      link: 'https://youtube.com/playlist?list=PLG1oN-I474WsVHGRTv--t1s4lX3kjMmfa&si=gyY-CR_3iAsUXTy_',
      type: 'برنامج'
    },
    {
      name: 'برنامج السيرة النبوية',
      description: 'برنامج السيرة النبوية.',
      link: 'https://youtube.com/playlist?list=PLG1oN-I474Wt-eEQwMggkTYfmrzavNVxy&si=Bb4tUr-HzGUDda1e',
      type: 'برنامج'
    },
    {
      name: 'برنامج العشرة المبشرين بالجنة',
      description: 'برنامج العشرة المبشرين بالجنة.',
      link: 'https://youtube.com/playlist?list=PLWM77VifTogCROL5DGQXEZ0VBCa-gPkZh&si=-6vT4rdK0QXTvKhZ',
      type: 'برنامج'
    },
    {
      name: 'برنامج نصائح سمسم',
      description: 'برنامج نصائح سمسم.',
      link: 'https://youtube.com/playlist?list=PLtjWCOtcUAsnyLxYJSUAcwOgBE-IzazaJ&si=G4oVMm_0naXm6moV',
      type: 'برنامج'
    },
    // Songs
    {
      name: 'أناشيد المجموعة 1',
      description: 'مجموعة متنوعة من الأناشيد الهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQfzBLm-eFkWVH1eZPcLsUy&si=c9ovxKBl-YcHIVHu',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد المجموعة 2',
      description: 'مجموعة متنوعة من الأناشيد الهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRWdhj4a0mWIva1hIih3o-v&si=P9or4LbJ3mOod5GK',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد المجموعة 3',
      description: 'مجموعة متنوعة من الأناشيد الهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWR0FX63thlt0srcTQmE3tfQ&si=_h9EAoC___lIum9h',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد المجموعة 4',
      description: 'مجموعة متنوعة من الأناشيد الهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRLUAP9fNamzN4UdNzrXKG0&si=KpVYapA1TmQ0e99x',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد المجموعة 5',
      description: 'مجموعة متنوعة من الأناشيد الهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSbkhwmvVZpFtiWMBmqsWyb&si=7M4ly4SWfLSGSy2s',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد بمناسبة العيد',
      description: 'أناشيد متنوعة بخصوص العيد.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQl7XEszir8PalDsVXRQxbQ&si=uyEDXc0rCxpd9h_f',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد بمناسبة رمضان',
      description: 'أناشيد متنوعة لعظم رمضان واستقباله كما ينبغي.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQKOoh8Dn5p91wmvLxK-mE5&si=EFTILqv2iUgNjBuM',
      type: 'أناشيد'
    },
    {
      name: 'كليبات سلسلة فنار',
      description: 'كليبات سلسلة فنار.',
      link: 'https://youtube.com/playlist?list=PLJLEQ92sgU-0njzzHyExcHpinl6M6YIYv&si=_KoZCs_kQO8kEDJr',
      type: 'أناشيد'
    },
    {
      name: 'أناشيد راديو دال',
      description: 'مجموعة أناشيد من راديو دال للأطفال تتميز بالصوت الطفولي المحبب النقي بدون موسيقى أو إيقاعات وتوصل رسائل هادفة تعزز القيم.',
      link: 'https://t.me/daldaall',
      type: 'أناشيد'
    },
    // Applications
    {
      name: 'تطبيق سالم',
      description: 'تطبيق يستهدف تعليم الأطفال كيفية نطق الحروف والكلمات العربية حتى الوصول إلى تعليم تلاوة سورة الفاتحة .. وذلك في إطار قصصي مشوق وممتع للأطفال ، مع استخدام أحدث ما توصلت إليه تقنيات الذكاء الاصطناعي للتعرف على الصوت (  Speech Recognition )  مع التصحيح الآلي للطفل عند قراءته للحروف الكلمات أو عند تلاوته لسورة الفاتحة',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.tafseer.salem',
      iosLink: 'https://apps.apple.com/sa/app/%D8%B3%D8%A7%D9%84%D9%85-salem/id1623387105?l=ar',
      type: 'تطبيقات'
    },
    {
      name: 'تطبيق عدنان معلم القرآن',
      description: 'هو برنامج تعليمي موجه للأطفال يهدف إلى تعليمهم قراءة القرآن الكريم وحفظه وتجويده بطريقة تفاعلية وممتعة، من خلال الاستماع والتكرار والرسوم المتحركة والألعاب التعليمية، مما يجعل تعلم القرآن تجربة مشوقة وسهلة الفهم للصغار.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.tagmedia.adnan',
      iosLink: 'https://apps.apple.com/us/app/%D8%B9%D8%AF%D9%86%D8%A7%D9%86-%D9%85%D8%B9%D9%84%D9%85-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86/id565905501',
      type: 'تطبيقات'
    },
    {
      name: 'تطبيق تعليم الأطفال الوضوء و الصلاة',
      description: 'يهدف إلى تعليم الأطفال صفة الوضوء والصلاة بأسلوب مبسط وعرض جذاب، يشمل مجموعة من الوسائط الإلكترونية والرسومات والتدريبات التي تسهل وتقرب الفهم للمسلم الصغير. هذا وقد احتوى التطبيق على عرض مرئي لتعليم الوضوء، وآخر لتعليم الصلاة حسب الصلوات الخمس.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.zadgroup.salahkidsedu',
      iosLink: 'https://apps.apple.com/us/app/%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84-%D8%A7%D9%84%D9%88%D8%B6%D9%88%D8%A1-%D9%88-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9/id513666601',
      type: 'تطبيقات'
    },
    {
      name: 'لعبة قدوتي',
      description: 'منصة تفاعلية تهدف إلى تعليم النشء واليافعين السيرة النبوية بطريقة شيقة ونافعة؛ تعزز لديهم عمق التعرف على شخصية النبي صلى الله عليه وسلم وعظيم منزلته عن الله عز وجل، وما اختصه به من شمائل وخصائص؛ لتملأ قلوبهم حبا له وتحثهم على اتباع سنته والتخلق بأخلاقه',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=net.qudwaty.app',
      iosLink: 'https://apps.apple.com/kw/app/qudwaty/id6711348873',
      type: 'تطبيقات'
    },
    {
      name: 'لعبة كنز الأثاب',
      description: 'انضم إلى مغامرة مثيرة في كنز الأثاب، لعبة سردية شيقة تتبع رحلة ثلاثة أبطال شبان. استكشف وتعرف على شخصيات رائعة بينما تساعدهم في اكتشاف وحل ألعاب مسلية.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.zadgroup.sacredfig',
      iosLink: 'https://apps.apple.com/sa/app/kanz-al-athab/id6447755919',
      type: 'تطبيقات'
    }
  ];

  // Combine regular works with surah works
  const allWorks: Work[] = [...works, ...surahWorks];

  const filteredWorks = (() => {
    if (selectedFilter === '❤️ المفضلة') {
      return favorites.filter(work => {
        const matchesSearch = searchQuery === '' || 
          work.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          work.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      });
    }
    return allWorks.filter(work => {
      const matchesFilter = selectedFilter === 'الكل' || work.type === selectedFilter;
      const matchesSearch = searchQuery === '' || 
        work.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        work.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  })();

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'كرتون': return 'bg-rayahen-orange text-white';
      case 'فاصل': return 'bg-rayahen-blue text-white';
      case 'برنامج': return 'bg-rayahen-green text-white';
      case 'أناشيد': return 'bg-rayahen-yellow text-foreground';
      case 'تطبيقات': return 'bg-rayahen-purple text-white';
      case 'القرآن الكريم': return 'bg-emerald-600 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStats = () => {
    const cartoon = allWorks.filter(work => work.type === 'كرتون').length;
    const segments = allWorks.filter(work => work.type === 'فاصل').length;
    const programs = allWorks.filter(work => work.type === 'برنامج').length;
    const songs = allWorks.filter(work => work.type === 'أناشيد').length;
    const apps = allWorks.filter(work => work.type === 'تطبيقات').length;
    const surahs = allWorks.filter(work => work.type === 'القرآن الكريم').length;
    return { cartoon, segments, programs, songs, apps, surahs };
  };

  const stats = getStats();

  return (
    <>
      <Helmet>
        <title>الفئة العمرية 9+ سنوات - مبادرة رياحين</title>
        <meta name="description" content="محتوى متقدم للأطفال الأكبر سناً من 9 سنوات فما فوق - كرتون إسلامي، برامج هادفة، أناشيد، تطبيقات مفيدة" />
        <link rel="canonical" href="https://rayahin-kids.lovable.app/age-9-plus" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "الفئة العمرية 9+ سنوات",
            "description": "محتوى متقدم للأطفال الأكبر سناً - كرتون، برامج، أناشيد، تطبيقات مفيدة",
            "url": "https://rayahin-kids.lovable.app/age-9-plus",
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "الرئيسية",
                "item": "https://rayahin-kids.lovable.app"
              }, {
                "@type": "ListItem",
                "position": 2,
                "name": "الفئة العمرية 9+ سنوات"
              }]
            }
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-rayahen-light-blue to-background">
        <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="icon" className="rounded-full">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-rayahen-blue">الفئة العمرية 9+ سنوات</h1>
              <p className="text-muted-foreground">قصص وبرامج تفاعلية للأطفال في سن المدرسة</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث عن الأعمال..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 py-6 text-lg rounded-2xl border-2 border-rayahen-blue/20 focus:border-rayahen-blue transition-colors bg-background/50 backdrop-blur-sm"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['الكل', '❤️ المفضلة', 'كرتون', 'فاصل', 'برنامج', 'أناشيد', 'القرآن الكريم', 'تطبيقات'].map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? 'default' : 'outline'}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full ${filter === '❤️ المفضلة' ? 'border-red-300 hover:bg-red-50' : ''}`}
            >
              {filter}
              {filter === '❤️ المفضلة' && favoritesCount > 0 && (
                <span className="mr-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center">{favoritesCount}</span>
              )}
            </Button>
          ))}
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredWorks.map((work, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow relative">
              <button
                onClick={() => toggleFavorite(work)}
                className="absolute top-3 left-3 z-10 p-1.5 rounded-full hover:bg-muted transition-colors"
                aria-label={isFavorite(work.name, work.link) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              >
                <Heart 
                  className={`h-5 w-5 transition-colors ${isFavorite(work.name, work.link) ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-400'}`} 
                />
              </button>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-2 pr-0 pl-8">
                  <CardTitle className="text-lg leading-tight">{work.name}</CardTitle>
                  <Badge className={getTypeColor(work.type)}>
                    {work.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {work.description}
                </p>
                {work.type === 'تطبيقات' ? (
                  <div className="flex gap-2">
                    <Button 
                      asChild 
                      className="flex-1"
                      variant="outline"
                    >
                      <a 
                        href={work.androidLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                        onClick={() => trackClick(work, work.androidLink)}
                      >
                        <ExternalLink className="h-4 w-4" />
                        تنزيل للآندرويد
                      </a>
                    </Button>
                    <Button 
                      asChild 
                      className="flex-1"
                      variant="outline"
                    >
                      <a 
                        href={work.iosLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                        onClick={() => trackClick(work, work.iosLink)}
                      >
                        <ExternalLink className="h-4 w-4" />
                        تنزيل للأيفون
                      </a>
                    </Button>
                  </div>
                ) : (
                  <Button 
                    asChild 
                    className="w-full"
                    variant="outline"
                  >
                    <a 
                      href={work.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                      onClick={() => trackClick(work)}
                    >
                      <ExternalLink className="h-4 w-4" />
                      مشاهدة العمل
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <Card className="bg-gradient-to-r from-rayahen-light-blue to-rayahen-light-green">
          <CardHeader>
            <CardTitle className="text-center">إحصائيات المحتوى</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-rayahen-orange">{stats.cartoon}</div>
                <div className="text-sm text-muted-foreground">كرتون</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rayahen-blue">{stats.segments}</div>
                <div className="text-sm text-muted-foreground">فواصل</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rayahen-green">{stats.programs}</div>
                <div className="text-sm text-muted-foreground">برامج</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rayahen-yellow">{stats.songs}</div>
                <div className="text-sm text-muted-foreground">أناشيد</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">{stats.surahs}</div>
                <div className="text-sm text-muted-foreground">القرآن الكريم</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rayahen-purple">{stats.apps}</div>
                <div className="text-sm text-muted-foreground">تطبيقات</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
};

export default AgeGroup9Plus;