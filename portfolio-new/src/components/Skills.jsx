import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Tech skills</h2>
      <div className="skill-groups">
        {skills.map((s) => (
          <div className="skill-group" key={s.group}>
            <h3>{s.group}</h3>
            <ul>
              {s.items.map(([name, Icon, color]) => (
                <li key={name} style={color && { "--logo": color }}>
                  <Icon aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
