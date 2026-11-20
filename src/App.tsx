import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Component, lazy, Suspense, useEffect, type ReactNode, useLayoutEffect } from "react";
import { getAgeGroupPath } from "@/lib/site";
import { routeModules } from "@/lib/routeModules";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const PageSkeleton = () => (
  <main dir="rtl" role="status" aria-label="جارٍ تحميل الصفحة" className="min-h-screen bg-background p-4 md:p-8">
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="h-14 rounded-[20px_8px_20px_8px] bg-muted animate-pulse" />
      <div className="h-8 w-1/2 mx-auto rounded-full bg-muted animate-pulse" />
      <div className="h-12 rounded-full bg-muted animate-pulse" />
      {[0, 1].map((row) => (
        <div key={row} className="space-y-3">
          <div className="h-6 w-40 rounded-full bg-muted animate-pulse" />
          <div className="flex gap-3 overflow-hidden">
            {[0, 1, 2, 3].map((c) => (
              <div key={c} className="h-44 w-64 shrink-0 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      ))}
    </div>
  </main>
);

const AgeGroup3to5 = lazy(routeModules["/age-3-5"]);
const AgeGroup6to8 = lazy(routeModules["/age-6-8"]);
const AgeGroup9Plus = lazy(routeModules["/age-9-plus"]);
const WatchPage = lazy(routeModules["/watch"]);
const SiteViewPage = lazy(routeModules["/view"]);

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (getAgeGroupPath(pathname)) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="mb-4 text-xl font-bold">تعذّر فتح الصفحة</h1>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="min-h-11 rounded-xl bg-blue-800 px-4 text-white"
        >
          إعادة تحميل الصفحة
        </button>
        <a href="/" className="block mt-4 text-blue-800 underline">الصفحة الرئيسية</a>
      </main>
    );
  }
}

const PageRoutes = () => {
  const { pathname } = useLocation();
  return (
    <PageErrorBoundary key={pathname}>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/age-3-5" element={<AgeGroup3to5 />} />
          <Route path="/age-6-8" element={<AgeGroup6to8 />} />
          <Route path="/age-9-plus" element={<AgeGroup9Plus />} />
          <Route path="/watch" element={<WatchPage />} />
          <Route path="/view" element={<SiteViewPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </PageErrorBoundary>
  );
};

const App = () => (
  <HelmetProvider>
    <Sonner />
    {/* Catalog inputs read from the URL, so those updates must follow typing synchronously. */}
    <BrowserRouter useTransitions={false}>
      <ScrollToTop />
      <PageRoutes />
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
