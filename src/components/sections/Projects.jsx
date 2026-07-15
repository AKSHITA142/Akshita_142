import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../../data/projects";
import Card from "../ui/Card";
import Pill from "../ui/Pill";

const statusColors = {
  MVP: "#3B82F6",
  PROTOTYPE: "#F5A623",
  "IN PROGRESS": "#8B5CF6",
  LIVE: "#34D399",
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Projects() {
  return (
    <section id="projects" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">03 / Selected work</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-accent-amber mb-3">Things I&apos;ve made <span className="text-text-primary">matter.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            A selection of projects I&apos;ve built and shipped.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={item}>
              <motion.div 
                className="overflow-hidden flex flex-col min-h-[500px] bg-surface border border-border rounded-2xl hover:border-accent-indigo/60 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] group"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ padding: 0 }}
              >
                {/* Browser mockup at the top */}
                <div className="relative h-44 bg-[#090d16] border-b border-border/50 p-4 flex flex-col gap-3 overflow-hidden select-none">
                  {/* Browser Header */}
                  <div className="flex items-center gap-2 border-b border-border/30 pb-2.5">
                    {/* Mac Dots */}
                    <div className="flex gap-1 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    </div>
                    {/* Address bar mockup */}
                    <div className="w-24 h-1.5 bg-accent-blue/30 rounded-full" />
                  </div>

                  {/* Browser Content */}
                  <div className="flex gap-3 mt-1">
                    {/* Left card mockup */}
                    <div className="flex-1 h-20 bg-surface border border-border/40 rounded-lg p-2.5 flex flex-col gap-2">
                      <div className="w-12 h-2 bg-slate-800 rounded-full" />
                      <div className="w-8 h-1.5 bg-slate-900 rounded-full" />
                    </div>
                    {/* Right card mockup (purple accent) */}
                    <div className="w-20 h-20 bg-tag-purple-bg/30 border border-accent-indigo/20 rounded-lg p-2.5 flex flex-col gap-2">
                      <div className="w-8 h-2 bg-accent-indigo/30 rounded-full" />
                      <div className="w-5 h-1.5 bg-accent-indigo/20 rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Content area with guaranteed inline padding to prevent container alignment issues */}
                <div className="flex flex-col items-center text-center flex-1" style={{ padding: "36px 32px" }}>
                  {/* Status Eyebrow */}
                  <span
                    className="text-xs font-bold uppercase tracking-[0.14em] mb-3 text-accent-blue"
                  >
                    {project.status}
                  </span>

                  <h3 className="text-2xl font-extrabold tracking-tight text-text-primary mb-4 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-text-secondary text-[15px] leading-relaxed mb-7 flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap justify-center gap-2.5 mb-7">
                    {project.tags.map((tag, i) => (
                      <Pill key={tag} index={i}>
                        {tag}
                      </Pill>
                    ))}
                  </div>

                  {/* Actions (Styled outline button for GitHub and premium pill button for Live Demo) */}
                  <div className="flex flex-wrap justify-center gap-3 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-7 py-3 border border-border bg-surface-alt hover:bg-surface-alt/80 hover:border-accent-indigo hover:text-text-primary text-text-secondary rounded-[12px] text-sm font-bold transition-all duration-200 cursor-pointer"
                    >
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-7 py-3 bg-accent-indigo hover:bg-accent-indigo/90 text-white rounded-[12px] text-sm font-bold transition-all duration-200 cursor-pointer shadow-lg shadow-accent-indigo/20 hover:scale-[1.02]"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

