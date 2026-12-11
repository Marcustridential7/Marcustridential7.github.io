import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name} {profile.surname}</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
