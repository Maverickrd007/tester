import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="events" element={<Dashboard />} />
            <Route path="chats" element={<div className="p-6"><h2 className="text-2xl font-semibold">Chats</h2><p className="text-muted-foreground">Chat functionality coming soon!</p></div>} />
            <Route path="groups" element={<div className="p-6"><h2 className="text-2xl font-semibold">Groups</h2><p className="text-muted-foreground">Groups functionality coming soon!</p></div>} />
            <Route path="notifications" element={<div className="p-6"><h2 className="text-2xl font-semibold">Notifications</h2><p className="text-muted-foreground">Notifications functionality coming soon!</p></div>} />
            <Route path="profile" element={<div className="p-6"><h2 className="text-2xl font-semibold">Profile</h2><p className="text-muted-foreground">Profile functionality coming soon!</p></div>} />
            <Route path="settings" element={<div className="p-6"><h2 className="text-2xl font-semibold">Settings</h2><p className="text-muted-foreground">Settings functionality coming soon!</p></div>} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
