import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SectionDivider from "./components/layout/SectionDivider";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Profiles from "./components/sections/Profiles";
import Timeline from "./components/sections/Timeline";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import { experience } from "./data/experience";
import { education } from "./data/education";

export default function App() {
  return (
    <div className="portfolio-canvas min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[100] focus:rounded-lg focus:bg-bg focus:px-4 focus:py-3 focus:text-text-primary">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Profiles />
        <SectionDivider />
        <Timeline title="Work Experience" subtitle="My professional journey" items={experience} />
        <SectionDivider />
        <Timeline title="Education" subtitle="My academic background" items={education} />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
