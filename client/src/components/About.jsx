import { about, skills, profile } from "../data/content";
import "./About.css";

export default function About() {
  return (
    <section id="about">
      <div className="container about__inner">
        <div className="about__copy">
          <p className="eyebrow">About</p>
          <h2 className="section-heading">How I think about this work</h2>

          {about.summary.map((para, i) => (
            <p className="about__para" key={i}>
              {para}
            </p>
          ))}

          <div className="about__goal">
            <p className="about__goal-label">Where I'm headed</p>
            <p>{about.goals}</p>
          </div>

          <a href={profile.resumeUrl} className="btn btn-ghost about__resume" download>
            Download résumé ↓
          </a>
        </div>

        <div className="about__skills">
          {skills.map((group) => (
            <div className="skill-group" key={group.category}>
              <p className="skill-group__title">{group.category}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}