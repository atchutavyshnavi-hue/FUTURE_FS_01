import { projects } from "../data/content";
import "./Projects.css";

const STATUS_LABEL = {
  live: "live",
  "in-progress": "in progress",
  archived: "archived",
};

export default function Projects() {
  return (
    <section id="work">
      <div className="container">
        <p className="eyebrow">Selected work</p>
        <h2 className="section-heading">Things I've built</h2>

        <div className="projects__list">
          {projects.map((p, i) => (
            <article className="project" key={p.id}>
              <div className="project__index">{String(i + 1).padStart(2, "0")}</div>

              <div className="project__main">
                <div className="project__head">
                  <h3 className="project__title">{p.title}</h3>
                  {p.status && (
                    <span className={`project__status project__status--${p.status}`}>
                      {STATUS_LABEL[p.status]}
                    </span>
                  )}
                </div>

                <p className="project__desc">{p.description}</p>

                {p.highlights?.length > 0 && (
                  <ul className="project__highlights">
                    {p.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                )}

                <ul className="project__stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="project__meta">
                <span className="project__year">{p.year}</span>
                <div className="project__links">
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                      repo →
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                      live →
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}