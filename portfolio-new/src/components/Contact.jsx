import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data/profile";

const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, form, VITE_EMAILJS_PUBLIC_KEY);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="panel">
        <div className="row">
          <p className="muted">Email</p>
          <div>
            <p>I'm open to Backend and AI/ML Engineer roles and internships.</p>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <div className="row">
          <p className="muted">Send a message</p>
          <form onSubmit={handleSubmit}>
            <div className="pair">
              <div>
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="user_name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="contact-email">Your email</label>
                <input id="contact-email" name="user_email" type="email" autoComplete="email" required />
              </div>
            </div>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="4" required />
            <button type="submit" className="button primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" className="form-status">
              {status === "sent" && "Message sent. I'll reply soon."}
              {status === "error" && `Your message wasn't sent. Please email me at ${profile.email}.`}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
