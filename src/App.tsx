import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AgeGroup3to5 from "./pages/AgeGroup3to5";
import AgeGroup6to8 from "./pages/AgeGroup6to8";
import AgeGroup9Plus from "./pages/AgeGroup9Plus";
import YouTubeInstructions from "./pages/YouTubeInstructions";
import WatchPage from "./pages/WatchPage";

const queryClient = new QueryClient();

// Pages that remember their own scroll position (see useScrollRestore)
const SELF_RESTORING = ['/age-3-5', '/age-6-8', '/age-9-plus'];

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (SELF_RESTORING.includes(pathname)) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/age-3-5" element={<AgeGroup3to5 />} />
            <Route path="/age-6-8" element={<AgeGroup6to8 />} />
            <Route path="/age-9-plus" element={<AgeGroup9Plus />} />
            <Route path="/youtube-instructions" element={<YouTubeInstructions />} />
            <Route path="/watch" element={<WatchPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
