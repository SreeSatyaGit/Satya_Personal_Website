import { press } from "../data";

export default function Press() {
  return (
    <section className="section" id="press">
      <div className="section-head">
        <div>
          <p className="eyebrow">In the news</p>
          <h2 className="section-title">Press</h2>
        </div>
      </div>

      <div className="press-list">
        {press.map((item) => (
          <a
            className="press-item"
            href={item.href}
            target="_blank"
            rel="noreferrer"
            key={item.title}
          >
            <span className="press-source">
              {item.source} <span className="press-date">— {item.date}</span>
            </span>
            <span className="press-title">
              {item.title} <span className="press-arrow">→</span>
            </span>
            <p className="press-desc">{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
