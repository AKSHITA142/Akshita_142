import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../../data/projects";
import Pill from "../ui/Pill";
import ProjectArchitecture from "../ui/ProjectArchitecture";

const statusStyles = {
  MVP: "border-border bg-surface-alt text-text-secondary",
  PROTOTYPE: "border-border bg-surface-alt text-text-secondary",
  "IN PROGRESS": "border-accent-blue/20 bg-accent-blue/10 text-accent-blue",
  LIVE: "border-accent-blue/25 bg-accent-blue/10 text-accent-blue",
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };


export default function Projects() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="projects" className="section-space px-5 section-glow">
      <div className="mx-auto w-[min(100%,1080px)]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="section-heading mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="mb-4 font-mono text-xs uppercase section-kicker text-accent-blue">03 / Selected work</p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-text-primary md:text-4xl">Things I&apos;ve made <span className="text-accent-blue">matter.</span></h2>
          <p className="text-text-secondary">A selection of projects I&apos;ve built and shipped.</p>
        </motion.div>
        <motion.div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 max-w-[1000px] mx-auto" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={item}
              whileHover={{
                y: -6,
                borderColor: "rgba(120, 169, 142, 0.35)",
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(120, 169, 142, 0.05)",
              }}
              onMouseEnter={() => setHoveredCard(project.title)}
              onMouseLeave={() => setHoveredCard(null)}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="section-card group flex min-h-[430px] flex-col overflow-hidden rounded-2xl transition-all duration-300"
            >
              <div className="project-preview relative h-44 overflow-hidden border-b border-border/70 bg-[#0e1011]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <ProjectArchitecture projectTitle={project.title} isHovered={hoveredCard === project.title} />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d0c]/30 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className={`mb-4 w-fit rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[.12em] ${statusStyles[project.status]}`}>{project.status}</span>
                <h3 className="mb-3 text-xl font-extrabold tracking-tight text-text-primary">{project.title}</h3>
                <p className="mb-6 text-sm leading-6 text-text-secondary">{project.description}</p>
                <div className="mb-7 flex flex-wrap gap-2">{project.tags.map((tag, tagIndex) => <Pill key={tag} index={tagIndex}>{tag}</Pill>)}</div>
                <div className="mt-auto flex items-center gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-text-primary transition-colors hover:text-accent-blue group/link-git"><FiGithub className="h-4 w-4 transition-transform duration-250 group-hover/link-git:rotate-12" /> Source</a>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-blue transition-colors hover:text-text-primary group/link-live">Live demo <FiExternalLink className="h-4 w-4 transition-transform duration-250 group-hover/link-live:-translate-y-0.5 group-hover/link-live:translate-x-0.5" /></a>}
                  {project.docUrl && <a href={project.docUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-blue transition-colors hover:text-text-primary group/link-live">Docs <FiExternalLink className="h-4 w-4 transition-transform duration-250 group-hover/link-live:-translate-y-0.5 group-hover/link-live:translate-x-0.5" /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
