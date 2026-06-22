import { profile } from "../data/content";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero" style={{ borderTop: "none" }}>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Available for work</p>
          <h1 className="hero__title">
            {profile.name}
            <span className="hero__title-role">{profile.role}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#work" className="btn btn-primary">
              View work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero__panel" aria-hidden="true">
          <div className="hero__panel-bar">
            <span />
            <span />
            <span />
            <p>terminal — readme.md</p>
          </div>
          <pre className="hero__panel-body">
{`$ whoami
${profile.name.toLowerCase().replace(/\s+/g, "-")}

$ cat stack.txt
frontend  → React, JS, CSS
backend   → Node.js, Express
database  → MongoDB, MySQL

$ ./build-something --honest
> compiling portfolio...
> done in 0.4s ✓`}
          </pre>
        </div>
      </div>
    </section>
  );
}