import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { profile } from "../data/profile";
import Link from "./Link";

const sections = ["About", "Experience", "Projects", "Skills", "Coding", "Education", "Contact"];

// Marks the menu item for the section being read
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    document.querySelectorAll("main section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Header() {
  const active = useActiveSection();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked; the theme still works for this visit
    }
  }, [theme]);

  const next = theme === "dark" ? "light" : "dark";

  return (
    <header className="side">
      <div className="identity">
        <h1>{profile.name}</h1>
        <p>{profile.title}</p>
        <Link className="button primary" href={profile.resume}>View résumé</Link>
      </div>
      <nav className="menu" aria-label="Main">
        {sections.map((s) => {
          const id = s.toLowerCase();
          return <a key={s} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{s}</a>;
        })}
      </nav>
      <div className="side-foot">
        <div className="profile-links">
          {profile.links.map(({ label, icon: Icon, href }) => (
            <Link key={label} href={href}><Icon aria-hidden="true" />{label}</Link>
          ))}
        </div>
        <button type="button" className="theme" onClick={() => setTheme(next)}>
          {next === "light" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          {next === "light" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </header>
  );
}
