import { about } from "../data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" label="01 / about" title={about.heading}>
      <div className="about">
        <div className="rv">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="focus rv">
          {about.focus.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </Section>
  );
}
