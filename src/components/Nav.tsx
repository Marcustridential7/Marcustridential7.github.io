import { useTheme } from "../hooks/useTheme";

export default function Nav() {
  const toggle = useTheme();
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top">
          marcus<b>.</b>dev
        </a>
        <div className="links">
          <a className="hide" href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button id="theme" onClick={toggle} aria-label="Toggle theme" title="Toggle theme">◐</button>
        </div>
      </div>
    </nav>
  );
}
