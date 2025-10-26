import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

// === Components ===
import Navbar from "./components/Navbar";

// === Pages ===
import Landing from "./pages/landing";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import Dashboard from "./pages/dashboard";
import TicketsPage from "./pages/tickets";

// === Helpers ===
import { hasSession } from "./lib/storage";

// ---------- PROTECTED ROUTE ----------
function ProtectedRoute({ children }) {
  if (!hasSession()) {
    return <Navigate to="/auth/login" replace />;
  }
  return children;
}

// ---------- MAIN APP ----------
export default function App() {
  return (
    <Router>
      <div
        style={{
          backgroundColor: "#0f172a",
          color: "white",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Toaster position="top-right" reverseOrder={false} />
        <Navbar />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets"
            element={
              <ProtectedRoute>
                <TicketsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
