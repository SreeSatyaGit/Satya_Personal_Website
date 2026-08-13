import { profile } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">{profile.role} — {profile.location}</p>
      <h1 className="hero-name">{profile.name}</h1>
      <div className="hero-row">
        <div>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              View my work
            </a>
            <a className="btn btn-secondary" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="hero-meta">
          <span>Available for select work</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
