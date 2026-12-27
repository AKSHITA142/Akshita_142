import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Coding from "./components/Coding";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { profile } from "./data/profile";

const year = new Date().getFullYear();

export default function App() {
  return (
    <div className="page">
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Coding />
        <Education />
        <Contact />
        <footer className="muted">© {year} {profile.name}</footer>
      </main>
    </div>
  );
}
