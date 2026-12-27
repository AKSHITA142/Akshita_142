import { experience } from "../data/experience";
import Tags from "./Tags";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map((job) => (
        <article className="row" key={job.role}>
          <p className="muted">{job.date}</p>
          <div>
            <h3>{job.role}</h3>
            <p className="accent">{job.company}</p>
            <ul className="points">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <Tags items={job.tech} />
          </div>
        </article>
      ))}
    </section>
  );
}
