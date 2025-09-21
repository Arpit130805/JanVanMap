import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "@/lib/motion";
import Index from "./pages/Index";
import AtlasPage from "./pages/AtlasPage";
import ClaimsRecords from "./pages/ClaimsRecords";
import InsightsPage from "./pages/InsightsPage";
import AlertsMonitoring from "./pages/AlertsMonitoring";
import ResourcesLegalAid from "./pages/ResourcesLegalAid";
import NotFound from "./pages/NotFound";
import CommunityTools from "./pages/CommunityTools";
import AdminAnalytics from "./pages/AdminAnalytics";
import { DarkModeProvider } from "@/components/DarkModeContext";

const queryClient = new QueryClient();


function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/atlas" element={<AtlasPage />} />
          <Route path="/claims" element={<ClaimsRecords />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/alerts" element={<AlertsMonitoring />} />
          <Route path="/resources" element={<ResourcesLegalAid />} />
          <Route path="/admin" element={<AdminAnalytics />} />
          <Route path="/community" element={<CommunityTools />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}


const App = () => (
  <DarkModeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </DarkModeProvider>
);

export default App;
