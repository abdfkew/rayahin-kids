import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { getAgeGroupPath } from "@/lib/site";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const AgeGroup3to5 = lazy(() => import("./pages/AgeGroup3to5"));
const AgeGroup6to8 = lazy(() => import("./pages/AgeGroup6to8"));
const AgeGroup9Plus = lazy(() => import("./pages/AgeGroup9Plus"));
const WatchPage = lazy(() => import("./pages/WatchPage"));
const SiteViewPage = lazy(() => import("./pages/SiteViewPage"));

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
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
      <Suspense fallback={<main className="p-8 text-center text-gray-700" role="status">جارٍ تحميل الصفحة…</main>}>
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
