import { highlights } from "../data";

export default function Highlights() {
  return (
    <section className="section" id="highlights">
      <div className="section-head">
        <div>
          <p className="eyebrow">Along the way</p>
          <h2 className="section-title">A few moments</h2>
        </div>
      </div>

      <div className="highlights-grid">
        {highlights.map((h) => (
          <figure className="highlight-item" key={h.caption}>
            <img className="highlight-photo" src={h.image} alt={h.caption} loading="lazy" />
            <figcaption>
              <span className="highlight-caption">{h.caption}</span>
              <span className="highlight-detail">{h.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
