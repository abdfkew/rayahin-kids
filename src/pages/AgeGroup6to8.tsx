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

const AgeGroup6to8 = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { favorites, isFavorite, toggleFavorite, favoritesCount } = useFavorites('6-8');
  const { trackClick } = useClickTracking('6-8');
  const works: Work[] = [
    // Cartoons for 6-8 age group
    {
      name: 'كرتون سنان',
      description: 'سنان والأصدقاء في الغابة.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOohl-NPh6faSjobYVD5nrTK&si=ihf2D1X-Txrlu8Na',
      type: 'كرتون'
    },
    {
      name: 'كرتون بيت الصيصان',
      description: 'الصيصان مع أمهم، يوجد له مقطعان في كل مقطع عدة حلقات ويكتفى بحلقة في كل مرة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSpKJfcC3YqxUk4G1H3fp8w&si=MPSGEKr4T28jYyYJ',
      type: 'كرتون'
    },
    {
      name: 'كرتون جزيرة الأبطال',
      description: 'مسلسل كرتوني.',
      link: 'https://youtube.com/playlist?list=PLW-zpzAUQKiE6XQeg4JJezeJD_0tvGEti&si=wREfRL_eds8izQx0',
      type: 'كرتون'
    },
    {
      name: 'كرتون طقوس',
      description: 'في كل حلقة أحداث تؤدي إلى تعلم معلومات عن الطقس.',
      link: 'https://youtube.com/playlist?list=PL921qE6zItpyGwX7Hky6epH_SOiMFaDSS&si=zxSOGAE99gva-UuC',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكايات جدي',
      description: 'قصص متنوعة يرويها الجد، له مقطعان في كل مقطع عدة حلقات ويكتفى بحلقة في كل مرة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWThVf8cgO7armToZtN-z6sQ&si=HzVy5eAyPE8rpXuB',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكيم الأقزام',
      description: 'حكيمو القزم الطبيب يساعد الحيوانات.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOogdG8mZMNTPg0Ez3D-Y2EL&si=D_RdCXxs8EeYXW03',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكايات الأرانب',
      description: 'أسرة الأرانب المرحة.',
      link: 'https://youtube.com/playlist?list=PLhhRgAbEHZjmq1m-drXDXC7nW9tYKaKoq&si=TK71-SxxFP6UYCLc',
      type: 'كرتون'
    },
    {
      name: 'كرتون قرقش و دندش',
      description: 'البطريقان قرقش وندندش، العمل يتكون من حلقة واحدة متصلة الأحداث.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQsFu43c8ySUN9ZPxfZ_YGi&si=_MW3i0F3NSJ00GqU',
      type: 'كرتون'
    },
    {
      name: 'كرتون رسالة ملك',
      description: 'معلم يروي للطلاب بعض أمجاد المسلمين بالأندلس، العمل من حلقة واحدة متصلة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQ2hrsRHL3kvwzq3OWoMGEn&si=dZNOeEsNuFuVz3S1',
      type: 'كرتون'
    },
    {
      name: 'كرتون رحلة البحث عن زاهر',
      description: 'يخوض الأصدقاء عدة مغامرات للبحث عن زاهر.',
      link: 'https://youtube.com/playlist?list=PLGchhhaNoBRhlJdSJ_q_282Ym6qJRprrH&si=e9JNoyI6a6UybC-t',
      type: 'كرتون'
    },
    {
      name: 'كرتون مدينة النخيل',
      description: 'الأصدقاء في المدينة الهادئة والمسالمة.',
      link: 'https://youtube.com/playlist?list=PLBlU2PbfSN6Z6W9w3P_nI2BulvHche4gL&si=EcOGeGRQtjjQgmKE',
      type: 'كرتون'
    },
    {
      name: 'كرتون نقار الخشب',
      description: 'توجد في كل مقطع حلقة واحدة إلا آخر مقطع توجد به حلقات أكثر.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRgCt9c3Wxto4P5UzbCZlJO&si=_t1jXwSSSw6KWETN',
      type: 'كرتون'
    },
    {
      name: 'كرتون القط الضائع',
      description: 'قط ضاع من أمه فخاض مغامرات حتى وجدها في النهاية.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOpQrYhInNXBUNCH4GkwJ0WD&si=rCWAKKgD8SEr2FeE',
      type: 'كرتون'
    },
    {
      name: 'كرتون نمول',
      description: 'مع النمل وباقي الحشرات مغامرات شيقة، له ثلاث مقاطع في كل مقطع عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PLJ1GltoI8off4T0OpLu0BirxHQVsde60h&si=RoAqstvv0hRo_1hN',
      type: 'كرتون'
    },
    {
      name: 'كرتون الدب راضي',
      description: 'الدب مع أمه يتعلم الكثير، له مقطعين في كل مقطع عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PLm_n8cl7QSUHLXaom5JHATYBLYCNRjvpb&si=DwHNfYvkU9jZUAPX',
      type: 'كرتون'
    },
    {
      name: 'كرتون توتة توتة',
      description: 'حكايات مسلية وتعليمية.',
      link: 'https://youtube.com/playlist?list=PLIPFGKUJIZPy6QvT9MqceQgD3QUPpBhX-&si=EdozrxFRKrGm6nLH',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكايات الفوانيس',
      description: 'قصص يرويها العم مصباح تعبر عن رسائل وحكم.',
      link: 'https://youtube.com/playlist?list=PLWlTzsByCq6DtiGly3ibCFiofIv1soOuI&si=0tx9FJF7lewRk2Ra',
      type: 'كرتون'
    },
    {
      name: 'كرتون الحصان الحكيم',
      description: 'الحصان الحكيم مع باقي الحيوانات مواقف تمثيلية تعليمية.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRRyKLZha820Lw6p4IW061_&si=nEUO_V6BQG90rDKR',
      type: 'كرتون'
    },
    {
      name: 'كرتون مع مازن',
      description: 'يتعلم مازن من جده أمور متعددة عن طريق طرحه للأسئلة.',
      link: 'https://youtube.com/playlist?list=PL921qE6zItpx1yNCCf_a4-L9Nn5srGATQ&si=XnZ_jSr9MJXTwNw5',
      type: 'كرتون'
    },
    {
      name: 'كرتون معجون وفرشاة',
      description: 'مغامرات معجون وباقي الأدوات، توجد بعض الحلقات أما الحلقات الكاملة فموجودة في مقطع واحد في الأخير.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSIKrg3iaRZZsciAoVtl_JI&si=-Gn8669uhguHHs-M',
      type: 'كرتون'
    },
    {
      name: 'كرتون جزيرة دبدوب',
      description: 'يدير دبدوب جزيرة في وسط المحيط ومعه بعض الحيوانات.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOpGJthKCYdqhS7K0ue_UnpK&si=D_iE5gtQef6cE0kP',
      type: 'كرتون'
    },
    {
      name: 'كرتون رحلة في الجسم',
      description: 'مع زيدو تعرف على بعض أعضاء الجسم.',
      link: 'https://youtube.com/playlist?list=PLtcnX4DLfL4z-CpO-YevCAdKy-DzhxmBL&si=pnZiUaMYyeoLUEnr',
      type: 'كرتون'
    },
    {
      name: 'كرتون الصديقان',
      description: 'الصديقان البطريقان، توجد عدة حلقات في مقطع واحد.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRTaQqoD1MmeMHUtN45xtMu&si=22IFjU30GTtrzIJF',
      type: 'كرتون'
    },
    {
      name: 'كرتون سيمبا',
      description: 'سيمبا تجهزه الحيوانات ليكون ملك الغابة بعد أبيه، توجد عدة حلقات في كل مقطع.',
      link: 'https://youtube.com/playlist?list=PLJ1GltoI8offr3Qmjbadace9OzEy8N0kI&si=_CAWz6gdf_jOUQ_m',
      type: 'كرتون'
    },
    {
      name: 'كرتون الأبطال الصغار',
      description: 'مغامرات الصغار، توجد عدة حلقات في مقطع واحد.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTH5a_ISSZ2aec-tk10hDGs&si=kTWK2crLawHAtJwv',
      type: 'كرتون'
    },
    {
      name: 'كرتون سفير المعرفة',
      description: 'نتعرف في كل حلقة على جوانب في الطبيعة والعلوم.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSV6S7xMm1hq4eFF-uWcy7O&si=xk1gn0EVeYDJpLEC',
      type: 'كرتون'
    },
    {
      name: 'كرتون ألف سؤال وسؤال',
      description: 'مغامرات عدة.',
      link: 'https://youtube.com/playlist?list=PL89UBKl_viRgpLF9U2e61llLeWVTNqihN&si=xHzBv8aMJlax5qis',
      type: 'كرتون'
    },
    {
      name: 'كرتون حفيدي',
      description: 'يغامر خالد في القرية مع جدته، في كل مقطع حلقة عدا المقطع الأخير به حلقات أكثر.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSuMTSp1C9PMhbDNquNkiMZ&si=PuhARnW3RK-lkKsx',
      type: 'كرتون'
    },
    {
      name: 'كرتون الأخوات س',
      description: 'كرتون تتعلم فيه سارة من عائلتها.',
      link: 'https://youtube.com/playlist?list=PLCSIIJ_J00Kw1TWzNV02lkIeIMjhPlQL7&si=84rfqbDrxE9NiOwj',
      type: 'كرتون'
    },
    {
      name: 'كرتون أصدقاء المدرسة',
      description: 'كرتون لأحداث في المدرسة.',
      link: 'https://youtube.com/playlist?list=PLyimHsZzOubXrYYytckG0eAHxXttvGJvF&si=ksD6ih_v_hVDCnVx',
      type: 'كرتون'
    },
    {
      name: 'كرتون صحبة ريحان',
      description: 'ريحان يروي لهم الجد قصص يستفيدوا منها.',
      link: 'https://youtube.com/playlist?list=PLr3vq-VXb1i3-EtFXNLu2RT339xLVRu2K&si=NurXdOAvBaDIeIWG',
      type: 'كرتون'
    },
    {
      name: 'كرتون أنبياء الله',
      description: 'فيه قصة نبي كل مقطع، العمل جودته الفنية متواضعة لكنه موثوق.',
      link: 'https://youtube.com/playlist?list=PLdMfjfvej80on8YJ3yesSoKe8mMM-no7n&si=9YLph54Sk0licmSk',
      type: 'كرتون'
    },
    {
      name: 'كرتون الرحالة المغامر',
      description: 'يقوم الرحالة بالسفر في البحر ويغامر كثيرًا.',
      link: 'https://youtube.com/playlist?list=PLhc_qaUhLmGTE-bo6oulISANL9EnpN7-8&si=IkOEE8tzEkC3Q9JQ',
      type: 'كرتون'
    },
    {
      name: 'كرتون بطوط الأسود',
      description: 'بط أسود تنمر عليه باقي البط بلونه.',
      link: 'https://youtu.be/oxWbdR9JkNw?si=hmSLj7pgmO6E3dj2',
      type: 'كرتون'
    },
    {
      name: 'كرتون علماء الشرق',
      description: 'في كل حلقة أحد علماء حضارتنا.',
      link: 'https://youtube.com/playlist?list=PLEmGwyAXPir1DREzHzWbhqdS6LWJgEJgO&si=W17ygDtAnHaASmrs',
      type: 'كرتون'
    },
    {
      name: 'كرتون الديناصور الصغير',
      description: 'ديناصور صغير لكنه الأقوى في الغابة.',
      link: 'https://youtube.com/playlist?list=PLIPFGKUJIZPx8Rozg_10gj8tGherP34wo&si=A9RODTx5Z7rpF-DN',
      type: 'كرتون'
    },
    {
      name: 'كرتون مطاردات الثعالب',
      description: 'دجاجات لكنهن يطرن.',
      link: 'https://youtube.com/playlist?list=PLGchhhaNoBRj2SWvbAjuY1dL8c38BpByM&si=5n5SlhfxYEY6aiCX',
      type: 'كرتون'
    },
    {
      name: 'كرتون جحا',
      description: 'جاء جحا إلى العصر الحديث ويحاول فهم التغيرات.',
      link: 'https://youtube.com/playlist?list=PLGchhhaNoBRj6D1jzQLqAYZrfeqg07YvM&si=IQLnQ-zj3CVNXD2i',
      type: 'كرتون'
    },
    {
      name: 'كرتون قرية التوت',
      description: 'دبلجة العمل ممتازة، في كل مقطع عدة حلقات.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOrijt8Vu9CbpM3CB1oz5R4y&si=dQi7HfA15Guj_-i3',
      type: 'كرتون'
    },
    {
      name: 'كرتون زعتور',
      description: 'مغامرات أهل الحي.',
      link: 'https://youtube.com/playlist?list=PLhc_qaUhLmGSlN8Mv587MKPGWaKt8qAxa&si=O6HXlfNp13DNHgvD',
      type: 'كرتون'
    },
    {
      name: 'كرتون مدينة الأطفال',
      description: 'في مدينة الأطفال كل منهم له منصب.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQjp4YLVlThJrChK2nmGxtu&si=hdLcT2IY29CUaKHx',
      type: 'كرتون'
    },
    {
      name: 'كرتون الديناصورات الصغيرة',
      description: 'مغامرات الديناصورات.',
      link: 'https://youtube.com/playlist?list=PLNej9S8yDTOrPiJ-Vb8l9gY76KsIyQFLG&si=EtXRO2RU6eT8WHny',
      type: 'كرتون'
    },
    {
      name: 'كرتون قرية السعادة',
      description: 'كرتون مشوق.',
      link: 'https://youtube.com/playlist?list=PLyimHsZzOubVZ0N96B--53lXrWL5VOiOp&si=bZzRyCg9mNYDB7iC',
      type: 'كرتون'
    },
    {
      name: 'كرتون تنتون',
      description: 'خرج تنتون من البيضة ليجد خالد وخلود عنده.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRdLOFVW8n1SBoq3EHBL5CL&si=Kgp6pt5cyRAAajTh',
      type: 'كرتون'
    },
    {
      name: 'كرتون الماكرون',
      description: 'حيوانات الغابة، مقطعان، المقطع الأول به حلقتان والثاني حلقة واحدة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSyIU_AYXnRLY892koa7v__&si=1Sw5yYeVXLaQ6k-7',
      type: 'كرتون'
    },
    {
      name: 'كرتون بابار',
      description: 'كرتون بابار.',
      link: 'https://t.me/+aLRASZbBEKgwNTg0',
      type: 'كرتون'
    },
    {
      name: 'كرتون خضور',
      description: 'كرتون خضور.',
      link: 'https://t.me/+JJQShVTvQl03OTQ0',
      type: 'كرتون'
    },
    {
      name: 'كرتون حكاية نادر',
      description: 'كرتون حكاية نادر.',
      link: 'https://t.me/+8WqUguoL3QdhNWE0',
      type: 'كرتون'
    },
    {
      name: 'كرتون جزيرة الطيور',
      description: 'كرتون جزيرة الطيور.',
      link: 'https://t.me/+n8vNiafBx9ljNzY0',
      type: 'كرتون'
    },
    {
      name: 'كرتون أصدقاء نادر',
      description: 'كرتون أصدقاء نادر.',
      link: 'https://t.me/+jcX5Lb4Wo3thNWFk',
      type: 'كرتون'
    },
    {
      name: 'كرتون مغامرات فوق العادة',
      description: 'كرتون مغامرات فوق العادة.',
      link: 'https://t.me/+c8EK46xEFNk3MjFk',
      type: 'كرتون'
    },
    {
      name: 'كرتون اكتشف مع حمد',
      description: 'كرتون اكتشف مع حمد.',
      link: 'https://t.me/+Pl-lc1VlVik0NDlk',
      type: 'كرتون'
    },
    {
      name: 'كرتون أصدقاء الحي ج٢',
      description: 'كرتون أصدقاء الحي ج٢.',
      link: 'https://youtube.com/playlist?list=PLKva_913Mz4p_kX9Ct2qr6lV3_4U15oLt&feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون جحا يتعلم النحو',
      description: 'كرتون جحا يتعلم النحو.',
      link: 'https://youtube.com/playlist?list=PLWlTzsByCq6APFf2gvLCf1OYjnI_ilOxA&feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون زيد الأمين',
      description: 'كرتون زيد الأمين.',
      link: 'https://youtu.be/vh7vcPZyuiY?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'كرتون رياح الصفصاف',
      description: 'كرتون رياح الصفصاف.',
      link: 'https://youtu.be/xGzGftSjetA?feature=shared',
      type: 'كرتون'
    },
    {
      name: 'برنامج أسماء الله الحسنى',
      description: 'سلسلة تبسط معاني أسماء الله الحسنى بأسلوب إيماني ورائع للصغار.',
      link: 'https://youtube.com/playlist?list=PLcitu3ZrbYgRXYg5_q5LTJHFeinSnXZc6&si=z3lNaBHLmRR-F1s-',
      type: 'برنامج'
    },
    // Segments, Programs, and Songs for 6+ age groups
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
        <title>الفئة العمرية 6-8 سنوات - مبادرة رياحين</title>
        <meta name="description" content="محتوى متنوع وشيق للأطفال من 6-8 سنوات - كرتون إسلامي، برامج تعليمية، أناشيد هادفة، فواصل مسلية" />
        <link rel="canonical" href="https://rayahin-kids.lovable.app/age-6-8" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "الفئة العمرية 6-8 سنوات",
            "description": "محتوى متنوع وشيق للأطفال - كرتون، برامج تعليمية، أناشيد هادفة",
            "url": "https://rayahin-kids.lovable.app/age-6-8",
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
                "name": "الفئة العمرية 6-8 سنوات"
              }]
            }
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-rayahen-light-green to-background">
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
              <h1 className="text-3xl font-bold text-rayahen-green">الفئة العمرية 6-8 سنوات</h1>
              <p className="text-muted-foreground">محتوى تعليمي وترفيهي مناسب للأطفال الصغار</p>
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
            className="w-full pr-10 py-6 text-lg rounded-2xl border-2 border-rayahen-green/20 focus:border-rayahen-green transition-colors bg-background/50 backdrop-blur-sm"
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
        <Card className="bg-gradient-to-r from-rayahen-light-green to-rayahen-light-blue">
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

export default AgeGroup6to8;