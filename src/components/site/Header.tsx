import { Link } from "@tanstack/react-router";
import content from "@/content.json";
import { Clock } from "./Clock";

export function Header() {
  const { meta } = content;
  return (
    <>
      <div className="alert-banner" role="status">
        <span className="star">★</span>
        {meta.availability}
        <span className="star">★</span>
      </div>
      <header className="masthead">
        <div className="shell masthead-inner">
          <Link to="/" className="brand" aria-label={meta.siteName}>
            <span className="star" aria-hidden="true">★</span>
            <span>{meta.siteName}</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
              Home
            </Link>
            <Link to="/capabilities" activeProps={{ className: "is-active" }}>
              Capabilities
            </Link>
            <Link to="/labs" activeProps={{ className: "is-active" }}>
              Labs
            </Link>
            <Link to="/" hash="contact">
              Contact
            </Link>
            <span className="nav-star" aria-hidden="true">★</span>
          </nav>
          <div className="nav-meta">
            <Clock />
          </div>
        </div>
      </header>
    </>
  );
}
