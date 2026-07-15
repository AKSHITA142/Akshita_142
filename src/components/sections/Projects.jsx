import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../../data/projects";
import Pill from "../ui/Pill";

const statusStyles = {
  MVP: "border-sky-300/20 bg-sky-300/10 text-sky-200",
  PROTOTYPE: "border-violet-300/20 bg-violet-300/10 text-violet-200",
  "IN PROGRESS": "border-amber-300/20 bg-amber-300/10 text-amber-200",
  LIVE: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

function ProjectPreview({ index }) {
  const accents = ["from-sky-400 to-cyan-300", "from-violet-500 to-fuchsia-300", "from-amber-300 to-orange-400", "from-emerald-400 to-cyan-300"];
  return (
    <div className="project-preview relative h-40 overflow-hidden border-b border-border/70 p-5" aria-hidden="true">
      <div className={`absolute -right-9 -top-9 h-32 w-32 rounded-full bg-gradient-to-br ${accents[index % accents.length]} opacity-20 blur-2xl`} />
      <div className="relative flex items-center gap-1.5 border-b border-white/[.07] pb-3">
        <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-3 h-2 w-24 rounded-full bg-white/[.08]" />
      </div>
      <div className="relative mt-4 grid grid-cols-[1.35fr_.65fr] gap-3">
        <div className="rounded-lg border border-white/[.08] bg-white/[.035] p-3">
          <div className="mb-3 h-2 w-2/3 rounded-full bg-white/20" />
          <div className="h-1.5 w-full rounded-full bg-white/[.09]" />
          <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/[.07]" />
        </div>
        <div className="rounded-lg border border-white/[.08] bg-white/[.035] p-3"><div className={`h-10 w-10 rounded-full bg-gradient-to-br ${accents[index % accents.length]} opacity-70`} /></div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="section-heading mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="mb-4 font-mono text-xs uppercase section-kicker text-accent-blue">03 / Selected work</p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-text-primary md:text-4xl">Things I&apos;ve made <span className="text-accent-blue">matter.</span></h2>
          <p className="text-text-secondary">A selection of projects I&apos;ve built and shipped.</p>
        </motion.div>
        <motion.div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          {projects.map((project, index) => (
            <motion.article key={project.title} variants={item} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="section-card group flex min-h-[430px] flex-col overflow-hidden rounded-2xl transition-colors">
              <ProjectPreview index={index} />
              <div className="flex flex-1 flex-col p-6">
                <span className={`mb-4 w-fit rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[.12em] ${statusStyles[project.status]}`}>{project.status}</span>
                <h3 className="mb-3 text-xl font-extrabold tracking-tight text-text-primary">{project.title}</h3>
                <p className="mb-6 text-sm leading-6 text-text-secondary">{project.description}</p>
                <div className="mb-7 flex flex-wrap gap-2">{project.tags.map((tag, tagIndex) => <Pill key={tag} index={tagIndex}>{tag}</Pill>)}</div>
                <div className="mt-auto flex items-center gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-text-primary transition-colors hover:text-accent-blue"><FiGithub className="h-4 w-4" /> Source</a>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-blue transition-colors hover:text-text-primary">Live demo <FiExternalLink className="h-4 w-4" /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
