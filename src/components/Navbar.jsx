import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { clearSession, hasSession } from "../lib/storage";
import toast from "react-hot-toast";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedIn = hasSession();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    clearSession();
    toast.success("Logged out successfully!");
    navigate("/auth/login");
  }

  return (
    <nav>
      <div className="nav-inner">
        {/* === App Logo / Name === */}
        <div
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "1.2rem",
            color: "#3b82f6",
          }}
        >
          🎟️ <span>My Ticket App</span>
        </div>

        {/* === Mobile Menu Toggle === */}
        {loggedIn && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "transparent",
              border: "1px solid #2563eb",
              color: "white",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "none",
            }}
            className="mobile-toggle"
          >
            ☰
          </button>
        )}
      </div>

      {/* === Desktop + Mobile Links === */}
      {loggedIn && (
        <div
          className={`nav-links ${
            menuOpen ? "open" : ""
          }`}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            padding: "10px 0",
          }}
        >
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              backgroundColor:
                location.pathname === "/dashboard" ? "#2563eb" : "transparent",
              color: "white",
              border:
                location.pathname === "/dashboard"
                  ? "none"
                  : "1px solid #2563eb",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "0.3s ease",
            }}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/tickets")}
            style={{
              backgroundColor:
                location.pathname === "/tickets" ? "#2563eb" : "transparent",
              color: "white",
              border:
                location.pathname === "/tickets"
                  ? "none"
                  : "1px solid #2563eb",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "0.3s ease",
            }}
          >
            Tickets
          </button>

          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#dc2626")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ef4444")}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
