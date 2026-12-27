import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiCheck, FiCopy, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { profile } from "../data/profile";
import Link from "./Link";

const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

const linkedin = profile.links.find((l) => l.label === "LinkedIn");
const location = profile.info.find((i) => i.label === "Location");

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying can be blocked; the email is still written beside the button
    }
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-label="Copy email address">
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
    </button>
  );
}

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
      <div className="contact">
        <div className="contact-intro">
          <h3>Let's work together</h3>
          <p>Open to Backend and AI/ML Engineer roles and internships.</p>
          <ul>
            <li>
              <span className="contact-icon"><FiMail aria-hidden="true" /></span>
              <div>
                <p className="muted">Email</p>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <CopyEmail />
            </li>
            <li>
              <span className="contact-icon"><linkedin.icon aria-hidden="true" /></span>
              <div>
                <p className="muted">LinkedIn</p>
                <Link href={linkedin.href}>{profile.name}</Link>
              </div>
            </li>
            <li>
              <span className="contact-icon"><FiMapPin aria-hidden="true" /></span>
              <div>
                <p className="muted">Location</p>
                <p className="strong">{location.value}</p>
              </div>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit}>
          <h3>Send a message</h3>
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
          <textarea id="contact-message" name="message" rows="3" required />
          <button type="submit" className="button primary" disabled={status === "sending"}>
            <FiSend aria-hidden="true" />{status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="form-status">
            {status === "sent" && "Message sent. I'll reply soon."}
            {status === "error" && `Your message wasn't sent. Please email me at ${profile.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
