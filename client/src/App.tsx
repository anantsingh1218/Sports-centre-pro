import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Dashboard from "@/pages/dashboard";
import Registration from "@/pages/registration-fixed";
import Students from "@/pages/students";
import StudentDetail from "@/pages/student-detail";
import StudentEdit from "@/pages/student-edit";
import Sports from "@/pages/sports";
import Attendance from "@/pages/attendance";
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
      <Route path="/students/:id" component={StudentDetail} />
      <Route path="/students/edit/:id" component={StudentEdit} />
      <Route path="/sports" component={Sports} />
      <Route path="/attendance" component={Attendance} />
      
      {/* Implemented pages */}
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
