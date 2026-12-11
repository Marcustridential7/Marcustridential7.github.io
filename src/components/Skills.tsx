import { skills } from "../data/content";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" label="02 / skills" title="What I work with">
      <div className="grid">
        {skills.map((g) => (
          <div className="card rv" key={g.title}>
            <h3>{g.title}</h3>
            <span className="sub">{g.sub}</span>
            <div className="chips">
              {g.items.map((i) => <span className="chip" key={i}>{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
