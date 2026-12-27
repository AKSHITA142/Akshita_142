import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="about">
      <div className="intro">
        <div className="intro-head">
          <h2>{profile.greeting}</h2>
          <p className="status">{profile.status}</p>
        </div>
        <dl className="info">
          {profile.info.map(({ label, icon: Icon, value, href }) => (
            <div key={label}>
              <dt><Icon aria-hidden="true" />{label}</dt>
              <dd>{href ? <a href={href}>{value}</a> : value}</dd>
            </div>
          ))}
        </dl>
        <div className="about">
          <h3>About me</h3>
          <ul>
            {profile.about.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </div>
        <dl className="facts">
          {profile.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
