import nodemailer from "nodemailer";

let transporter = null;

/**
 * Lazily creates a singleton Nodemailer transporter from env vars.
 *
 * Works with any SMTP provider (Gmail, SendGrid, Mailtrap, Resend SMTP, etc).
 * For Gmail specifically: enable 2FA and create an "App Password" —
 * your normal password will not work.
 */
function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn(
      "[mail] SMTP env vars are missing — email notifications are disabled. " +
        "Contact messages will still be saved to the database."
    );
    return null;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465, // true for 465, false for other ports (STARTTLS)
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  return transporter;
}

/**
 * Sends a notification email to the site owner when a new contact
 * message arrives. Failure here should never block saving the message —
 * callers should catch and log, not throw up to the request handler.
 */
export async function sendContactNotification({ name, email, message }) {
  const t = getTransporter();
  if (!t) return { sent: false, reason: "smtp-not-configured" };

  const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;

  await t.sendMail({
    from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
    to,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `
      <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
    `,
  });

  return { sent: true };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}