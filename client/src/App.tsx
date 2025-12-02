import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import StaffingPage from "@/pages/StaffingPage";
import ConsultingPage from "@/pages/ConsultingPage";
import OutsourcingPage from "@/pages/OutsourcingPage";
import TrainingPage from "@/pages/TrainingPage";
import RolesPage from "@/pages/RolesPage";
import SuccessStoriesPage from "@/pages/SuccessStoriesPage";
import BlogsPage from "@/pages/BlogsPage";
import TeamPage from "@/pages/TeamPage";
import RegistrationPage from "@/pages/RegistrationPage";
import ContactPage from "@/pages/ContactPage";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/staffing" component={StaffingPage} />
      <Route path="/consulting" component={ConsultingPage} />
      <Route path="/outsourcing" component={OutsourcingPage} />
      <Route path="/training" component={TrainingPage} />
      <Route path="/roles" component={RolesPage} />
      <Route path="/success-stories" component={SuccessStoriesPage} />
      <Route path="/blogs" component={BlogsPage} />
      <Route path="/team" component={TeamPage} />
      <Route path="/registration" component={RegistrationPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Switch>
            <Route path="/admin" component={AdminLogin} />
            <Route path="/admin/dashboard" component={AdminDashboard} />
            <Route>
              <Layout>
                <Router />
              </Layout>
            </Route>
          </Switch>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
