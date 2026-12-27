import { FiArrowUpRight } from "react-icons/fi";
import { coding } from "../data/coding";
import Link from "./Link";

export default function Coding() {
  return (
    <section id="coding">
      <h2>Coding profiles</h2>
      <div className="coding">
        {coding.map(({ name, icon: Icon, href, count, label, details }) => (
          <Link key={name} href={href}>
            <p className="coding-name"><Icon aria-hidden="true" />{name}<FiArrowUpRight aria-hidden="true" /></p>
            <p className="coding-count">{count}</p>
            <p className="muted">{label}</p>
            <ul>{details.map((d) => <li key={d}>{d}</li>)}</ul>
          </Link>
        ))}
      </div>
    </section>
  );
}
