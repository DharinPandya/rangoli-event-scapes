
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TraditionalWeddings from "./pages/TraditionalWeddings";
import FamilyFunctions from "./pages/FamilyFunctions";
import CulturalEvents from "./pages/CulturalEvents";
import CorporateEvents from "./pages/CorporateEvents";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/traditional-weddings" element={<TraditionalWeddings />} />
          <Route path="/family-functions" element={<FamilyFunctions />} />
          <Route path="/cultural-events" element={<CulturalEvents />} />
          <Route path="/corporate-events" element={<CorporateEvents />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
