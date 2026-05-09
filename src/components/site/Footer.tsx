import { Link } from "@tanstack/react-router";
import content from "@/content.json";
import { Clock } from "./Clock";

export function Footer() {
  const { meta } = content;
  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot-grid">
          <div className="big">
            {meta.siteName}
            <br />
            <span style={{ color: "var(--slug)" }}>{meta.tagline}.</span>
          </div>
          <div className="col">
            <strong>Site</strong>
            <Link to="/">Home</Link>
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/labs">Labs</Link>
            <Link to="/" hash="contact">Contact</Link>
          </div>
          <div className="col">
            <strong>Elsewhere</strong>
            <a href={meta.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={meta.bookingUrl} target="_blank" rel="noreferrer">Book a call ↗</a>
            <a href={`mailto:${meta.email}`}>Email ↗</a>
          </div>
          <div className="col">
            <strong>Studio</strong>
            <span>{meta.location}</span>
            <span>{meta.timezone}</span>
            <span>Est. {meta.established}</span>
          </div>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} {meta.siteName}</span>
          <span>★ Set in Playfair Display, Source Serif 4 &amp; Barlow Condensed</span>
          <span><Clock /></span>
        </div>
      </div>
    </footer>
  );
}
