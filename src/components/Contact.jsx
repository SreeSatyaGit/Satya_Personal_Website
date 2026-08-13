import { profile } from "../data";

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">Get in touch</p>
        <h2 className="contact-title">Let's build something worth looking at.</h2>
        <a className="contact-link" href={`mailto:${profile.email}`}>
          {profile.email} <span>→</span>
        </a>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <ul className="footer-socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
