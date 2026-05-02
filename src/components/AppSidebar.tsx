import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Baby, GraduationCap, BookOpen, Heart, Menu, X, Smartphone, MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'الرئيسية', path: '/', icon: Home },
  { label: 'عالم الصغار (3-5)', path: '/age-3-5', icon: Baby },
  { label: 'عالم المستكشفين (6-8)', path: '/age-6-8', icon: GraduationCap },
  { label: 'عالم الناشئة (9+)', path: '/age-9-plus', icon: BookOpen },
];

const EXTERNAL_LINKS = [
  { label: 'حسابات رياحين', href: 'https://lnk.bio/Rayaahin', icon: MessageCircle },
];

export const AppSidebar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 start-4 z-50 w-10 h-10 rounded-xl bg-white/90 backdrop-blur border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-all hover:scale-105"
        aria-label="القائمة"
        style={{ display: open ? 'none' : 'flex' }}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 start-0 h-full w-72 bg-white/95 backdrop-blur-lg shadow-2xl z-50 transform transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <img
              src="/lovable-uploads/8f0ef167-0be0-46eb-80a1-6a4cd752a0a9.png"
              alt="رياحين"
              className="h-10 w-10 rounded-lg"
            />
            <div>
              <h2 className="font-bold text-rayahen-orange text-sm">مبادرة رياحين</h2>
              <p className="text-[11px] text-gray-500">عالمٌ آمنٌ لطفلك</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-rayahen-orange/10 text-rayahen-orange shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-rayahen-orange' : 'text-gray-400'}`} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t mx-3 my-2" />

        <div className="p-3 space-y-1">
          <p className="px-4 text-[11px] text-gray-400 font-medium mb-1">روابط خارجية</p>
          {EXTERNAL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <item.icon className="w-5 h-5 text-gray-400" />
              {item.label}
            </a>
          ))}
        </div>

        <div className="absolute bottom-4 start-0 end-0 px-4">
          <p className="text-center text-[10px] text-gray-400">صُنع بـ 🧡 لأطفالنا الأعزاء</p>
        </div>
      </aside>
    </>
  );
};
