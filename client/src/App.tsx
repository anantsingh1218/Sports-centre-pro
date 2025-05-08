import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import Dashboard from "@/pages/dashboard";
import Registration from "@/pages/registration-fixed";
import Students from "@/pages/students";
import StudentDetail from "@/pages/student-detail";
import StudentEdit from "@/pages/student-edit";
import Sports from "@/pages/sports";
import Attendance from "@/pages/attendance";
import Payments from "@/pages/payments";
import Settings from "@/pages/settings";
import AuthPage from "@/pages/auth-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Auth page - public */}
      <Route path="/auth" component={AuthPage} />
      
      {/* Protected routes */}
      <ProtectedRoute path="/" component={Dashboard} />
      <ProtectedRoute path="/registration" component={Registration} />
      <ProtectedRoute path="/students" component={Students} />
      <ProtectedRoute path="/students/:id" component={StudentDetail} />
      <ProtectedRoute path="/students/edit/:id" component={StudentEdit} />
      <ProtectedRoute path="/sports" component={Sports} />
      <ProtectedRoute path="/attendance" component={Attendance} />
      <ProtectedRoute path="/payments" component={Payments} />
      <ProtectedRoute path="/settings" component={Settings} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
