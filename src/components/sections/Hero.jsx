import { motion } from "framer-motion";
import DottedBackground from "../ui/DottedBackground";
import ScrollArrow from "../ui/ScrollArrow";
import Button from "../ui/Button";
import heroGraphic from "../../assets/hero.png";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-5">
      <DottedBackground />
      <div className="hero-grid absolute inset-0" />
      <div className="absolute top-1/4 left-[5%] w-80 h-80 rounded-full bg-accent-indigo/20 blur-[130px]" />
      <div className="absolute right-[3%] bottom-[8%] w-72 h-72 rounded-full bg-accent-blue/10 blur-[130px]" />

      <div className="relative z-10 site-container grid lg:grid-cols-[1.08fr_.72fr] gap-12 items-center pt-20 pb-16">
        <div className="text-center lg:text-left">
        <motion.p
          className="inline-flex items-center gap-2 text-accent-blue text-xs font-bold uppercase section-kicker mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" /> Available for opportunities
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-[-.055em] text-text-primary leading-[1.02] mb-9"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Building useful
          <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-accent-indigo to-accent-blue bg-clip-text text-transparent">
            software systems.
          </span>
        </motion.h1>

        <motion.p
          className="text-text-secondary text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          I design dependable backends and ML-powered products that turn complex ideas into clear, valuable experiences.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{ marginTop: "32px", marginBottom: "48px" }}
        >
          <Button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            icon={FiArrowDownRight}
            style={{ padding: "14px 32px", fontSize: "16px", borderRadius: "9999px" }}
            className="shadow-lg shadow-accent-indigo/25 transition-transform hover:scale-[1.03]"
          >
            Explore work
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            icon={FiDownload}
            href="/resume.pdf"
            download
            style={{ padding: "14px 32px", fontSize: "16px", borderRadius: "9999px" }}
            className="transition-all hover:bg-white/5 hover:scale-[1.03]"
          >
            Download résumé
          </Button>
        </motion.div>
          <div 
            className="border-t border-white/[0.08] flex items-center justify-center lg:justify-start gap-10 sm:gap-12"
            style={{ marginTop: "64px", paddingTop: "32px" }}
          >
            {[['03+', 'Internships'], ['06+', 'Projects'], ['2026', 'Graduate']].map(([value, label]) => (
              <div key={label} className="flex flex-col">
                <p className="text-text-primary font-extrabold text-2xl tracking-tight">{value}</p>
                <p className="text-text-secondary text-[11px] uppercase tracking-wider mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .25 }} className="hidden lg:flex relative min-h-[480px] items-center justify-center">
          <div className="absolute w-[350px] h-[350px] rounded-full border border-accent-blue/20" />
          <div className="absolute w-[430px] h-[430px] rounded-full border border-accent-indigo/15" />
          <img src={heroGraphic} alt="Abstract software architecture" className="relative w-[330px] drop-shadow-[0_30px_35px_rgba(0,0,0,.45)]" />
          <div className="absolute top-10 right-4 bg-surface/90 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-md"><p className="text-accent-blue font-mono text-xs">&lt;/&gt; build_mode</p><p className="text-text-primary text-sm font-bold mt-1">Ship with intent</p></div>
          <div className="absolute bottom-14 left-1 bg-surface/90 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-md"><p className="text-text-secondary text-[10px] uppercase tracking-wider">Focus</p><p className="text-text-primary text-sm font-bold mt-1">AI × Full Stack</p></div>
        </motion.div>
      </div>

      <ScrollArrow />
    </section>
  );
}
