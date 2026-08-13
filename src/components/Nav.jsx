import { profile } from "../data";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <header className="nav">
      <a className="nav-mark" href="#top">
        {initials} / {profile.role.toUpperCase()}
      </a>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
        <li>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </li>
      </ul>
    </header>
  );
}
