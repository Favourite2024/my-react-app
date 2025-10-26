import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page" style={{ overflowX: "hidden" }}>
      {/* === HERO SECTION === */}
      <section
        style={{
          position: "relative",
          textAlign: "center",
          color: "white",
          backgroundColor: "#0f172a",
          padding: "100px 20px",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 30%, #2563eb55, transparent 70%)",
            top: "20px",
            left: "-80px",
            zIndex: 0,
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 70% 70%, #22c55e55, transparent 70%)",
            bottom: "40px",
            right: "-60px",
            zIndex: 0,
          }}
        ></div>

        {/* Hero Content */}
        <div
          className="container"
          style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
            Welcome to My Ticket App 🎟️
          </h1>
          <p
            style={{
              fontSize: "1.2rem",
              color: "#cbd5e1",
              marginBottom: "40px",
              lineHeight: "1.6",
            }}
          >
            Manage your support tickets easily — create, track, and resolve
            issues with a clean and intuitive interface built using multiple
            frameworks.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <button
              className="btn-primary"
              onClick={() => navigate("/auth/login")}
            >
              Login
            </button>
            <button
              onClick={() => navigate("/auth/signup")}
              style={{
                backgroundColor: "#22c55e",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
                transition: "0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#16a34a")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#22c55e")}
            >
              Get Started
            </button>
          </div>
        </div>

        {/* === Wavy SVG background === */}
        <svg
          viewBox="0 0 1440 320"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "auto",
          }}
        >
          <path
            fill="#1e293b"
            fillOpacity="1"
            d="M0,96L48,128C96,160,192,224,288,245.3C384,267,480,245,576,224C672,203,768,181,864,192C960,203,1056,245,1152,245.3C1248,245,1344,203,1392,181.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </section>

      {/* === FEATURES SECTION === */}
      <section
        className="container"
        style={{
          textAlign: "center",
          padding: "60px 20px",
          backgroundColor: "#1e293b",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          marginTop: "-60px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "20px" }}>
          Why Choose My Ticket App?
        </h2>
        <p style={{ color: "#cbd5e1", marginBottom: "40px" }}>
          Designed to make support management smooth, fast, and secure.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          <FeatureCard
            title="Easy to Use"
            desc="A clean and simple interface lets you focus on what matters."
            color="#2563eb"
          />
          <FeatureCard
            title="Secure Authentication"
            desc="Simulated login and session control keep your app safe."
            color="#22c55e"
          />
          <FeatureCard
            title="Full CRUD System"
            desc="Create, view, edit, and delete tickets in real time."
            color="#f59e0b"
          />
        </div>
      </section>

      {/* === FOOTER === */}
      <footer
        style={{
          textAlign: "center",
          padding: "30px 0",
          marginTop: "60px",
          color: "#94a3b8",
          fontSize: "14px",
        }}
      >
        © {new Date().getFullYear()} My Ticket App — Built for Frontend Wizards Stage 2
      </footer>
    </div>
  );
}

// === REUSABLE FEATURE CARD ===
function FeatureCard({ title, desc, color }) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: "25px",
        borderRadius: "16px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h3 style={{ marginBottom: "10px", fontSize: "1.2rem" }}>{title}</h3>
      <p style={{ color: "white", opacity: 0.9 }}>{desc}</p>
    </div>
  );
}
