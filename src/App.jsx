import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SectionDivider from "./components/layout/SectionDivider";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Timeline from "./components/sections/Timeline";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import { experience } from "./data/experience";
import { education } from "./data/education";

export default function App() {
  return (
    <div className="portfolio-canvas min-h-screen">
      <Navbar />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Timeline
        title="Work Experience"
        subtitle="My professional journey"
        items={experience}
      />
      <SectionDivider />
      <Timeline
        title="Education"
        subtitle="My academic background"
        items={education}
      />
      <SectionDivider />
      <Certifications />
      <SectionDivider />
      <Contact />
      <Footer />
    </div>
  );
}
