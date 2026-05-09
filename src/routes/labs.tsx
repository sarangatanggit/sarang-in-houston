import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import content from "@/content.json";

export const Route = createFileRoute("/labs")({
  head: () => ({
    meta: [
      { title: content.labsPage.meta.title },
      { name: "description", content: content.labsPage.meta.description },
      { property: "og:title", content: content.labsPage.meta.title },
      { property: "og:description", content: content.labsPage.meta.description },
    ],
  }),
  component: LabsPage,
});

function LabsPage() {
  useReveal();
  const lp = content.labsPage;

  return (
    <div className="page">
      <Header />

      <section>
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="section-num">N° 001</span>
              <span className="kicker">Labs</span>
            </div>
            <span className="byline">
              {lp.caseStudies.items.length} Case Studies · {lp.sideProjects.items.length} Side Projects
            </span>
          </div>
          <h1 className="h-display reveal">{lp.headline}</h1>
          <p className="deck reveal" style={{ marginTop: 24, maxWidth: "60ch" }}>{lp.subhead}</p>
        </div>
      </section>

      <div className="section-rule" />

      <section id="case-studies">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="kicker">{lp.caseStudies.sectionLabel}</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "20ch" }}>{lp.caseStudies.sectionHeadline}</h2>

          <div style={{ marginTop: 40 }}>
            {lp.caseStudies.items.map((cs, idx) => (
              <article className="case reveal" id={cs.id} key={cs.id}>
                <div className="case-meta-row">
                  <span className="pill">{cs.id}</span>
                  <span>{cs.year}</span>
                  <span style={{ color: "var(--slug)" }}>{cs.context}</span>
                  <span className="tag">{cs.status}</span>
                  <span className="kicker">{cs.category}</span>
                </div>

                <h3 className="h2" style={{ marginTop: 24, maxWidth: "32ch" }}>
                  {idx === 0 && <span style={{ color: "var(--press)" }}>★ </span>}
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

                <div style={{ marginTop: 24 }}>
                  <span className="label-meta">Integrations</span>
                  <div className="tag-row">
                    {cs.integrations.map((i) => <span key={i} className="tag">{i}</span>)}
                  </div>
                </div>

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

      <div className="shell"><div className="ornament"><span className="star">★</span></div></div>

      <section id="side-projects">
        <div className="shell">
          <div className="section-head reveal">
            <div className="left">
              <span className="kicker">{lp.sideProjects.sectionLabel}</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ maxWidth: "20ch" }}>{lp.sideProjects.sectionHeadline}</h2>
          <p className="deck reveal" style={{ marginTop: 18, maxWidth: "60ch" }}>{lp.sideProjects.description}</p>

          <div className="cards-grid reveal" style={{ marginTop: 40 }}>
            {lp.sideProjects.items.map((s) => (
              <a key={s.id} href={s.url} className="card">
                <div className="meta">
                  <span>{s.id} · {s.year}</span>
                </div>
                <span className="kicker" style={{ alignSelf: "flex-start" }}>{s.category}</span>
                <div className="title">{s.title}</div>
                <p className="body" style={{ color: "var(--slug)" }}>{s.description}</p>
              </a>
            ))}
          </div>
          <p className="label-meta reveal" style={{ marginTop: 32 }}>{lp.sideProjects.footer}</p>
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

      <Footer />
    </div>
  );
}
