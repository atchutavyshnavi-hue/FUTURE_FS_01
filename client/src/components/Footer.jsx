import { profile } from "../data/content";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} {profile.name}. Built with React &amp; Node.js.
        </p>
        <div className="footer__links">
          {profile.social.github && (
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {profile.social.linkedin && (
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}