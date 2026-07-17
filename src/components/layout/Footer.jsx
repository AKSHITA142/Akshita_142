import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

const socialLinks = [
  { icon: FiGithub, href: "https://github.com/AKSHITA142", label: "GitHub" },
  {
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/akshita-jariwala-3b3526375/",
    label: "LinkedIn",
  },
  { icon: FiMail, href: "mailto:akshitajariwala07@gmail.com", label: "Email" },
  {
    icon: SiLeetcode,
    href: "https://leetcode.com/u/AKSHITA_142/",
    label: "LeetCode",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface">
      <div className="site-container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Copyright */}
          <p className="text-text-secondary text-sm">
            © {new Date().getFullYear()} Developer. Built with intent.
          </p>

          {/* Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-text-secondary text-sm hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-text-secondary hover:text-accent-blue transition-all duration-200 p-2 rounded-full hover:bg-surface-alt hover:scale-110 hover:-translate-y-0.5 inline-block"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
