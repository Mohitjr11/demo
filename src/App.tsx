import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RoleProvider, useRole } from "@/contexts/RoleContext";
import RolePicker from "./pages/RolePicker";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Detection from "./pages/Detection";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerCheckTxn from "./pages/customer/CustomerCheckTxn";
import CustomerReportSms from "./pages/customer/CustomerReportSms";
import CustomerAlerts from "./pages/customer/CustomerAlerts";
import CustomerSettings from "./pages/customer/CustomerSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const RoleEntry = () => {
  const { role } = useRole();
  if (role === "admin") return <Navigate to="/dashboard" replace />;
  if (role === "customer") return <Navigate to="/customer" replace />;
  return <RolePicker />;
};

const RequireRole = ({ children, role: needed }: { children: JSX.Element; role: "admin" | "customer" }) => {
  const { role } = useRole();
  if (role !== needed) return <Navigate to="/" replace />;
  return children;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RoleProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RoleEntry />} />
            <Route path="/landing" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            {/* Admin */}
            <Route path="/dashboard" element={<RequireRole role="admin"><Dashboard /></RequireRole>} />
            <Route path="/detection" element={<RequireRole role="admin"><Detection /></RequireRole>} />
            <Route path="/analytics" element={<RequireRole role="admin"><Analytics /></RequireRole>} />
            <Route path="/alerts" element={<RequireRole role="admin"><Alerts /></RequireRole>} />
            <Route path="/admin" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
            {/* Customer */}
            <Route path="/customer" element={<RequireRole role="customer"><CustomerDashboard /></RequireRole>} />
            <Route path="/customer/check" element={<RequireRole role="customer"><CustomerCheckTxn /></RequireRole>} />
            <Route path="/customer/report-sms" element={<RequireRole role="customer"><CustomerReportSms /></RequireRole>} />
            <Route path="/customer/alerts" element={<RequireRole role="customer"><CustomerAlerts /></RequireRole>} />
            <Route path="/customer/settings" element={<RequireRole role="customer"><CustomerSettings /></RequireRole>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </RoleProvider>
  </QueryClientProvider>
);

export default App;
