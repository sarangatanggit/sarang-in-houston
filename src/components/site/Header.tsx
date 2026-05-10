import { Link } from "@tanstack/react-router";
import content from "@/content.json";
import { Clock } from "./Clock";

export function Header() {
  const { meta } = content;
  return (
    <>
      <div className="alert-banner" role="status">
        {meta.availability}
      </div>
      <header className="masthead">
        <div className="shell masthead-inner">
          <Link to="/" className="brand" aria-label={meta.siteName}>
            <span>{meta.siteName}</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
              Home
            </Link>
            <Link to="/work-with-me" activeProps={{ className: "is-active" }}>
              Work With Me
            </Link>
            <Link to="/projects" activeProps={{ className: "is-active" }}>
              Projects
            </Link>
            <Link to="/" hash="contact">
              Contact
            </Link>
          </nav>
          <div className="nav-meta">
            <Clock />
          </div>
        </div>
      </header>
    </>
  );
}
