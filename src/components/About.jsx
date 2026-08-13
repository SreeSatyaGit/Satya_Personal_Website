import { about, experience, skills } from "../data";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-head">
        <div>
          <p className="eyebrow">Experience &amp; about</p>
          <h2 className="section-title">Where I've worked</h2>
        </div>
      </div>

      <div className="about-grid">
        <div className="timeline">
          {experience.map((job) => (
            <div className="timeline-item" key={job.role + job.org}>
              <div className="timeline-dates">
                {job.start} — {job.end}
              </div>
              <div>
                <h3 className="timeline-role">{job.role}</h3>
                <div className="timeline-org">{job.org}</div>
                <p className="timeline-summary">{job.summary}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-copy">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="skills">
            {skills.map((s) => (
              <li className="skill-pill" key={s}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
