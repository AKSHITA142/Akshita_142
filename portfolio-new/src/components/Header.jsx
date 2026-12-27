import { useEffect, useRef, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { profile } from "../data/profile";
import Link from "./Link";

const sections = ["About", "Experience", "Projects", "Skills", "Coding", "Education", "Contact"];

// Marks the menu item for the section being read
function useActiveSection() {
  const [active, setActive] = useState("about");
  const clicked = useRef(null);

  useEffect(() => {
    const update = () => {
      // The reading line sits 30% down the screen and slides to the bottom as the page ends,
      // so the last short sections get their turn too
      const height = window.innerHeight;
      const left = document.documentElement.scrollHeight - height - window.scrollY;
      const line = Math.max(height * 0.3, height - left);
      const passed = [...document.querySelectorAll("main section")].filter((s) => s.getBoundingClientRect().top <= line);
      setActive(clicked.current ?? passed.at(-1)?.id ?? "about");
    };
    // A clicked item stays marked until the visitor scrolls again
    const release = () => { clicked.current = null; };
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"];

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    inputs.forEach((e) => window.addEventListener(e, release, { passive: true }));
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      inputs.forEach((e) => window.removeEventListener(e, release));
    };
  }, []);

  const choose = (id) => {
    clicked.current = id;
    setActive(id);
  };
  return [active, choose];
}

export default function Header() {
  const [active, choose] = useActiveSection();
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
        <Link className="button primary" href={profile.resume}>View resume</Link>
      </div>
      <nav className="menu" aria-label="Main">
        {sections.map((s) => {
          const id = s.toLowerCase();
          return <a key={s} href={`#${id}`} onClick={() => choose(id)} aria-current={active === id ? "true" : undefined}>{s}</a>;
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
