import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadTickets } from "../lib/storage";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    open: 0,
    in_progress: 0,
    closed: 0,
    total: 0,
  });

  // Load ticket statistics on mount
  useEffect(() => {
    const tickets = loadTickets();
    const open = tickets.filter((t) => t.status === "open").length;
    const in_progress = tickets.filter((t) => t.status === "in_progress").length;
    const closed = tickets.filter((t) => t.status === "closed").length;
    const total = tickets.length;
    setStats({ open, in_progress, closed, total });
  }, []);

  return (
    <div className="container">
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Dashboard</h1>
      <p style={{ marginBottom: "20px", color: "#cbd5e1" }}>
        Welcome back, Favy! 🎉
      </p>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stats-card" style={{ backgroundColor: "#22c55e" }}>
          <p>Open Tickets</p>
          <h2>{stats.open}</h2>
        </div>

        <div className="stats-card" style={{ backgroundColor: "#f59e0b" }}>
          <p>In Progress</p>
          <h2>{stats.in_progress}</h2>
        </div>

        <div className="stats-card" style={{ backgroundColor: "#6b7280" }}>
          <p>Closed</p>
          <h2>{stats.closed}</h2>
        </div>

        <div className="stats-card" style={{ backgroundColor: "#2563eb" }}>
          <p>Total Tickets</p>
          <h2>{stats.total}</h2>
        </div>
      </div>

      {/* Manage Tickets Button */}
      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <button
          className="btn-primary"
          onClick={() => navigate("/tickets")}
        >
          Manage Tickets →
        </button>
      </div>
    </div>
  );
}
