import { useState } from "react";
import { profile } from "../data/content";
import { submitContactForm } from "../lib/api";
import "./Contact.css";

const INITIAL = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong.");
    }
  };

  return (
    <section id="contact">
      <div className="container contact__inner">
        <div className="contact__intro">
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading">Let's build something</h2>
          <p className="contact__lead">
            Have a role, a project, or just a question about how I built this site? Send it through —
            the form below talks to a real backend, not a mailto link.
          </p>

          <ul className="contact__direct">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.social.github && (
              <li>
                <span>GitHub</span>
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                  {profile.social.github.replace("https://", "")}
                </a>
              </li>
            )}
            {profile.social.linkedin && (
              <li>
                <span>LinkedIn</span>
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                  {profile.social.linkedin.replace("https://", "")}
                </a>
              </li>
            )}
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              disabled={status === "sending"}
              placeholder="Jane Doe"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              disabled={status === "sending"}
              placeholder="jane@company.com"
            />
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              disabled={status === "sending"}
              placeholder="What are you working on?"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {/* Signature element: live request/response readout */}
          <div className={`contact__wire contact__wire--${status}`} role="status" aria-live="polite">
            {status === "idle" && <span>$ awaiting input</span>}
            {status === "sending" && <span>$ POST /api/contact …</span>}
            {status === "success" && <span>$ POST /api/contact → 200 OK · message received</span>}
            {status === "error" && <span>$ POST /api/contact → 4xx/5xx · {errorMsg}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}