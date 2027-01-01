import { useRef } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { projects } from "../data/projects";
import Link from "./Link";
import Tags from "./Tags";

// How many projects show on the page. "More projects" opens the rest.
const FEATURED = 4;

function ProjectCard({ project: p }) {
  return (
    <article className={p.tall ? "project tall" : "project"}>
      {p.image && <img src={p.image} alt={p.imageAlt} width="1034" height="646" loading="lazy" />}
      <div className="project-title">
        <h3>{p.title}{p.status && <span className="project-status">{p.status}</span>}</h3>
        <p className="muted">{p.type}</p>
      </div>
      <p className="summary">{p.summary}</p>
      <p>{p.highlight}</p>
      <Tags items={p.tech} />
      <div className="project-links">
        {p.note && <p className="project-note">{p.note}</p>}
        {p.links.map((l) => (
          <Link key={l.label} href={l.href}>
            {l.label}<span className="sr-only"> for {p.title}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  const dialog = useRef(null);
  const close = () => dialog.current.close();

  return (
    <section id="projects">
      <div className="section-head">
        <h2>Projects</h2>
        <button type="button" className="view-all" onClick={() => dialog.current.showModal()}>
          More projects <FiArrowUpRight aria-hidden="true" />
        </button>
      </div>
      <div className="projects">
        {projects.slice(0, FEATURED).map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>

      {/* Closes with the cross, the Escape key or a click outside the card */}
      <dialog ref={dialog} className="all-projects" aria-labelledby="all-projects-title" onClick={(e) => e.target === dialog.current && close()}>
        <div className="all-projects-card">
          <div className="all-projects-head">
            <h2 id="all-projects-title">More projects</h2>
            <button type="button" className="close" onClick={close} aria-label="Close more projects"><FiX aria-hidden="true" /></button>
          </div>
          <div className="projects">
            {projects.slice(FEATURED).map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </div>
      </dialog>
    </section>
  );
}
