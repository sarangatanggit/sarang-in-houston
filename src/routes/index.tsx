import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import content from "@/content.json";

export const Route = createFileRoute("/")({
  component: Index,
});

function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span className="star">★</span>
    </div>
  );
}

function CTA({ label, url, style }: { label: string; url: string; style: string }) {
  const cls = style === "primary" ? "btn" : "btn-ghost";
  const external = /^https?:/.test(url);
  if (external) {
    return (
      <a href={url} className={cls} target="_blank" rel="noreferrer">
        <span>{label}</span><span aria-hidden="true">→</span>
      </a>
    );
  }
  return (
    <Link to={url} className={cls}>
      <span>{label}</span><span aria-hidden="true">→</span>
    </Link>
  );
}

function Index() {
  useReveal();
  const { meta, hero, experience, focus, about, labs, contact } = content;

  return (
    <div className="page">
      <Header />

      {/* HERO */}
      <section id="hero">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 001</span>
              <span className="kicker">Front Page</span>
            </div>
            <span className="byline">By {meta.author} · {meta.location}</span>
          </div>

          <div className="hero-grid">
            <div className="hero-headline reveal">
              <p className="label-meta" style={{ marginBottom: 16 }}>{hero.eyebrow}</p>
              <h1 className="h-display">{hero.headline}</h1>
            </div>

            <div className="hero-meta reveal">
              <span className="kicker">Practice</span>
              <p className="deck" style={{ marginTop: 14 }}>{hero.practiceBlurb}</p>
            </div>
            <div className="hero-deck reveal">
              <span className="kicker">Approach</span>
              <p className="body-lg" style={{ marginTop: 14 }}>{hero.approachBlurb}</p>
            </div>

            <div className="hero-ctas reveal">
              {hero.ctas.map((c) => (
                <CTA key={c.label} label={c.label} url={c.url} style={c.style} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <div className="creds-strip">
        <div className="shell">
          <div className="creds-inner">
            <span className="kicker">Selected Experience</span>
            <ul aria-label="Companies">
              {experience.companies.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k} style={{ display: "inline-flex", gap: 40 }}>
              {hero.ticker.map((t, i) => (
                <span key={`${k}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 40 }}>
                  {t}<span className="star">★</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* FOCUS */}
      <section id="focus">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 002</span>
              <span className="kicker">What I Do</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "16ch" }}>{focus.headline}</h2>

          <div className="article-grid" style={{ marginTop: 40 }}>
            <div className="reveal">
              <span className="label-meta">Focus areas</span>
              <ul className="focus-list" style={{ marginTop: 14 }}>
                {focus.areas.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div className="reveal">
              <p className="body-lg">{focus.philosophy}</p>
              <div style={{ marginTop: 28 }}>
                <Link to="/capabilities" className="link-arrow">
                  View capabilities <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="shell"><Ornament /></div>

      {/* ABOUT */}
      <section id="about">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 003</span>
              <span className="kicker">Background</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "18ch" }}>{about.headline}</h2>

          <div className="article-grid" style={{ marginTop: 40 }}>
            <div className="reveal">
              <div className="vitals">
                <div className="row"><span className="k">Name</span><span>{about.name}</span></div>
                <div className="row"><span className="k">Role</span><span>{about.role}</span></div>
                <div className="row"><span className="k">Based</span><span>{about.location}</span></div>
                <div className="row"><span className="k">Tenure</span><span>{about.tenure}</span></div>
              </div>
            </div>
            <div className="reveal">
              {about.bio.split("\n\n").map((p, i) => (
                <p key={i} className="body-lg" style={{ marginBottom: 18 }}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="shell"><Ornament /></div>

      {/* LABS PREVIEW */}
      <section id="labs-preview">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 004</span>
              <span className="kicker">Labs</span>
            </div>
            <Link to="/labs" className="link-arrow">View all <span aria-hidden="true">→</span></Link>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "20ch" }}>{labs.headline}</h2>
          <p className="deck reveal" style={{ marginTop: 18, maxWidth: "60ch" }}>{labs.description}</p>

          <div className="cards-grid reveal" style={{ marginTop: 40 }}>
            {labs.experiments.map((x, i) => (
              <Link key={x.id} to="/labs" className={`card ${i === 0 ? "featured" : ""}`}>
                <div className="meta">
                  <span>{x.id} · {x.date}</span>
                  <span style={{ color: "var(--press)" }}>{x.status}</span>
                </div>
                <span className="kicker" style={{ alignSelf: "flex-start" }}>{x.category}</span>
                <div className="title">{x.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="shell"><Ornament /></div>

      {/* CONTACT */}
      <section id="contact">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 005</span>
              <span className="kicker">Engage</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "20ch" }}>{contact.headline}</h2>

          <div className="article-grid" style={{ marginTop: 40 }}>
            <div className="reveal">
              <p className="body-lg">{contact.subhead}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                <a className="btn" href={`mailto:${meta.email}`}>
                  <span>Let's talk</span><span aria-hidden="true">→</span>
                </a>
                <Link to="/capabilities" className="btn-ghost">
                  <span>Capabilities</span><span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="reveal">
              <div className="contact-card">
                <div className="row">
                  <span className="k">Direct</span>
                  <a className="v" href={`mailto:${meta.email}`}>{meta.email}</a>
                </div>
                <div className="row">
                  <span className="k">Booking</span>
                  <a className="v" href={meta.bookingUrl} target="_blank" rel="noreferrer">vimcal ↗</a>
                </div>
                <div className="row">
                  <span className="k">LinkedIn</span>
                  <a className="v" href={meta.linkedinUrl} target="_blank" rel="noreferrer">/in/sarangpatel1 ↗</a>
                </div>
                <div className="row">
                  <span className="k">Response</span>
                  <span className="v">{contact.responseTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
