import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import FacilitiesPage from "@/pages/FacilitiesPage";
import FacilityDetailPage from "@/pages/FacilityDetailPage";
import BookPage from "@/pages/BookPage";
import ProfessionalsPage from "@/pages/ProfessionalsPage";
import ProfessionalDetailPage from "@/pages/ProfessionalDetailPage";
import DashboardPage from "@/pages/DashboardPage";
import PartnersPage from "@/pages/PartnersPage";
import ForYouPage from "@/pages/ForYouPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import TestimonialsPage from "@/pages/TestimonialsPage";
import AdminPage from "@/pages/AdminPage";
import WhatsAppButton from "@/components/WhatsAppButton";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30000, retry: 1 },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/facilities" component={FacilitiesPage} />
      <Route path="/facilities/:id" component={FacilityDetailPage} />
      <Route path="/book" component={BookPage} />
      <Route path="/professionals" component={ProfessionalsPage} />
      <Route path="/professionals/:id" component={ProfessionalDetailPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/partners" component={PartnersPage} />
      <Route path="/for-you" component={ForYouPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/testimonials" component={TestimonialsPage} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
          <WhatsAppButton />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
