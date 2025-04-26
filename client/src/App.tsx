import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Dashboard from "@/pages/dashboard";
import Registration from "@/pages/registration";
import Students from "@/pages/students";
import Sports from "@/pages/sports";
import Schedule from "@/pages/schedule";
import Payments from "@/pages/payments";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Main pages */}
      <Route path="/" component={Dashboard} />
      <Route path="/registration" component={Registration} />
      <Route path="/students" component={Students} />
      <Route path="/sports" component={Sports} />
      
      {/* Implemented pages */}
      <Route path="/schedule" component={Schedule} />
      <Route path="/payments" component={Payments} />
      <Route path="/settings" component={Settings} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
