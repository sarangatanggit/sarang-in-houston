import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import content from "@/content.json";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: content.labsPage.meta.title },
      { name: "description", content: content.labsPage.meta.description },
      { property: "og:title", content: content.labsPage.meta.title },
      { property: "og:description", content: content.labsPage.meta.description },
      { property: "og:url", content: "https://fourteen64studios.com/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://fourteen64studios.com/portfolio" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: content.labsPage.meta.title,
          description: content.labsPage.meta.description,
          url: "https://fourteen64studios.com/portfolio",
          author: { "@type": "Person", name: "Sarang Patel", url: "https://fourteen64studios.com/" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: content.labsPage.caseStudies.items.map((cs, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "CreativeWork",
                name: cs.headline,
                about: cs.category,
                url: `https://fourteen64studios.com/portfolio#${cs.id}`,
                author: { "@type": "Person", name: "Sarang Patel" },
              },
            })),
          },
        }),
      },
    ],
  }),
  component: LabsPage,
});

function LabsPage() {
  useReveal();
  const lp = content.labsPage;

  return (
    <div className="page page-tight">
      <Header />
      <main id="main-content">

      <section>
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              
              <span className="kicker">Portfolio</span>
            </div>
            <span className="byline">
              {lp.caseStudies.items.length} Case Studies · {lp.sideProjects.items.length} Side Projects
            </span>
          </div>
          <h1 className="h-display reveal">{lp.headline}</h1>
          <p className="deck reveal" style={{ marginTop: 24, maxWidth: "64ch" }}>{lp.subhead}</p>
          <div className="reveal" style={{ marginTop: 24 }}>
            <p style={{ marginBottom: 8, color: "var(--slug)" }}>Check out my prompting style!</p>
            <a href="https://docs.google.com/document/d/141hQsNpy9ceyzp-MShtnkxprlsQYstWBY21ORtotSNM/edit?tab=t.0" className="link-arrow" target="_blank" rel="noopener noreferrer">
              Prompting tips doc <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="reveal" style={{ marginTop: 24 }}>
            <a href="#side-projects" className="link-arrow">
              Jump to side projects <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id="case-studies">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="kicker">{lp.caseStudies.sectionLabel}</span>
            </div>
          </div>
          <h2 className="h1 reveal">{lp.caseStudies.sectionHeadline}</h2>

          <div style={{ marginTop: 40 }}>
            {lp.caseStudies.items.map((cs, idx) => (
              <article className="case reveal" id={cs.id} key={cs.id}>
                <div className="case-meta-row">
                  <span className="pill">{cs.id}</span>
                  <span style={{ color: "var(--slug)" }}>{cs.context}</span>
                  <span className="kicker">{cs.category}</span>
                </div>

                <h3 className="h2" style={{ marginTop: 24 }}>
                  
                  {cs.headline}
                </h3>

                <div className="case-grid">
                  <div>
                    <span className="label-meta">Role</span>
                    <p className="body" style={{ marginTop: 6 }}>{cs.role}</p>
                  </div>
                  <div>
                    <span className="label-meta">Team</span>
                    <p className="body" style={{ marginTop: 6 }}>{cs.team}</p>
                  </div>
                  <div>
                    <span className="label-meta">Stack</span>
                    <div className="tag-row">
                      {cs.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                    </div>
                  </div>
                </div>

                <div className="case-grid">
                  <div>
                    <span className="label-meta">Problem</span>
                    <p className="body" style={{ marginTop: 6 }}>{cs.problem}</p>
                  </div>
                  <div>
                    <span className="label-meta">Approach</span>
                    <p className="body" style={{ marginTop: 6 }}>{cs.approach}</p>
                  </div>
                  <div>
                    <span className="label-meta">Outcome</span>
                    <p className="body" style={{ marginTop: 6 }}>{cs.outcome}</p>
                  </div>
                </div>

                <details className="case-details">
                  <summary className="case-details-summary">
                    <span className="case-details-toggle" aria-hidden="true">
                      <span className="case-details-icon-closed">+</span>
                      <span className="case-details-icon-open">−</span>
                    </span>
                    <span>More details</span>
                  </summary>
                  <div className="case-grid">
                    <div>
                      <span className="label-meta">Inputs</span>
                      <ul className="dash-list">{cs.inputs.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div>
                      <span className="label-meta">Decision logic</span>
                      <ul className="dash-list">{cs.decisionLogic.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div>
                      <span className="label-meta">Outputs</span>
                      <ul className="dash-list">{cs.outputs.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                  </div>
                </details>

                <div className="case-stats">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="stat-num">{m.value}</div>
                      <div className="stat-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="shell"><div className="ornament" aria-hidden="true"><span className="star">★</span></div></div>

      <section id="side-projects">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="kicker">{lp.sideProjects.sectionLabel}</span>
            </div>
          </div>
          <h2 className="h1 reveal">{lp.sideProjects.sectionHeadline}</h2>
          <p className="deck reveal" style={{ marginTop: 18, maxWidth: "60ch" }}>{lp.sideProjects.description}</p>

          <div className="cards-grid reveal" style={{ marginTop: 40 }}>
            {lp.sideProjects.items.map((s) => (
              <a key={s.title} href={s.url} className="card" target="_blank" rel="noopener noreferrer">
                <span className="kicker" style={{ alignSelf: "flex-start" }}>{s.category}</span>
                <div className="title">{s.title}</div>
                <p className="body">{s.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="kicker">Note</span>
            </div>
          </div>
          <p className="deck reveal" style={{ maxWidth: "60ch" }}>{lp.closingNote}</p>
          <div className="reveal" style={{ marginTop: 24 }}>
            <Link to="/" hash="contact" className="link-arrow">
              Talk about a project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
