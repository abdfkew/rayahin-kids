import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Target, Users, Share2, ExternalLink, Youtube, Copy, Check, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import clapperboard3D from '@/assets/clapperboard-3d.png';
import FabricBackground from '@/components/FabricBackground';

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
    <div className="min-h-screen fabric-bg fabric-wave bg-gradient-to-b from-rayahen-light-blue via-background to-rayahen-light-green">
      {/* Fabric Background Effects - Static */}
      <FabricBackground />
      
      {/* Header */}
      <header className="fabric-header border-b relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <img 
              src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png" 
              alt="شعار مبادرة رياحين" 
              className="h-12 w-12 rounded-lg shadow-md"
            />
            <div>
              <h1 className="text-xl font-bold text-rayahen-orange">مبادرة رياحين</h1>
              <p className="text-sm text-muted-foreground">للمحتوى الآمن للأطفال</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4 text-center fabric-content">
          <h2 className="text-4xl font-bold text-rayahen-orange mb-6">
            أهلاً بكم في مبادرة رياحين
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            المبادرة الأولى من نوعها للمحتوى الآمن للطفل حسب شرائح عمرية. 
            معنا يحصل طفلك على محتوى متنوع وهادف ومسلي من الكرتون الإسلامي 
            والبرامج والفواصل والأناشيد التي تناسب عمره.
          </p>

          {/* Action Buttons - Enhanced 3D Fabric Style */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {/* زر حسابات رياحين - تصميم قماشي ثلاثي الأبعاد */}
            <a 
              href="https://lnk.bio/Rayaahin" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)',
                boxShadow: `
                  0 8px 32px rgba(59, 130, 246, 0.4),
                  0 4px 16px rgba(59, 130, 246, 0.3),
                  inset 0 2px 4px rgba(255, 255, 255, 0.3),
                  inset 0 -3px 6px rgba(0, 0, 0, 0.2)
                `,
                border: '2px solid rgba(255, 255, 255, 0.2)',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Fabric Texture Overlay */}
              <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: `
                    repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px),
                    repeating-linear-gradient(-45deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)
                  `
                }}
              />
              {/* Shine Effect */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none rounded-t-2xl" />
              <ExternalLink className="h-6 w-6 relative z-10" />
              <span className="relative z-10">حسابات رياحين</span>
            </a>

            {/* زر طريقة منع الإعلانات - تصميم قماشي ثلاثي الأبعاد */}
            <a 
              href="https://drive.google.com/uc?export=download&id=1u7wR7FF_ySPEJztqBX_bdNfLz011Nmiq" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ef4444 0%, #dc2626 50%, #b91c1c 100%)',
                boxShadow: `
                  0 8px 32px rgba(239, 68, 68, 0.4),
                  0 4px 16px rgba(239, 68, 68, 0.3),
                  inset 0 2px 4px rgba(255, 255, 255, 0.3),
                  inset 0 -3px 6px rgba(0, 0, 0, 0.2)
                `,
                border: '2px solid rgba(255, 255, 255, 0.2)',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Fabric Texture Overlay */}
              <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: `
                    repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px),
                    repeating-linear-gradient(-45deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)
                  `
                }}
              />
              {/* Shine Effect */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none rounded-t-2xl" />
              <Youtube className="h-6 w-6 relative z-10" />
              <span className="relative z-10">طريقة مشاهدة بدون إعلانات</span>
            </a>
          </div>

          {/* Statistics - 3D Fabric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div className="relative p-6 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, hsl(0 100% 97%) 0%, hsl(0 100% 93%) 100%)',
                boxShadow: `
                  0 8px 32px rgba(239, 68, 68, 0.15),
                  0 4px 16px rgba(239, 68, 68, 0.1),
                  inset 0 2px 4px rgba(255, 255, 255, 0.8),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.05)
                `,
                border: '1px solid rgba(239, 68, 68, 0.2)'
              }}
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(239,68,68,0.1) 3px, rgba(239,68,68,0.1) 6px)'
                }}
              />
              <div className="text-3xl font-bold text-rayahen-red mb-2 relative z-10" style={{ textShadow: '0 2px 4px rgba(239, 68, 68, 0.2)' }}>185+</div>
              <div className="text-sm text-muted-foreground font-medium relative z-10">عمل متنوع</div>
            </div>
            
            <div className="relative p-6 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, hsl(267 65% 97%) 0%, hsl(267 65% 93%) 100%)',
                boxShadow: `
                  0 8px 32px rgba(147, 51, 234, 0.15),
                  0 4px 16px rgba(147, 51, 234, 0.1),
                  inset 0 2px 4px rgba(255, 255, 255, 0.8),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.05)
                `,
                border: '1px solid rgba(147, 51, 234, 0.2)'
              }}
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(147,51,234,0.1) 3px, rgba(147,51,234,0.1) 6px)'
                }}
              />
              <div className="text-3xl font-bold text-rayahen-purple mb-2 relative z-10" style={{ textShadow: '0 2px 4px rgba(147, 51, 234, 0.2)' }}>400+</div>
              <div className="text-sm text-muted-foreground font-medium relative z-10">أناشيد متنوعة</div>
            </div>
            
            <div className="relative p-6 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, hsl(142 55% 97%) 0%, hsl(142 55% 92%) 100%)',
                boxShadow: `
                  0 8px 32px rgba(34, 197, 94, 0.15),
                  0 4px 16px rgba(34, 197, 94, 0.1),
                  inset 0 2px 4px rgba(255, 255, 255, 0.8),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.05)
                `,
                border: '1px solid rgba(34, 197, 94, 0.2)'
              }}
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(34,197,94,0.1) 3px, rgba(34,197,94,0.1) 6px)'
                }}
              />
              <div className="text-3xl font-bold text-rayahen-green mb-2 relative z-10" style={{ textShadow: '0 2px 4px rgba(34, 197, 94, 0.2)' }}>3</div>
              <div className="text-sm text-muted-foreground font-medium relative z-10">فئات عمرية</div>
            </div>
            
            <div className="relative p-6 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, hsl(204 75% 97%) 0%, hsl(204 75% 92%) 100%)',
                boxShadow: `
                  0 8px 32px rgba(59, 130, 246, 0.15),
                  0 4px 16px rgba(59, 130, 246, 0.1),
                  inset 0 2px 4px rgba(255, 255, 255, 0.8),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.05)
                `,
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(59,130,246,0.1) 3px, rgba(59,130,246,0.1) 6px)'
                }}
              />
              <div className="text-3xl font-bold text-rayahen-blue mb-2 relative z-10" style={{ textShadow: '0 2px 4px rgba(59, 130, 246, 0.2)' }}>100%</div>
              <div className="text-sm text-muted-foreground font-medium relative z-10">محتوى آمن</div>
            </div>
          </div>
        </div>
      </section>

      {/* Current State of Children's Content */}
      <section className="py-16 relative z-10"
        style={{
          background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
          boxShadow: 'inset 0 2px 20px rgba(0,0,0,0.03)'
        }}
      >
        <div className="container mx-auto px-4 fabric-content">
          <h2 className="text-3xl font-bold text-center mb-12 text-rayahen-orange">
            واقع محتوى الطفل حالياً
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="relative p-6 rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #fef3f2 100%)',
                boxShadow: `
                  0 8px 32px rgba(253, 115, 87, 0.12),
                  0 4px 16px rgba(253, 115, 87, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                borderLeft: '4px solid hsl(var(--rayahen-orange))',
                border: '1px solid rgba(253, 115, 87, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(253,115,87,0.1) 4px, rgba(253,115,87,0.1) 8px)'
                }}
              />
              <h3 className="text-xl font-bold text-rayahen-orange mb-4 relative z-10">القنوات الفضائية</h3>
              <div className="space-y-3 relative z-10">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-rayahen-orange rounded-full mt-1.5 flex-shrink-0" style={{ boxShadow: '0 2px 4px rgba(253, 115, 87, 0.4)' }}></div>
                  <p className="text-muted-foreground">كلفة عالية لإنتاج المحتوى النظيف</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-rayahen-orange rounded-full mt-1.5 flex-shrink-0" style={{ boxShadow: '0 2px 4px rgba(253, 115, 87, 0.4)' }}></div>
                  <p className="text-muted-foreground">هيمنة المحتوى غير المناسب</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-rayahen-orange rounded-full mt-1.5 flex-shrink-0" style={{ boxShadow: '0 2px 4px rgba(253, 115, 87, 0.4)' }}></div>
                  <p className="text-muted-foreground">قلة البدائل الآمنة</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative p-6 rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #eff6ff 100%)',
                boxShadow: `
                  0 8px 32px rgba(59, 130, 246, 0.12),
                  0 4px 16px rgba(59, 130, 246, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                borderLeft: '4px solid hsl(var(--rayahen-blue))',
                border: '1px solid rgba(59, 130, 246, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(59,130,246,0.1) 4px, rgba(59,130,246,0.1) 8px)'
                }}
              />
              <h3 className="text-xl font-bold text-rayahen-blue mb-4 relative z-10">وسائل التواصل</h3>
              <div className="flex items-start gap-3 relative z-10">
                <div className="w-3 h-3 bg-rayahen-blue rounded-full mt-1.5 flex-shrink-0" style={{ boxShadow: '0 2px 4px rgba(59, 130, 246, 0.4)' }}></div>
                <p className="text-muted-foreground">
                  قلة الأعمال الهادفة النظيفة ويصعب عليها الوصول للناس 
                  بسبب خوارزميات وسائل التواصل
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 relative z-10"
        style={{
          background: 'linear-gradient(135deg, hsl(142 55% 94%) 0%, hsl(204 75% 94%) 100%)',
          boxShadow: 'inset 0 2px 20px rgba(0,0,0,0.02)'
        }}
      >
        <div className="container mx-auto px-4 text-center fabric-content">
          <h2 className="text-3xl font-bold mb-6 text-rayahen-orange flex items-center justify-center gap-3 flex-row-reverse">
            <div className="relative">
              <Lightbulb className="h-10 w-10 text-yellow-500" fill="currentColor" 
                style={{ 
                  filter: 'drop-shadow(0 4px 8px rgba(234,179,8,0.4))'
                }} 
              />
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
      <section className="py-16 relative z-10"
        style={{
          background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)'
        }}
      >
        <div className="container mx-auto px-4 fabric-content">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="relative p-8 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f0f9ff 100%)',
                boxShadow: `
                  0 12px 40px rgba(59, 130, 246, 0.12),
                  0 6px 20px rgba(59, 130, 246, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '1px solid rgba(59, 130, 246, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(59,130,246,0.1) 4px, rgba(59,130,246,0.1) 8px)'
                }}
              />
              <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                <Shield className="h-16 w-16 text-rayahen-blue relative z-10" 
                  style={{
                    strokeWidth: 2.5,
                    filter: 'drop-shadow(4px 4px 8px rgba(29, 78, 216, 0.4))'
                  }} 
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-rayahen-blue relative z-10">محتوى آمن</h3>
              <p className="text-muted-foreground relative z-10">
                خالٍ من الموسيقى والمحتوى غير المناسب، مراجع من جهات موثوقة
              </p>
            </div>

            {/* Feature 2 */}
            <div className="relative p-8 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
                boxShadow: `
                  0 12px 40px rgba(34, 197, 94, 0.12),
                  0 6px 20px rgba(34, 197, 94, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '1px solid rgba(34, 197, 94, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(34,197,94,0.1) 4px, rgba(34,197,94,0.1) 8px)'
                }}
              />
              <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                <Target className="h-16 w-16 text-rayahen-green relative z-10" 
                  style={{
                    strokeWidth: 2.5,
                    filter: 'drop-shadow(4px 4px 8px rgba(21, 128, 61, 0.4))'
                  }} 
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-rayahen-green relative z-10">هادف ومفيد</h3>
              <p className="text-muted-foreground relative z-10">
                يجمع بين التسلية والفائدة التعليمية والتربوية
              </p>
            </div>

            {/* Feature 3 */}
            <div className="relative p-8 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f0f9ff 100%)',
                boxShadow: `
                  0 12px 40px rgba(59, 130, 246, 0.12),
                  0 6px 20px rgba(59, 130, 246, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '1px solid rgba(59, 130, 246, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(59,130,246,0.1) 4px, rgba(59,130,246,0.1) 8px)'
                }}
              />
              <div className="relative mb-4 mx-auto w-fit h-20 flex items-center justify-center">
                <Users className="h-16 w-16 text-rayahen-blue relative z-10" 
                  style={{
                    strokeWidth: 2.5,
                    filter: 'drop-shadow(4px 4px 8px rgba(29, 78, 216, 0.4))'
                  }} 
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-rayahen-blue relative z-10">مقسم بالعمر</h3>
              <p className="text-muted-foreground relative z-10">
                محتوى مناسب لكل فئة عمرية
              </p>
            </div>

            {/* Feature 4 */}
            <div className="relative p-8 rounded-2xl text-center overflow-hidden md:col-span-2 lg:col-span-1"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
                boxShadow: `
                  0 12px 40px rgba(34, 197, 94, 0.12),
                  0 6px 20px rgba(34, 197, 94, 0.08),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '1px solid rgba(34, 197, 94, 0.15)'
              }}
            >
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(34,197,94,0.1) 4px, rgba(34,197,94,0.1) 8px)'
                }}
              />
              <div className="mb-4 mx-auto w-fit h-20 flex items-center justify-center relative z-10">
                <img 
                  src={clapperboard3D} 
                  alt="متنوع" 
                  className="h-32 w-32 object-contain"
                  style={{ 
                    mixBlendMode: 'multiply',
                    filter: 'drop-shadow(4px 4px 8px rgba(0, 0, 0, 0.2))'
                  }}
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-rayahen-green relative z-10">متنوع</h3>
              <p className="text-muted-foreground relative z-10">
                كرتون، أناشيد، فواصل، برامج تعليمية متنوعة، إضافة إلى تطبيقات مفيدة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="py-16 relative z-10"
        style={{
          background: 'linear-gradient(135deg, hsl(204 75% 94%) 0%, hsl(142 55% 94%) 100%)',
          boxShadow: 'inset 0 2px 20px rgba(0,0,0,0.02)'
        }}
      >
        <div className="container mx-auto px-4 fabric-content">
          <h2 className="text-3xl font-bold text-center mb-6 text-rayahen-orange">
            الفئات العمرية
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            اختر الفئة العمرية المناسبة لطفلك للحصول على محتوى مخصص وآمن
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1: 3-5 Years */}
            <div className="relative text-center overflow-hidden rounded-2xl"
              style={{ 
                borderRadius: '24px 8px 24px 8px',
                background: 'linear-gradient(145deg, #ffffff 0%, #fef3f2 100%)',
                boxShadow: `
                  0 12px 40px rgba(253, 115, 87, 0.2),
                  0 6px 20px rgba(253, 115, 87, 0.15),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '2px solid rgba(253, 115, 87, 0.2)'
              }}
            >
              {/* Fabric Texture */}
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(253,115,87,0.15) 4px, rgba(253,115,87,0.15) 8px)'
                }}
              />
              {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-rayahen-orange/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="p-8 relative z-10">
                {/* 3D Circle Badge */}
                <div className="mx-auto mb-6 w-24 h-24 relative">
                  <div className="absolute inset-0 rounded-full" 
                       style={{ 
                         background: 'linear-gradient(145deg, hsl(var(--rayahen-orange)) 0%, hsl(var(--rayahen-red)) 100%)',
                         boxShadow: '0 10px 25px rgba(253, 115, 87, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                       }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-white" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>3-5</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-rayahen-orange mb-4">3-5 سنوات</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  محتوى تعليمي وترفيهي مناسب للأطفال الصغار
                </p>
                <Link to="/age-3-5" 
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl font-bold text-white"
                  style={{
                    background: 'linear-gradient(145deg, hsl(var(--rayahen-orange)) 0%, hsl(var(--rayahen-red)) 100%)',
                    boxShadow: '0 6px 20px rgba(253, 115, 87, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.3)',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  استكشف المحتوى
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Card 2: 6-8 Years */}
            <div className="relative text-center overflow-hidden rounded-2xl"
              style={{ 
                borderRadius: '8px 24px 8px 24px',
                background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
                boxShadow: `
                  0 12px 40px rgba(34, 197, 94, 0.2),
                  0 6px 20px rgba(34, 197, 94, 0.15),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '2px solid rgba(34, 197, 94, 0.2)'
              }}
            >
              {/* Fabric Texture */}
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(34,197,94,0.15) 4px, rgba(34,197,94,0.15) 8px)'
                }}
              />
              {/* Decorative Gradient */}
              <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-bl from-rayahen-green/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="p-8 relative z-10">
                {/* 3D Circle Badge */}
                <div className="mx-auto mb-6 w-24 h-24 relative">
                  <div className="absolute inset-0 rounded-full" 
                       style={{ 
                         background: 'linear-gradient(145deg, hsl(var(--rayahen-green)) 0%, #059669 100%)',
                         boxShadow: '0 10px 25px rgba(34, 197, 94, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                       }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-white" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>6-8</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-rayahen-green mb-4">6-8 سنوات</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  محتوى تعليمي وترفيهي مناسب للأطفال الصغار
                </p>
                <Link to="/age-6-8" 
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl font-bold text-white"
                  style={{
                    background: 'linear-gradient(145deg, hsl(var(--rayahen-green)) 0%, #059669 100%)',
                    boxShadow: '0 6px 20px rgba(34, 197, 94, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.3)',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  استكشف المحتوى
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Card 3: 9+ Years */}
            <div className="relative text-center overflow-hidden rounded-2xl"
              style={{ 
                borderRadius: '24px 8px 24px 8px',
                background: 'linear-gradient(145deg, #ffffff 0%, #f0f9ff 100%)',
                boxShadow: `
                  0 12px 40px rgba(59, 130, 246, 0.2),
                  0 6px 20px rgba(59, 130, 246, 0.15),
                  inset 0 2px 4px rgba(255, 255, 255, 0.9),
                  inset 0 -2px 4px rgba(0, 0, 0, 0.03)
                `,
                border: '2px solid rgba(59, 130, 246, 0.2)'
              }}
            >
              {/* Fabric Texture */}
              <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(59,130,246,0.15) 4px, rgba(59,130,246,0.15) 8px)'
                }}
              />
              {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-rayahen-blue/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="p-8 relative z-10">
                {/* 3D Circle Badge */}
                <div className="mx-auto mb-6 w-24 h-24 relative">
                  <div className="absolute inset-0 rounded-full" 
                       style={{ 
                         background: 'linear-gradient(145deg, hsl(var(--rayahen-blue)) 0%, #1d4ed8 100%)',
                         boxShadow: '0 10px 25px rgba(59, 130, 246, 0.35), inset 0 -5px 10px rgba(0, 0, 0, 0.2), inset 0 3px 6px rgba(255, 255, 255, 0.4)'
                       }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-white" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>9+</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-rayahen-blue mb-4">9+ سنوات</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  محتوى مخصص للأطفال الأكبر سناً
                </p>
                <Link to="/age-9-plus" 
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl font-bold text-white"
                  style={{
                    background: 'linear-gradient(145deg, hsl(var(--rayahen-blue)) 0%, #1d4ed8 100%)',
                    boxShadow: '0 6px 20px rgba(59, 130, 246, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.3)',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  استكشف المحتوى
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-white"
        style={{
          background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
          boxShadow: 'inset 0 2px 20px rgba(0,0,0,0.3)'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png" 
                alt="شعار مبادرة رياحين" 
                className="h-12 w-12 rounded-lg"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}
              />
              <div>
                <h3 className="text-xl font-bold">مبادرة رياحين</h3>
                <p className="text-sm opacity-90">للمحتوى الآمن للطفل</p>
              </div>
            </div>
            
            <p className="text-lg mb-8 opacity-90">
              لأن أنوار البيوت يستحقون محتوى يليق بنقائهم
            </p>

            <div className="relative max-w-2xl mx-auto p-6 rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
                boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1), 0 4px 16px rgba(0, 0, 0, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">🌴🌴</span>
                <h4 className="text-lg font-semibold text-white">شارك الخير</h4>
              </div>
              <p className="text-sm text-white/90 mb-4">
                الدال على الخير كفاعله - إذا وجدت في هذه المبادرة نفعاً، فكن مبادراً وانشرها لغيرك
              </p>
              <button 
                onClick={handleShareClick}
                className="flex items-center justify-center gap-2 text-sm text-white/90 hover:text-white cursor-pointer border border-white/20 rounded-lg px-4 py-2 hover:bg-white/10 mx-auto"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
                }}
              >
                <Share2 className="h-4 w-4" />
                <span>شارك المبادرة مع من حولك</span>
              </button>
            </div>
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
