import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Shield } from 'lucide-react';

const SITE_URL = 'https://rayahin-kids.lovable.app';
const PAGE_URL = `${SITE_URL}/youtube-instructions`;
const PAGE_TITLE = 'مشاهدة يوتيوب بدون إعلانات عبر متصفح بريف | رياحين';
const PAGE_DESCRIPTION =
  'شرح مبسّط بالخطوات لمشاهدة فيديوهات يوتيوب بدون إعلانات للأطفال باستخدام متصفح بريف (Brave) على الجوال والحاسوب.';

const YouTubeInstructions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
      </Helmet>

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png"
                alt="شعار مبادرة رياحين"
                width={48}
                height={48}
                loading="eager"
                {...{ fetchpriority: "high" }}
                className="h-12 w-12 rounded-lg"
                />
              <div>
                <h1 className="text-xl font-bold text-primary">مبادرة رياحين</h1>
                <p className="text-sm text-muted-foreground">للمحتوى الآمن للأطفال</p>
              </div>
            </div>
            <Button asChild variant="outline">
              <Link to="/">العودة للرئيسية</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">
              📌 شرح: كيف تشاهد فيديوهات يوتيوب بدون إعلانات باستخدام متصفح بريف
            </h1>
            
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-s-4 border-s-primary">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                  <h2 className="text-xl font-semibold text-primary">✅ الطريقة تعتمد على:</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  &gt; نسخ رابط الفيديو من أي مكان وفتحه داخل متصفح بريف، لأنه يمنع الإعلانات تلقائياً.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Step 1 */}
            <Card className="border-2 border-blue-100 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
                <CardTitle className="flex items-center gap-3 text-xl text-blue-700">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  🔹 الخطوة 1: الحصول على رابط الفيديو
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">1</div>
                  <p className="text-muted-foreground">اذهب إلى تطبيق يوتيوب أو الموقع.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">2</div>
                  <p className="text-muted-foreground">اختر الفيديو الذي تريد مشاهدته.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">3</div>
                  <p className="text-muted-foreground">اضغط على زر "مشاركة".</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">4</div>
                  <p className="text-muted-foreground">ثم اضغط على "نسخ الرابط".</p>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="border-2 border-green-100 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
                <CardTitle className="flex items-center gap-3 text-xl text-green-700">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  🔹 الخطوة 2: فتح متصفح بريف
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">1</div>
                  <p className="text-muted-foreground">شغّل تطبيق متصفح بريف على هاتفك أو افتحه على جهاز الكمبيوتر.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">2</div>
                  <div>
                    <p className="text-muted-foreground mb-2">في خانة البحث أو العنوان بالأعلى، الصق الرابط الذي نسخته.</p>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      (اضغط مطولاً ثم اختر "لصق" على الجوال، أو Ctrl+V على الكمبيوتر).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">3</div>
                  <p className="text-muted-foreground">اضغط على Enter أو "اذهب".</p>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="border-2 border-orange-100 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100">
                <CardTitle className="flex items-center gap-3 text-xl text-orange-700">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  🔹 الخطوة 3: استمتع بالمشاهدة!
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-6">
                  سيفتح الفيديو في يوتيوب لكن من خلال متصفح بريف.
                </p>
                
                <div className="mb-6 flex justify-center">
                  <img
                    src="/lovable-uploads/d6fe8e7b-1653-4451-9b52-f328787cd0ff.png"
                    alt="شعار متصفح بريف"
                    width={96}
                    height={96}
                    loading="lazy"
                    className="h-24 w-24 object-contain"
                    />
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-lg mb-4 text-primary">متصفح بريف سيقوم تلقائياً بـ:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-green-600 font-bold">✅</span>
                      <span className="text-muted-foreground">إزالة الإعلانات</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-600 font-bold">✅</span>
                      <span className="text-muted-foreground">حظر النوافذ المزعجة</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-600 font-bold">✅</span>
                      <span className="text-muted-foreground">تسريع التصفح</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Return Button */}
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/" className="flex items-center gap-2">
                العودة للصفحة الرئيسية
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default YouTubeInstructions;