// Talks to the real backend in /server. During local dev, point this at
// http://localhost:5000 via VITE_API_URL — see client/.env.example.
// In production, set VITE_API_URL to your deployed server's URL.

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Submits the contact form to the backend.
 * Throws an Error with a user-facing message on failure, so callers
 * (Contact.jsx) can show it directly without extra mapping.
 */
export async function submitContactForm({ name, email, message }) {
  let response;

  try {
    response = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
  } catch {
    // fetch itself threw — network down, server unreachable, CORS, etc.
    throw new Error("Couldn't reach the server. Check your connection and try again.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Response had no JSON body (e.g. a 502 from a proxy) — fall through
    // to the generic status-based message below.
  }

  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}.`);
  }

  return data;
}