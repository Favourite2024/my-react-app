import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { loadTickets, saveTickets, validateTicket } from "../lib/storage";

export default function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    title: "",
    status: "open",
    description: "",
  });
  const [errors, setErrors] = useState({});

  // Load saved tickets on mount
  useEffect(() => {
    setTickets(loadTickets());
  }, []);

  // Handle form input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle form submit (Create Ticket)
  function handleSubmit(e) {
    e.preventDefault();

    const validation = validateTicket(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      toast.error("Please fix the errors before submitting.");
      return;
    }

    const newTicket = {
      id: Date.now(),
      ...form,
    };

    const updated = [...tickets, newTicket];
    saveTickets(updated);
    setTickets(updated);
    setForm({ title: "", status: "open", description: "" });
    setErrors({});
    toast.success("Ticket created successfully!");
  }

  // Handle delete
  function handleDelete(id) {
    const filtered = tickets.filter((t) => t.id !== id);
    saveTickets(filtered);
    setTickets(filtered);
    toast.success("Ticket deleted successfully!");
  }

  // Handle edit (load ticket data into form)
  function handleEdit(id) {
    const ticket = tickets.find((t) => t.id === id);
    if (!ticket) return;
    setForm(ticket);
    handleDelete(id);
  }

  return (
    <div className="container">
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>
        Ticket Management
      </h1>
      <p style={{ color: "#cbd5e1" }}>Create, view, and manage your tickets.</p>

      {/* === Ticket Form === */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Ticket Title"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && (
          <p style={{ color: "red", marginTop: "5px" }}>{errors.title}</p>
        )}

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>

        <textarea
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit" className="btn-primary">
          {form.id ? "Update Ticket" : "Create Ticket"}
        </button>
      </form>

      {/* === Ticket List === */}
      <div style={{ marginTop: "30px" }}>
        {tickets.length === 0 ? (
          <p>No tickets yet. Start by creating one above.</p>
        ) : (
          tickets.map((t) => (
            <div
              key={t.id}
              className="ticket-card"
              style={{
                backgroundColor:
                  t.status === "open"
                    ? "#065f46"
                    : t.status === "in_progress"
                    ? "#78350f"
                    : "#374151",
              }}
            >
              <h3>{t.title}</h3>
              <p>Status: {t.status}</p>
              {t.description && (
                <p style={{ marginTop: "8px", color: "#e2e8f0" }}>
                  {t.description}
                </p>
              )}

              <div style={{ marginTop: "10px" }}>
                <button
                  onClick={() => handleEdit(t.id)}
                  className="btn-primary"
                  style={{
                    backgroundColor: "#f59e0b",
                    marginRight: "10px",
                    fontSize: "14px",
                    padding: "8px 14px",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="btn-primary"
                  style={{
                    backgroundColor: "#ef4444",
                    fontSize: "14px",
                    padding: "8px 14px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
