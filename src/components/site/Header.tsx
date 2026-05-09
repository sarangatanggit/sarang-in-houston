import { Link } from "@tanstack/react-router";
import { Clock } from "./Clock";

export function Header() {
  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <Link to="/" className="brand" aria-label="Fourteen64 Studios">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>Fourteen64&nbsp;Studios</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
            home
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
        </nav>
        <div className="meta-right">
          <span className="status-dot">Available · Q3</span>
          <Clock />
        </div>
      </div>
    </header>
  );
}
