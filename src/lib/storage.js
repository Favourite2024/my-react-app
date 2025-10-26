// === keys we will use in localStorage ===
export const SESSION_KEY = "ticketapp_session";   // holds a token like "true"
export const TICKETS_KEY = "ticketapp_tickets";   // holds an array of tickets

// ---------- SESSION HELPERS ----------
// save a token so the app knows the user is "logged in"
export function setSession(token) {
  localStorage.setItem(SESSION_KEY, token);
}

// remove the token (log out)
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// check if a token exists
export function hasSession() {
  return !!localStorage.getItem(SESSION_KEY);
}

// ---------- TICKETS HELPERS ----------
// read tickets from localStorage (return [] if none)
export function loadTickets() {
  try {
    return JSON.parse(localStorage.getItem(TICKETS_KEY)) || [];
  } catch {
    return [];
  }
}

// save the whole ticket list to localStorage
export function saveTickets(list) {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("storage")); // 🔥 notify other tabs/components
  }
  

// ---------- VALIDATION ----------
// check if a ticket is valid; return an object of errors
export function validateTicket({ title, status, description = "" }) {
  const errors = {};

  // title is required
  if (!title || !title.trim()) {
    errors.title = "Title is required.";
  }

  // status must be one of these three
  const allowed = ["open", "in_progress", "closed"];
  if (!allowed.includes(status)) {
    errors.status = "Status must be open, in_progress, or closed.";
  }

  // description can’t be too long (optional field)
  if (description.length > 500) {
    errors.description = "Description too long (max 500).";
  }

  // if no errors, this object will be empty {}
  return errors;
}
