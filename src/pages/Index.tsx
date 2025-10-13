import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Target, Users, Music, Share2, ExternalLink, Youtube, Copy, Check, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

const Index = () => {
  const { toast } = useToast();

  const handleShareClick = async () => {
    const url = window.location.origin;
    
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "تم النسخ!",
        description: "تم نسخ رابط الموقع بنجاح",
      });
      
      // Check if the Web Share API is available
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'مبادرة رياحين - للمحتوى الآمن للطفل',
            text: '🍃اكتشفوا عالم رياحين،\n🚪بوابتكم لمحتوى طفولي آمن،\nمصمم بعناية ليجمع بين المتعة والفائدة،\nخالٍ من الموسيقى،\nومناسب لفلذات أكبادكم 🏡🌳\n[موقع مبادرة رياحين] 🔗\nhttps://rayahin-kids.lovable.app/',
          });
        } catch (shareError) {
          // User canceled the share, that's fine
        }
      }
    } catch (err) {
      toast({
        title: "خطأ",
        description: "لم نتمكن من نسخ الرابط",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rayahen-light-orange via-background to-rayahen-light-green">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <img 
              src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png" 
              alt="شعار مبادرة رياحين" 
              className="h-12 w-12 rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold text-rayahen-orange">مبادرة رياحين</h1>
              <p className="text-sm text-muted-foreground">للمحتوى الآمن للأطفال</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-rayahen-orange mb-6">
            أهلاً بكم في مبادرة رياحين
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            المبادرة الأولى من نوعها للمحتوى الآمن للطفل حسب شرائح عمرية. 
            معنا يحصل طفلك على محتوى متنوع وهادف ومسلي من الكرتون الإسلامي 
            والبرامج والفواصل والأناشيد التي تناسب عمره.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              <a href="https://t.me/A1OAB" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                حساب رياحين
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
              <Link to="/youtube-instructions" className="flex items-center gap-2">
                <Youtube className="h-5 w-5" />
                طريقة مشاهدة الأعمال دون إعلانات يوتيوب
              </Link>
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <Card className="bg-gradient-to-br from-rayahen-light-red to-white shadow-lg hover:shadow-lg transition-all duration-300 border border-rayahen-red/30">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-rayahen-red mb-2">185+</div>
                <div className="text-sm text-muted-foreground">عمل متنوع</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-rayahen-light-purple to-white shadow-lg hover:shadow-lg transition-all duration-300 border border-rayahen-purple/30">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-rayahen-purple mb-2">400+</div>
                <div className="text-sm text-muted-foreground">أناشيد متنوعة</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-rayahen-light-green to-white shadow-lg hover:shadow-lg transition-all duration-300 border border-rayahen-green/30">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-rayahen-green mb-2">3</div>
                <div className="text-sm text-muted-foreground">فئات عمرية</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-rayahen-light-blue to-white shadow-lg hover:shadow-lg transition-all duration-300 border border-rayahen-blue/30">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-rayahen-blue mb-2">100%</div>
                <div className="text-sm text-muted-foreground">محتوى آمن</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Current State of Children's Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-rayahen-orange">
            واقع محتوى الطفل حالياً
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-rayahen-orange">
              <CardHeader>
                <CardTitle className="text-xl text-rayahen-orange">القنوات الفضائية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rayahen-orange rounded-full mt-2"></div>
                  <p className="text-muted-foreground">كلفة عالية لإنتاج المحتوى النظيف</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rayahen-orange rounded-full mt-2"></div>
                  <p className="text-muted-foreground">هيمنة المحتوى غير المناسب</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rayahen-orange rounded-full mt-2"></div>
                  <p className="text-muted-foreground">قلة البدائل الآمنة</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-rayahen-blue">
              <CardHeader>
                <CardTitle className="text-xl text-rayahen-blue">وسائل التواصل</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rayahen-blue rounded-full mt-2"></div>
                  <p className="text-muted-foreground">
                    قلة الأعمال الهادفة النظيفة ويصعب عليها الوصول للناس 
                    بسبب خوارزميات وسائل التواصل
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gradient-to-r from-rayahen-light-green to-rayahen-light-blue">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-rayahen-orange flex items-center justify-center gap-3 flex-row-reverse">
            <div className="relative">
              <Lightbulb className="h-10 w-10 text-yellow-500 drop-shadow-[0_0_12px_rgba(234,179,8,0.6)] animate-pulse" fill="currentColor" />
              <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full"></div>
            </div>
            الحل: مبادرة رياحين
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            نقدم محتوى مختار بعناية من أعمال هادفة نسعى فيها إلى غرس القيم الإسلامية والتربوية، 
            ونجمع فيها بين التسلية والفائدة في موقع آمن للأطفال.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                  <Shield className="h-16 w-16 text-blue-700 absolute" 
                    style={{
                      transform: 'translateZ(0px)',
                      strokeWidth: 2.5,
                      filter: 'drop-shadow(4px 4px 8px rgba(29, 78, 216, 0.6))'
                    }} 
                  />
                  <Shield className="h-16 w-16 text-blue-500 absolute" 
                    style={{
                      transform: 'translate(2px, 2px)',
                      strokeWidth: 2.3,
                      opacity: 0.8
                    }} 
                  />
                  <Shield className="h-16 w-16 text-blue-300 absolute" 
                    style={{
                      transform: 'translate(4px, 4px)',
                      strokeWidth: 2,
                      opacity: 0.5
                    }} 
                  />
                  <Shield className="h-16 w-16 text-rayahen-blue relative z-10" 
                    style={{
                      strokeWidth: 2.5
                    }} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-rayahen-blue">محتوى آمن</h3>
                <p className="text-muted-foreground">
                  خالٍ من الموسيقى والمحتوى غير المناسب، مراجع من جهات موثوقة
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                  <Target className="h-16 w-16 text-green-700 absolute" 
                    style={{
                      transform: 'translateZ(0px)',
                      strokeWidth: 2.5,
                      filter: 'drop-shadow(4px 4px 8px rgba(21, 128, 61, 0.6))'
                    }} 
                  />
                  <Target className="h-16 w-16 text-green-500 absolute" 
                    style={{
                      transform: 'translate(2px, 2px)',
                      strokeWidth: 2.3,
                      opacity: 0.8
                    }} 
                  />
                  <Target className="h-16 w-16 text-green-300 absolute" 
                    style={{
                      transform: 'translate(4px, 4px)',
                      strokeWidth: 2,
                      opacity: 0.5
                    }} 
                  />
                  <Target className="h-16 w-16 text-rayahen-green relative z-10" 
                    style={{
                      strokeWidth: 2.5
                    }} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-rayahen-green">هادف ومفيد</h3>
                <p className="text-muted-foreground">
                  يجمع بين التسلية والفائدة التعليمية والتربوية
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                  <Users className="h-16 w-16 text-blue-700 absolute" 
                    style={{
                      transform: 'translateZ(0px)',
                      strokeWidth: 2.5,
                      filter: 'drop-shadow(4px 4px 8px rgba(29, 78, 216, 0.6))'
                    }} 
                  />
                  <Users className="h-16 w-16 text-blue-500 absolute" 
                    style={{
                      transform: 'translate(2px, 2px)',
                      strokeWidth: 2.3,
                      opacity: 0.8
                    }} 
                  />
                  <Users className="h-16 w-16 text-blue-300 absolute" 
                    style={{
                      transform: 'translate(4px, 4px)',
                      strokeWidth: 2,
                      opacity: 0.5
                    }} 
                  />
                  <Users className="h-16 w-16 text-rayahen-blue relative z-10" 
                    style={{
                      strokeWidth: 2.5
                    }} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-rayahen-blue">مقسم بالعمر</h3>
                <p className="text-muted-foreground">
                  محتوى مناسب لكل فئة عمرية
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                  <Music className="h-16 w-16 text-green-700 absolute" 
                    style={{
                      transform: 'translateZ(0px)',
                      strokeWidth: 2.5,
                      filter: 'drop-shadow(4px 4px 8px rgba(21, 128, 61, 0.6))'
                    }} 
                  />
                  <Music className="h-16 w-16 text-green-500 absolute" 
                    style={{
                      transform: 'translate(2px, 2px)',
                      strokeWidth: 2.3,
                      opacity: 0.8
                    }} 
                  />
                  <Music className="h-16 w-16 text-green-300 absolute" 
                    style={{
                      transform: 'translate(4px, 4px)',
                      strokeWidth: 2,
                      opacity: 0.5
                    }} 
                  />
                  <Music className="h-16 w-16 text-rayahen-green relative z-10" 
                    style={{
                      strokeWidth: 2.5
                    }} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-rayahen-green">متنوع</h3>
                <p className="text-muted-foreground">
                  كرتون، أناشيد، فواصل، برامج تعليمية متنوعة، إضافة إلى تطبيقات مفيدة
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="py-16 bg-gradient-to-b from-rayahen-light-orange to-rayahen-light-green">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-6 text-rayahen-orange">
            الفئات العمرية
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            اختر الفئة العمرية المناسبة لطفلك للحصول على محتوى مخصص وآمن
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1: 3-5 Years */}
            <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Card className="relative text-center overflow-hidden border-2 border-rayahen-orange/20 hover:border-rayahen-orange/40 transition-all duration-300" 
                    style={{ 
                      borderRadius: '24px 8px 24px 8px',
                      boxShadow: '0 8px 24px rgba(253, 115, 87, 0.15), 0 4px 12px rgba(253, 115, 87, 0.1)'
                    }}>
                {/* Soft Gradient Background with Subtle Pattern */}
                <div className="absolute inset-0 gradient-overlay-orange pattern-dots-orange pointer-events-none"></div>
                
                {/* Decorative Gradient Blobs */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-rayahen-orange/10 to-transparent rounded-full blur-2xl pointer-events-none z-0"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-rayahen-pink/10 to-transparent rounded-full blur-xl pointer-events-none z-0"></div>
                
                <CardHeader className="pb-4 relative z-10 pt-8">
                  {/* Enhanced 3D Circle Badge */}
                  <div className="mx-auto mb-6 w-24 h-24 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-rayahen-orange to-rayahen-red rounded-full" 
                         style={{ 
                           boxShadow: '0 10px 25px rgba(253, 115, 87, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                         }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl font-bold text-white drop-shadow-lg">3-5</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-rayahen-orange">3-5 سنوات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pb-6 relative z-10">
                  <p className="text-muted-foreground leading-relaxed">
                    محتوى تعليمي وترفيهي مناسب للأطفال الصغار
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-rayahen-orange to-rayahen-red hover:shadow-lg hover:scale-105 transition-all duration-300 group">
                    <Link to="/age-3-5" className="flex items-center justify-center gap-2">
                      استكشف المحتوى
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform pointer-events-none" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 2: 6-8 Years */}
            <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Card className="relative text-center overflow-hidden border-2 border-rayahen-green/20 hover:border-rayahen-green/40 transition-all duration-300" 
                    style={{ 
                      borderRadius: '8px 24px 8px 24px',
                      boxShadow: '0 8px 24px rgba(52, 168, 83, 0.15), 0 4px 12px rgba(52, 168, 83, 0.1)'
                    }}>
                {/* Soft Gradient Background with Subtle Pattern */}
                <div className="absolute inset-0 gradient-overlay-green pattern-dots-green pointer-events-none"></div>
                
                {/* Decorative Gradient Blobs */}
                <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-bl from-rayahen-green/10 to-transparent rounded-full blur-2xl pointer-events-none z-0"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-emerald-300/10 to-transparent rounded-full blur-xl pointer-events-none z-0"></div>
                
                <CardHeader className="pb-4 relative z-10 pt-8">
                  {/* Enhanced 3D Circle Badge */}
                  <div className="mx-auto mb-6 w-24 h-24 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-rayahen-green to-emerald-600 rounded-full" 
                         style={{ 
                           boxShadow: '0 10px 25px rgba(52, 168, 83, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                         }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl font-bold text-white drop-shadow-lg">6-8</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-rayahen-green">6-8 سنوات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pb-6 relative z-10">
                  <p className="text-muted-foreground leading-relaxed">
                    محتوى تعليمي وترفيهي مناسب للأطفال الصغار
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-rayahen-green to-emerald-600 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
                    <Link to="/age-6-8" className="flex items-center justify-center gap-2">
                      استكشف المحتوى
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform pointer-events-none" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 3: 9+ Years */}
            <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Card className="relative text-center overflow-hidden border-2 border-rayahen-blue/20 hover:border-rayahen-blue/40 transition-all duration-300" 
                    style={{ 
                      borderRadius: '24px 8px 24px 8px',
                      boxShadow: '0 8px 24px rgba(66, 153, 225, 0.15), 0 4px 12px rgba(66, 153, 225, 0.1)'
                    }}>
                {/* Soft Gradient Background with Subtle Pattern */}
                <div className="absolute inset-0 gradient-overlay-blue pattern-dots-blue pointer-events-none"></div>
                
                {/* Decorative Gradient Blobs */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-rayahen-blue/10 to-transparent rounded-full blur-2xl pointer-events-none z-0"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-300/10 to-transparent rounded-full blur-xl pointer-events-none z-0"></div>
                
                <CardHeader className="pb-4 relative pt-8">
                  {/* Enhanced 3D Circle Badge */}
                  <div className="mx-auto mb-6 w-24 h-24 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-rayahen-blue to-blue-700 rounded-full" 
                         style={{ 
                           boxShadow: '0 10px 25px rgba(66, 153, 225, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                         }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl font-bold text-white drop-shadow-lg">9+</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-rayahen-blue">9+ سنوات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    محتوى مخصص للأطفال الأكبر سناً
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-rayahen-blue to-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
                    <Link to="/age-9-plus" className="flex items-center justify-center gap-2">
                      استكشف المحتوى
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform pointer-events-none" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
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
                className="h-12 w-12 rounded-lg"
              />
              <div>
                <h3 className="text-xl font-bold">مبادرة رياحين</h3>
                <p className="text-sm opacity-90">للمحتوى الآمن للطفل</p>
              </div>
            </div>
            
            <p className="text-lg mb-8 opacity-90">
              لأن أنوار البيوت يستحقون محتوى يليق بنقائهم
            </p>

            <Card className="bg-white/10 border-white/20 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">🌴🌴</span>
                  <h4 className="text-lg font-semibold text-white">شارك الخير</h4>
                </div>
                <p className="text-sm text-white/90 mb-4">
                  الدال على الخير كفاعله - إذا وجدت في هذه المبادرة نفعاً، فكن مبادراً وانشرها لغيرك
                </p>
                <button 
                  onClick={handleShareClick}
                  className="flex items-center justify-center gap-2 text-sm text-white/90 hover:text-white transition-colors cursor-pointer border border-white/20 rounded-lg px-4 py-2 hover:bg-white/10"
                >
                  <Share2 className="h-4 w-4" />
                  <span>شارك المبادرة مع من حولك</span>
                </button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center pt-8 border-t border-white/20">
            <p className="text-sm opacity-90">
              صُنع بـ 🧡 لأطفالنا الأعزاء
            </p>
            <p className="text-xs opacity-75 mt-2">
              مبادرة رياحين - تم بحمد الله وتوفيقه
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;