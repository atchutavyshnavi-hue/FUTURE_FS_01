import Contact from "../models/Contact.js";
import { sendContactNotification } from "../config/mailer.js";

export async function createContactMessage(req, res) {
  const { name, email, message } = req.body ?? {};

  // Defensive check before hitting Mongoose — gives cleaner 400s for
  // obviously-missing fields rather than relying solely on schema errors.
  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Name, email, and message are all required.",
    });
  }

  try {
    const contact = await Contact.create({
      name,
      email,
      message,
      ip: req.ip,
      userAgent: req.get("user-agent") || "",
    });

    // Email notification is best-effort: a failed send should not turn
    // a successfully-saved message into an error response.
    try {
      const result = await sendContactNotification({ name, email, message });
      if (result.sent) {
        contact.emailNotified = true;
        await contact.save();
      }
    } catch (mailErr) {
      console.error("[contact] email notification failed:", mailErr.message);
    }

    return res.status(201).json({
      message: "Message received.",
      id: contact._id,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const firstError = Object.values(err.errors)[0]?.message || "Invalid input.";
      return res.status(400).json({ error: firstError });
    }

    console.error("[contact] unexpected error:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}