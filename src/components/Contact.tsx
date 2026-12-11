import { profile } from "../data/content";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" label="05 / contact" title="Let’s build something." className="contact">
      <p>Have a project, an idea or an opportunity? My inbox is open.</p>
      <div className="cta">
        <a className="btn p" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </Section>
  );
}
