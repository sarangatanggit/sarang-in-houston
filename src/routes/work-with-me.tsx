import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import content from "@/content.json";

export const Route = createFileRoute("/work-with-me")({
  head: () => ({
    meta: [
      { title: content.capabilities.meta.title },
      { name: "description", content: content.capabilities.meta.description },
      { property: "og:title", content: content.capabilities.meta.title },
      { property: "og:description", content: content.capabilities.meta.description },
      { property: "og:url", content: "https://fourteen64studios.com/work-with-me" },
    ],
    links: [{ rel: "canonical", href: "https://fourteen64studios.com/work-with-me" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": content.capabilities.services.map((s) => ({
            "@type": "Service",
            name: s.title,
            serviceType: s.category,
            description: s.description,
            provider: {
              "@type": "Person",
              name: "Sarang Patel",
              url: "https://fourteen64studios.com/",
            },
            areaServed: "Worldwide",
            url: "https://fourteen64studios.com/work-with-me",
          })),
        }),
      },
    ],
  }),
  component: CapabilitiesPage,
});

function CapabilitiesPage() {
  useReveal();
  const c = content.capabilities;

  return (
    <div className="page page-tight">
      <Header />
      <main id="main-content">

      <section>
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">Work With Me</span>
            </div>
            <span className="byline">{c.services.length} Services</span>
          </div>
          <h1 className="h-display reveal">{c.headline}</h1>
          <p className="deck reveal" style={{ marginTop: 24 }}>{c.subhead}</p>
        </div>
      </section>

      <section>
        <div className="shell">
          {c.services.map((s) => (
            <div className="cap reveal" key={s.number}>
              <aside aria-label={s.title}>
                <div className="cap-num">{s.number}</div>
                <span className="kicker" style={{ marginTop: 12 }}>{s.category}</span>
                <h2 className="h3" style={{ marginTop: 12 }}>{s.title}</h2>
                <div className="vitals" style={{ marginTop: 18 }}>
                  <div className="row"><span className="k">Engagement</span><span>{s.engagement}</span></div>
                  <div className="row"><span className="k">Best for</span><span style={{ textAlign: "right" }}>{s.bestFor}</span></div>
                </div>
              </aside>
              <div>
                <h3 className="h2">{s.headline}</h3>
                <p className="body-lg" style={{ marginTop: 20 }}>{s.description}</p>
                <div className="cap-cols">
                  {s.helps.length > 0 && (
                    <div>
                      <span className="label-meta">I help teams</span>
                      <ul className="dash-list">
                        {s.helps.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    </div>
                  )}
                  {s.deliverables.length > 0 && (
                    <div>
                      <span className="label-meta">Deliverables</span>
                      <ul className="dash-list">
                        {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="shell">
        <div className="ornament" aria-hidden="true"><span className="star">★</span></div>
      </div>

      <section>
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">Operating Principle</span>
            </div>
          </div>
          <h2 className="h1 reveal">{c.closingPrinciple}</h2>
          <p className="body-lg reveal" style={{ marginTop: 24 }}>{c.closingBody}</p>
        </div>
      </section>

      <section>
        <div className="shell">
          <div className="reveal" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {c.closingCta.links.map((l) => {
              const ext = /^https?:/.test(l.url);
              const cls = l.style === "primary" ? "btn" : "btn-ghost";
              return ext ? (
                <a key={l.label} href={l.url} className={cls} target="_blank" rel="noreferrer">
                  <span>{l.label}</span><span aria-hidden="true">→</span>
                </a>
              ) : (
                <Link key={l.label} to={l.url} className={cls}>
                  <span>{l.label}</span><span aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
