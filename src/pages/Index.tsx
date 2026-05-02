import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Target, Users, ExternalLink, Youtube, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import clapperboard3D from '@/assets/clapperboard-3d.png';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { FadeInOnScroll } from '@/components/FadeInOnScroll';
import { ShareButtons } from '@/components/ShareButtons';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rayahen-light-blue via-background to-rayahen-light-green relative overflow-hidden">
      {/* Subtle decorative background shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 -start-20 w-72 h-72 bg-rayahen-orange/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -end-32 w-96 h-96 bg-rayahen-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 start-1/4 w-64 h-64 bg-rayahen-green/5 rounded-full blur-3xl" />
        {/* Islamic geometric pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.015]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M30 0L60 30L30 60L0 30Z" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              <circle cx="30" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
        </svg>
      </div>

      <div className="relative z-10">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <img 
              src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png" 
              alt="شعار مبادرة رياحين" 
              className="h-14 w-14 rounded-xl shadow-sm"
            />
            <div>
              <h1 className="text-xl font-bold text-rayahen-orange">مبادرة رياحين</h1>
              <p className="text-xs text-muted-foreground">عالمٌ آمنٌ لطفلك</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <FadeInOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold text-rayahen-orange mb-6 leading-tight">
              أهلاً بكَ في رياحين — عالمٌ آمنٌ لطفلك
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll delay={150}>
            <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
              أول منصة عربية تجمع المحتوى الهادف للأطفال — مرتبٌ بعناية حسب العمر
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={300}>
            <p className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              من الكرتون الإسلامي إلى الأناشيد والبرامج التعليمية — كلٌّ مصنّف حسب عمر طفلك
            </p>
          </FadeInOnScroll>

          {/* Action Buttons */}
          <FadeInOnScroll delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <a href="https://lnk.bio/Rayaahin" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink className="h-5 w-5" />
                  حسابات رياحين
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                <a href="https://drive.google.com/uc?export=download&id=1u7wR7FF_ySPEJztqBX_bdNfLz011Nmiq" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Youtube className="h-5 w-5" />
                  مشاهدة دون إعلانات يوتيوب
                </a>
              </Button>
            </div>
          </FadeInOnScroll>

          {/* Statistics with Animated Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12">
            {[
              { end: 185, suffix: '+', label: 'عمل متنوع', color: 'text-rayahen-red', bg: 'from-rayahen-light-red to-white', border: 'border-rayahen-red/30' },
              { end: 400, suffix: '+', label: 'أناشيد متنوعة', color: 'text-rayahen-purple', bg: 'from-rayahen-light-purple to-white', border: 'border-rayahen-purple/30' },
              { end: 3, suffix: '', label: 'فئات عمرية', color: 'text-rayahen-green', bg: 'from-rayahen-light-green to-white', border: 'border-rayahen-green/30' },
              { end: 100, suffix: '%', label: 'محتوى آمن', color: 'text-rayahen-blue', bg: 'from-rayahen-light-blue to-white', border: 'border-rayahen-blue/30' },
            ].map((stat, i) => (
              <FadeInOnScroll key={stat.label} delay={i * 100}>
                <Card className={`bg-gradient-to-br ${stat.bg} shadow-lg hover:shadow-xl transition-all duration-300 border ${stat.border} hover:-translate-y-1`}>
                  <CardContent className="p-6 text-center">
                    <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                      <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Current State — "لماذا رياحين؟" */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <FadeInOnScroll>
            <h2 className="text-3xl font-bold text-center mb-12 text-rayahen-orange">
              لماذا رياحين؟
            </h2>
          </FadeInOnScroll>
          
          <div className="grid md:grid-cols-2 gap-8">
            <FadeInOnScroll delay={100}>
              <Card className="border-l-4 border-l-rayahen-orange hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-rayahen-orange">القنوات التقليدية</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['إنتاجٌ مكلف للمحتوى النظيف', 'محتوىً غير مناسب يسيطر على الشاشة', 'بدائل آمنة شحيحة'].map((t) => (
                    <div key={t} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-rayahen-orange rounded-full mt-2 shrink-0" />
                      <p className="text-muted-foreground">{t}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </FadeInOnScroll>

            <FadeInOnScroll delay={200}>
              <Card className="border-l-4 border-l-rayahen-blue hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-rayahen-blue">منصات التواصل</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-rayahen-blue rounded-full mt-2 shrink-0" />
                    <p className="text-muted-foreground">
                      المحتوى الهادف يُغيَّب... والخوارزميات تحجبه عن أطفالنا
                    </p>
                  </div>
                </CardContent>
              </Card>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gradient-to-r from-rayahen-light-green to-rayahen-light-blue">
        <div className="container mx-auto px-4 text-center">
          <FadeInOnScroll>
            <h2 className="text-3xl font-bold mb-6 text-rayahen-orange flex items-center justify-center gap-3 flex-row-reverse">
              <div className="relative">
                <Lightbulb className="h-10 w-10 text-yellow-500 drop-shadow-[0_0_12px_rgba(234,179,8,0.6)] animate-pulse" fill="currentColor" />
                <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
              </div>
              الحل: مبادرة رياحين
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll delay={150}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-4">
              نختار بعناية — ونرتب بذكاء — ليستمتع طفلك بمحتوى ينمّي إيمانه وعلمه وخلقه
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={250}>
            <p className="text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed opacity-80">
              رياحين مبادرة تطوعية تسعى لجمع المحتوى الآمن والهادف للأطفال في مكان واحد، 
              نسعى من خلالها إلى غرس القيم الإسلامية والتربوية مع المتعة والفائدة
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                color: 'text-rayahen-blue',
                shadowColor: 'rgba(29, 78, 216, 0.6)',
                title: 'محتوى آمن 100%',
                desc: 'خالٍ من الموسيقى والمشاهد غير المناسبة، مراجعٌ من جهات موثوقة',
              },
              {
                icon: Target,
                color: 'text-rayahen-green',
                shadowColor: 'rgba(21, 128, 61, 0.6)',
                title: 'متعةٌ بفائدة',
                desc: 'يجمع بين التسلية والفائدة التعليمية والتربوية',
              },
              {
                icon: Users,
                color: 'text-rayahen-blue',
                shadowColor: 'rgba(29, 78, 216, 0.6)',
                title: 'لِكلّ عمرٍ ما يناسبه',
                desc: 'محتوى مناسب لكل فئة عمرية بعناية',
              },
            ].map((feat, i) => (
              <FadeInOnScroll key={feat.title} delay={i * 120}>
                <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                      <feat.icon className={`h-16 w-16 ${feat.color} absolute`} style={{ transform: 'translateZ(0px)', strokeWidth: 2.5, filter: `drop-shadow(4px 4px 8px ${feat.shadowColor})` }} />
                      <feat.icon className={`h-16 w-16 ${feat.color} absolute opacity-80`} style={{ transform: 'translate(2px, 2px)', strokeWidth: 2.3 }} />
                      <feat.icon className={`h-16 w-16 ${feat.color} absolute opacity-50`} style={{ transform: 'translate(4px, 4px)', strokeWidth: 2 }} />
                      <feat.icon className={`h-16 w-16 ${feat.color} relative z-10`} style={{ strokeWidth: 2.5 }} />
                    </div>
                    <h3 className={`text-xl font-bold mb-3 ${feat.color}`}>{feat.title}</h3>
                    <p className="text-muted-foreground">{feat.desc}</p>
                  </CardContent>
                </Card>
              </FadeInOnScroll>
            ))}

            <FadeInOnScroll delay={360}>
              <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                    <img src={clapperboard3D} alt="عالم متكامل" className="h-32 w-32 object-contain" style={{ mixBlendMode: 'multiply' }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-rayahen-green">عالمٌ متكامل</h3>
                  <p className="text-muted-foreground">كرتون، أناشيد، فواصل، برامج تعليمية، إضافة إلى تطبيقات مفيدة</p>
                </CardContent>
              </Card>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="py-16 bg-gradient-to-b from-rayahen-light-blue to-rayahen-light-green">
        <div className="container mx-auto px-4">
          <FadeInOnScroll>
            <h2 className="text-3xl font-bold text-center mb-3 text-rayahen-orange">الفئات العمرية</h2>
            <p className="text-lg text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              اختر الفئة العمرية المناسبة لطفلك للحصول على محتوى مخصص وآمن
            </p>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                range: '3-5',
                path: '/age-3-5',
                color: 'rayahen-orange',
                gradientTo: 'rayahen-red',
                title: 'عالم الأطفال الصغار',
                subtitle: '3-5 سنوات',
                desc: 'أولى خطوات طفلك في عالمٍ مليءٍ بالفائدة والمرح',
                borderRadius: '24px 8px 24px 8px',
                shadowColor: 'rgba(253, 115, 87, 0.15)',
              },
              {
                range: '6-8',
                path: '/age-6-8',
                color: 'rayahen-green',
                gradientTo: 'emerald-600',
                title: 'عالم المستكشفين',
                subtitle: '6-8 سنوات',
                desc: 'مغامرات تعليمية شيقة تنمّي الفضول والمعرفة',
                borderRadius: '8px 24px 8px 24px',
                shadowColor: 'rgba(52, 168, 83, 0.15)',
              },
              {
                range: '9+',
                path: '/age-9-plus',
                color: 'rayahen-blue',
                gradientTo: 'blue-700',
                title: 'عالم الناشئة',
                subtitle: '9+ سنوات',
                desc: 'محتوى يُلهم ويبني شخصية الطفل الكبير',
                borderRadius: '24px 8px 24px 8px',
                shadowColor: 'rgba(66, 153, 225, 0.15)',
              },
            ].map((ag, i) => (
              <FadeInOnScroll key={ag.range} delay={i * 150}>
                <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                  <Card
                    className={`relative text-center overflow-hidden border-2 border-${ag.color}/20 hover:border-${ag.color}/40 transition-all duration-300`}
                    style={{ borderRadius: ag.borderRadius, boxShadow: `0 8px 24px ${ag.shadowColor}, 0 4px 12px ${ag.shadowColor}` }}
                  >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-current/10 to-transparent rounded-full blur-2xl pointer-events-none" />
                    <CardHeader className="pb-4 relative pt-8">
                      <div className="mx-auto mb-6 w-24 h-24 relative">
                        <div
                          className={`absolute inset-0 bg-gradient-to-br from-${ag.color} to-${ag.gradientTo} rounded-full`}
                          style={{ boxShadow: `0 10px 25px ${ag.shadowColor.replace('0.15', '0.35')}, inset 0 -5px 10px rgba(0,0,0,0.2), inset 0 3px 6px rgba(255,255,255,0.4)` }}
                        >
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-3xl font-bold text-white drop-shadow-lg">{ag.range}</span>
                          </div>
                        </div>
                      </div>
                      <CardTitle className={`text-lg font-bold text-${ag.color}`}>{ag.title}</CardTitle>
                      <p className={`text-sm text-${ag.color}/70 font-medium`}>{ag.subtitle}</p>
                    </CardHeader>
                    <CardContent className="space-y-4 pb-6">
                      <p className="text-muted-foreground leading-relaxed text-sm">{ag.desc}</p>
                      <Button asChild className={`w-full bg-gradient-to-r from-${ag.color} to-${ag.gradientTo} hover:shadow-lg hover:scale-105 transition-all duration-300 group`}>
                        <Link to={ag.path} className="flex items-center justify-center gap-2">
                          استكشف المحتوى
                          <ExternalLink className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform pointer-events-none" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png" 
                alt="شعار مبادرة رياحين" 
                className="h-14 w-14 rounded-xl shadow-md"
              />
              <div>
                <h3 className="text-xl font-bold">مبادرة رياحين</h3>
                <p className="text-sm opacity-90">عالمٌ آمنٌ لطفلك</p>
              </div>
            </div>
            
            <p className="text-lg mb-8 opacity-90">
              لأن أطفالنا — أرواحنا — يستحقون محتوىً يليق بنقائهم
            </p>

            <Card className="bg-white/10 border-white/20 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4 justify-center">
                  <h4 className="text-lg font-semibold text-white">🔗 شارك الخير</h4>
                </div>
                <p className="text-sm text-white/90 mb-5">
                  الدال على الخير كفاعله — إذا وجدت في هذه المبادرة نفعاً، فكن مبادراً وانشرها لغيرك
                </p>
                <ShareButtons />
              </CardContent>
            </Card>
          </div>

          <div className="text-center pt-8 border-t border-white/20">
            <p className="text-sm opacity-90">صُنع بـ 🧡 لأطفالنا الأعزاء</p>
            <p className="text-xs opacity-75 mt-2">مبادرة رياحين — تم بحمد الله وتوفيقه</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Index;
