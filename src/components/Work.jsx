import { useRef, useState } from "react";
import { work } from "../data";

export default function Work() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const containerRef = useRef(null);

  function handleMove(e) {
    setPos({ x: e.clientX, y: e.clientY });
  }

  return (
    <section className="section" id="work" ref={containerRef}>
      <div className="section-head">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">A few things I've shipped</h2>
        </div>
        <p className="eyebrow">{work.length} projects</p>
      </div>

      <div className="work-list" onMouseMove={handleMove}>
        {work.map((item, i) => (
          <a
            key={item.index}
            className="work-row"
            href={item.href}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
          >
            <span className="work-index">{item.index}</span>
            <span
              className="work-mark"
              style={{
                background: `linear-gradient(${
                  120 + i * 47
                }deg, #1a1a1a, #7a7a76 60%, #dcdcd9)`,
              }}
              aria-hidden="true"
            />
            <span className="work-main">
              <span className="work-name">{item.name}</span>
              <span className="work-desc">{item.description}</span>
            </span>
            <span className="work-meta">
              {item.type}
              <br />
              {item.year}
            </span>
          </a>
        ))}
      </div>

      <span
        className={`cursor-tag ${visible ? "visible" : ""}`}
        style={{ left: pos.x, top: pos.y }}
        aria-hidden="true"
      >
        View project
      </span>
    </section>
  );
}
