import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>الصفحة غير موجودة - مبادرة رياحين</title>
        <meta name="description" content="عذرًا، الصفحة التي تبحث عنها غير موجودة في موقع رياحين." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rayahen-light-blue via-background to-rayahen-light-green px-4"
      >
        <div className="text-center max-w-md mx-auto">
          <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-rayahen-orange/10 ring-8 ring-rayahen-orange/5">
            <Search className="w-10 h-10 text-rayahen-orange" strokeWidth={2.2} />
          </div>
          <h1 className="text-5xl font-extrabold text-rayahen-orange mb-3">٤٠٤</h1>
          <h2 className="text-xl font-bold text-gray-800 mb-3">الصفحة غير موجودة</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            عذرًا، لم نتمكن من العثور على الصفحة التي تبحث عنها.
            ربما تم نقلها أو حذفها، أو أن الرابط غير صحيح.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm md:text-base bg-gradient-to-r from-rayahen-orange to-rayahen-red text-white shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all"
          >
            <Home className="w-4 h-4" />
            <span>العودة للصفحة الرئيسية</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
