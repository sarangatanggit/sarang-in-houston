import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import content from "@/content.json";
import sarangHeadshot from "@/assets/sarang-headshot.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://fourteen64studios.com/" },
    ],
    links: [{ rel: "canonical", href: "https://fourteen64studios.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sarang Patel",
          jobTitle: "Product Leader & Builder",
          url: "https://fourteen64studios.com/",
          email: "mailto:sarang@fourteen64studios.com",
          address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
          sameAs: ["https://www.linkedin.com/in/sarangpatel1/"],
          worksFor: {
            "@type": "Organization",
            name: "Fourteen64 Studios",
            url: "https://fourteen64studios.com/",
          },
        }),
      },
    ],
  }),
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
  const { meta, hero, experience, focus, about, labs, labsPage, contact } = content;

  return (
    <div className="page page-tight">
      <Header />
      <main id="main-content">

      {/* HERO */}
      <section id="hero">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">Front Page</span>
            </div>
            <span className="byline">Based in Texas</span>
          </div>

          <div className="hero-grid">
            <div className="hero-headline reveal">
              <p className="label-meta" style={{ marginBottom: 16 }}>{hero.eyebrow}</p>
              <h1 className="h-display">{hero.headline}</h1>
            </div>

            <div className="hero-meta reveal">
              <span className="kicker">Practice</span>
              <p className="body-lg" style={{ marginTop: 14 }}>{hero.practiceBlurb}</p>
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
            <span className="kicker">Experience</span>
            <ul aria-label="Companies">
              {experience.companies.map((c) => (
                <li key={c.name}>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                  ) : (
                    c.name
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* FOCUS */}
      <section id="focus">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">What I Do</span>
            </div>
          </div>
          <h2 className="h1 reveal">{focus.headline}</h2>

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
                <Link to="/work-with-me" className="link-arrow">
                  View services <span aria-hidden="true">→</span>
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
              
              <span className="kicker">Background</span>
            </div>
          </div>
          <h2 className="h1 reveal">{about.headline}</h2>

          <div className="article-grid" style={{ marginTop: 40 }}>
            <div className="reveal">
              <img
                src={sarangHeadshot}
                alt={`Portrait of ${about.name}`}
                width={999}
                height={1001}
                style={{ width: "100%", height: "auto", aspectRatio: "999 / 1001", borderRadius: 4, marginBottom: 24, display: "block" }}
                loading="lazy"
              />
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

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <span key={k} style={{ display: "inline-flex", gap: 40 }}>
                {hero.ticker.map((t, i) => (
                  <span key={`${k}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 40 }}>
                    {t}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="shell"><Ornament /></div>

      {/* LABS PREVIEW */}
      <section id="labs-preview">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">Projects</span>
            </div>
            <Link to="/portfolio" className="link-arrow">View all <span aria-hidden="true">→</span></Link>
          </div>
          <h2 className="h1 reveal">{labs.headline}</h2>
          <p className="deck reveal" style={{ marginTop: 18, maxWidth: "60ch" }}>{labs.description}</p>

          <div className="cards-grid reveal" style={{ marginTop: 40 }}>
            {labsPage.caseStudies.items.map((cs, i) => (
              <Link key={cs.id} to="/portfolio" hash={cs.id} className="card">
                <div className="meta">
                  <span>{cs.id}</span>
                </div>
                <span className="kicker" style={{ alignSelf: "flex-start" }}>{cs.category}</span>
                <div className="title">{cs.headline}</div>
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
              
              <span className="kicker">Engage</span>
            </div>
          </div>
          <h2 className="h1 reveal">{contact.headline}</h2>

          <div className="article-grid" style={{ marginTop: 40 }}>
            <div className="reveal">
              <p className="body-lg">{contact.subhead}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                <a className="btn" href={`mailto:${meta.email}`}>
                  <span>Let's talk</span><span aria-hidden="true">→</span>
                </a>
                <Link to="/work-with-me" className="btn-ghost">
                  <span>Work With Me</span><span aria-hidden="true">→</span>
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
                  <a className="v" href={meta.bookingUrl} target="_blank" rel="noreferrer">Book a call ↗</a>
                </div>
                <div className="row">
                  <span className="k">LinkedIn</span>
                  <a className="v" href={meta.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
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

      </main>
      <Footer />
    </div>
  );
}
