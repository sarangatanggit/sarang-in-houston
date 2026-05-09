import { Link } from "@tanstack/react-router";
import { Clock } from "./Clock";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="shell">
        <div className="row">
          <div className="big reveal">
            Operator-minded
            <br />
            product leadership.
          </div>
          <div className="col reveal">
            <strong>Site</strong>
            <Link to="/">home</Link>
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/labs">Labs</Link>
            <Link to="/" hash="contact">
              Contact
            </Link>
          </div>
          <div className="col reveal">
            <strong>Elsewhere</strong>
            <a href="https://www.linkedin.com/in/sarangpatel1/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://book.vimcal.com/p/sarangpatel/30mins" target="_blank" rel="noreferrer">
              Book a call ↗
            </a>
            <a href="mailto:sarang@1464studios.com">Email ↗</a>
          </div>
          <div className="col reveal">
            <strong>Studio</strong>
            <span>Houston, TX</span>
            <span>Central Time</span>
            <span>Est. 2024</span>
          </div>
        </div>
        <div className="colophon">
          <span>© 2026 Fourteen64 Studios</span>
          <span>Set in Inter Tight &amp; JetBrains Mono</span>
          <span>
            v 1.0.0 · <Clock />
          </span>
        </div>
      </div>
    </footer>
  );
}
