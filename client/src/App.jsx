import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import Home from "./pages/Home";
import OurJourney from "./pages/OurJourny";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import DashboardLogin from "./pages/DashboardLogin";
import Leads from "./pages/Leads";
import Maintenance from "./pages/Maintenance";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import DemoTransferFailure from "./pages/DemoTransferFailure";

export default function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
        {/* Public Pages with Lenis Smooth Scroll */}
        <Route 
          path="/" 
          element={
            <ReactLenis root>
              <Home />
            </ReactLenis>
          } 
        />
        <Route 
          path="/our-journey" 
          element={
            <ReactLenis root>
              <OurJourney />
            </ReactLenis>
          } 
        />
        <Route path="/apply" element={<Apply />} />
        <Route path="/register" element={<Apply />} />
        <Route path="/signup" element={<Apply />} />
        <Route path="/login" element={<Apply />} />
        {import.meta.env.DEV && (
          <Route path="/demo/transfer-failure" element={<DemoTransferFailure />} />
        )}

        {/* Admin Pages (Native Scroll) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/login" element={<DashboardLogin />} />
        <Route path="/admin" element={<DashboardLogin />} />
        <Route path="/admin/login" element={<DashboardLogin />} />
        <Route path="/dashboard/leads" element={<Leads />} />

        {/* Dedicated Maintenance Page (if needed) */}
        <Route path="/maintenance" element={<Maintenance />} />

        <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

