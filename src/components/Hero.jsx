import { profile, affiliations } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">{profile.role} — {profile.location}</p>
      <div className="hero-title-row">
        <h1 className="hero-name">{profile.name}</h1>
      </div>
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
          <span className="hero-meta-label">Experience & Network</span>
          <div className="hero-affiliations">
            <ul className="affiliation-list">
              {affiliations.map((a) => (
                <li key={a.name} className="affiliation-item" title={a.name}>
                  {a.logo ? (
                    <img
                      src={a.logo}
                      alt={a.name}
                      className={
                        a.name === "Northeastern University"
                          ? "affiliation-logo affiliation-logo-northeastern"
                          : "affiliation-logo"
                      }
                    />
                  ) : (
                    <span className="affiliation-text">{a.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
