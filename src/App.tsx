import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AgeGroup3to5 from "./pages/AgeGroup3to5";
import AgeGroup6to8 from "./pages/AgeGroup6to8";
import AgeGroup9Plus from "./pages/AgeGroup9Plus";
import YouTubeInstructions from "./pages/YouTubeInstructions";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/age-3-5" element={<AgeGroup3to5 />} />
          <Route path="/age-6-8" element={<AgeGroup6to8 />} />
          <Route path="/age-9-plus" element={<AgeGroup9Plus />} />
          <Route path="/youtube-instructions" element={<YouTubeInstructions />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
