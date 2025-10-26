import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { setSession } from "../../lib/storage";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { email, password } = form;
    const errs = {};

    if (!email.trim()) errs.email = "Email is required.";
    if (!password.trim()) errs.password = "Password is required.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toast.error("Please fill all required fields.");
      return;
    }

    // Simulate authentication
    if (email === "test@user.com" && password === "1234") {
      setSession("true");
      toast.success("Login successful!");
      navigate("/dashboard");
    } else {
      toast.error("Invalid credentials. Try test@user.com / 1234");
    }
  }

  return (
    <div className="container" style={{ textAlign: "center", padding: "60px 20px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "20px" }}>Login</h1>
      <p style={{ color: "#cbd5e1", marginBottom: "30px" }}>
        Welcome back! Log in to manage your tickets.
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

        <button type="submit" className="btn-primary" style={{ marginTop: "10px" }}>
          Login
        </button>

        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          Don’t have an account?{" "}
          <span
            style={{ color: "#3b82f6", cursor: "pointer" }}
            onClick={() => navigate("/auth/signup")}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
5