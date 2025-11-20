import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";

// import { Toaster } from "./components/ui/toaster";
// import { ProtectedRoute } from "./lib/protected-route";

// Page imports
import AuthPage from "./pages/auth-page";
import Dashboard from "./pages/dashboard";
import { AuthProvider } from "./hooks/use-auth";
import Registration from "./pages/registration";
import Students from "./pages/students";
import StudentDetail from "./pages/student-detail";
import StudentEdit from "./pages/student-edit";
import Sports from "./pages/sports";
import Attendance from "./pages/attendance";
import Payments from "./pages/payments";
import Settings from "./pages/settings";
import NotFound from "./pages/not-found";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/students/edit/:id" element={<StudentEdit />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/settings" element={<Settings />} />
            {<Route path="*" element={<NotFound />} />}
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;