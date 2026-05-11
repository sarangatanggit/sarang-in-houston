import { Link } from "@tanstack/react-router";
import content from "@/content.json";

export function Header() {
  const { meta } = content;
  return (
    <>
      <a href="#main-content" className="skip-nav">Skip to main content</a>
      <div className="alert-banner" role="status">
        <span className="star" aria-hidden="true">★</span>
        <span>{meta.availability}</span>
        <span className="star" aria-hidden="true">★</span>
      </div>
      <header className="masthead">
        <div className="shell masthead-inner">
          <Link to="/" className="brand" aria-label={meta.siteName}>
            <span>{meta.author}</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
              Home
            </Link>
            <Link to="/work-with-me" activeProps={{ className: "is-active" }}>
              Work With Me
            </Link>
            <Link to="/portfolio" activeProps={{ className: "is-active" }}>
              Portfolio
            </Link>
            <Link to="/" hash="contact">
              Contact
            </Link>
          </nav>
          <div className="nav-meta" aria-hidden="true">
            <span className="nav-star">★</span>
          </div>
        </div>
      </header>
    </>
  );
}
