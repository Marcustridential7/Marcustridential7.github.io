import { projects } from "../data/content";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" label="03 / projects" title="Selected work">
      <div className="proj">
        {projects.map((p) => (
          <article className="card rv" key={p.name}>
            <span className="status">{p.status}</span>
            <h3>{p.name}</h3>
            <span className="sub">{p.sub}</span>
            <p>{p.description}</p>
            <ul className="feat">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="chips">
              {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
            </div>
            {p.link && (
              <p style={{ margin: "18px 0 0" }}>
                <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">View project ↗</a>
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
