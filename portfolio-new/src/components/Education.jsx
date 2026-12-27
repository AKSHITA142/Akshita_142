import { education } from "../data/education";

export default function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <div className="panel">
        {education.map((e) => (
          <article className="row slim" key={e.title}>
            <p className="muted">{e.date}</p>
            <div className="split">
              <div>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
              </div>
              <p className="strong">{e.result}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
