import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import WenzhouSchools from "./pages/WenzhouSchools";
import NationalSchools from "./pages/NationalSchools";
import Gaps from "./pages/Gaps";
import Diagnosis from "./pages/Diagnosis";
import Products from "./pages/Products";
import Community from "./pages/Community";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/wenzhou-schools" element={<WenzhouSchools />} />
          <Route path="/national-schools" element={<NationalSchools />} />
          <Route path="/gaps" element={<Gaps />} />
          <Route path="/diagnosis" element={<Diagnosis />} />
          <Route path="/products" element={<Products />} />
          <Route path="/community" element={<Community />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
