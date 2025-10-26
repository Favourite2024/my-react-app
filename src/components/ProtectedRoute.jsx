import { Navigate } from "react-router-dom";
import { hasSession } from "../lib/storage";

// This checks if the user has a session (logged in)
// If not, it redirects them to the login page
export default function ProtectedRoute({ children }) {
  if (!hasSession()) {
    // Redirect to login if not logged in
    return <Navigate to="/auth/login" replace />;
  }
  // Otherwise, show the page they tried to visit
  return children;
}
