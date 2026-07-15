import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import Button from "../ui/Button";

const socialLinks = [
  { icon: FiGithub, href: "https://github.com/yourusername", label: "GitHub" },
  {
    icon: FiLinkedin,
    href: "https://linkedin.com/in/yourusername",
    label: "LinkedIn",
  },
  { icon: FiMail, href: "mailto:your@email.com", label: "Email" },
  {
    icon: SiLeetcode,
    href: "https://leetcode.com/yourusername",
    label: "LeetCode",
  },
];

export default function Contact() {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  const inputClasses =
    "w-full bg-bg/50 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/10 focus:outline-none transition-colors duration-200 text-sm";

  return (
    <section id="contact" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">07 / Contact</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">Let&apos;s make something <span className="text-accent-blue">meaningful.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Have a project idea or just want to chat? Drop me a message.
          </p>
        </motion.div>

        <div className="section-card grid grid-cols-1 lg:grid-cols-2 gap-10 rounded-3xl p-6 md:p-10">
          {/* Left — info + socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center lg:pr-8"
          >
            <h3 className="text-xl font-extrabold text-text-primary mb-4">
              Let&apos;s build something great together.
            </h3>
            <p className="text-text-secondary mb-8 leading-relaxed">
              I&apos;m always open to discussing new projects, internship
              opportunities, or collaboration ideas. Feel free to reach out
              through the form or connect with me on socials.
            </p>

            <div className="flex gap-3" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-11 h-11 rounded-xl bg-bg/70 border border-border flex items-center justify-center text-text-secondary hover:text-accent-blue hover:border-accent-blue/60 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            aria-busy={sending}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4 rounded-2xl border border-white/[.06] bg-bg/35 p-4"
          >
            <label className="sr-only" htmlFor="contact-name">Your Name</label><input
              id="contact-name"
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className={inputClasses}
            />
            <label className="sr-only" htmlFor="contact-email">Your Email</label><input
              id="contact-email"
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className={inputClasses}
            />
            <label className="sr-only" htmlFor="contact-message">Your Message</label><textarea
              id="contact-message"
              name="message"
              placeholder="Your Message"
              required
              rows={5}
              className={`${inputClasses} resize-none`}
            />
            <Button
              type="submit"
              fullWidth
              icon={FiSend}
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
            </Button>

            {status === "success" && (
              <p className="text-sm text-green-400 text-center" role="status">
                ✓ Message sent successfully! I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400 text-center" role="alert">
                ✗ Something went wrong. Please try again or email me directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
