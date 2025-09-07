import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Fireflies from "@/components/Fireflies";
import Index from "./pages/Index";
import Schools from "./pages/Schools";
import HelpGuide from "./pages/HelpGuide";
import Gaps from "./pages/Gaps";
import Diagnosis from "./pages/Diagnosis";
import GameSpace from "./pages/GameSpace";
import SocialGrowth from "./pages/SocialGrowth";
import LearningBridge from "./pages/LearningBridge";
import Community from "./pages/Community";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Fireflies />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/schools" element={<Schools />} />
              <Route path="/help" element={<HelpGuide />} />
              <Route path="/gaps" element={<Gaps />} />
              <Route path="/diagnosis" element={<Diagnosis />} />
              <Route path="/game-space" element={<GameSpace />} />
              <Route path="/social-growth" element={<SocialGrowth />} />
              <Route path="/learning-bridge" element={<LearningBridge />} />
              <Route path="/community" element={<Community />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
