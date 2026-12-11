import { profile, stats } from "../data/content";

export default function Hero() {
  return (
    <div className="wrap">
      <header className="hero">
        <div className="tag"><span className="dot" /> {profile.status}</div>
        <h1>
          {profile.name}
          <br />
          <span>{profile.surname}.</span>
        </h1>
        <p className="role">{profile.tagline}</p>
        <div className="cta">
          <a className="btn p" href="#projects">See my work</a>
          <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.title}>
              <strong>{s.title}</strong>
              <small>{s.note}</small>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}
