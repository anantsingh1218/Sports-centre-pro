import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Dashboard from "@/pages/dashboard";
import Registration from "@/pages/registration";
import Students from "@/pages/students";
import Sports from "@/pages/sports";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Main pages */}
      <Route path="/" component={Dashboard} />
      <Route path="/registration" component={Registration} />
      <Route path="/students" component={Students} />
      <Route path="/sports" component={Sports} />
      
      {/* Placeholder routes for future implementation */}
      <Route path="/schedule">
        <div className="flex h-screen items-center justify-center">
          <h1 className="text-2xl">Schedule page - Coming soon</h1>
        </div>
      </Route>
      <Route path="/payments">
        <div className="flex h-screen items-center justify-center">
          <h1 className="text-2xl">Payments page - Coming soon</h1>
        </div>
      </Route>
      <Route path="/settings">
        <div className="flex h-screen items-center justify-center">
          <h1 className="text-2xl">Settings page - Coming soon</h1>
        </div>
      </Route>
      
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
