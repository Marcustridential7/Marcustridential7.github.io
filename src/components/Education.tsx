import { education } from "../data/content";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" label="04 / education" title="Background">
      <div className="edu rv">
        {education.map((e) => (
          <div className="row" key={e.school}>
            <div><strong>{e.school}</strong><br />{e.award}</div>
            <span>{e.years}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
