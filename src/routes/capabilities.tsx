import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities | Fourteen64 Studios" },
      {
        name: "description",
        content:
          "Four ways I work with operators: fractional product leadership, AI workflow consulting, rapid prototyping, and strategy advisory.",
      },
      { property: "og:title", content: "Capabilities | Fourteen64 Studios" },
      {
        property: "og:description",
        content: "Four engagements scoped around real leverage, not hours billed.",
      },
    ],
  }),
  component: CapabilitiesPage,
});

type Cap = {
  num: string;
  service: string;
  engagement: string;
  bestFor: string;
  title: string;
  body: string;
  colA: { label: string; items: string[] };
  colB: { label: string; items: string[] };
};

const caps: Cap[] = [
  {
    num: "01",
    service: "Fractional Product Leadership",
    engagement: "3 to 6 months, embedded",
    bestFor: "Pre-Series B, 5 to 25 person teams",
    title: "Senior strategic execution without hiring a full-time product executive.",
    body: "Embedded product leadership for startups that need to ship with conviction. I work alongside founders and engineering leaders to set direction, raise the bar on delivery, and modernize how the team operates day to day.",
    colA: {
      label: "/ I help teams",
      items: [
        "Define roadmaps",
        "Prioritize opportunities",
        "Improve delivery velocity",
        "Align stakeholders",
        "Establish product operations",
        "Modernize workflows using AI tooling",
      ],
    },
    colB: {
      label: "/ Deliverables",
      items: [
        "Product strategy",
        "Sprint and process optimization",
        "AI workflow audits",
        "Product discovery",
        "KPI alignment",
        "Team operating cadence",
      ],
    },
  },
  {
    num: "02",
    service: "AI Workflow & Operations Consulting",
    engagement: "4 to 10 weeks, sprint format",
    bestFor: "Ops-heavy SaaS, CX teams, internal platforms",
    title: "Most companies are layering AI onto broken workflows. I help redesign the workflow first.",
    body: "We map the operational system from the ground up: where humans add judgment, where software belongs, where automation creates leverage. Then we introduce practical AI in the seams. The goal is not replacing people. The goal is reducing friction and increasing leverage.",
    colA: {
      label: "/ Example areas",
      items: [
        "Internal AI copilots",
        "Documentation systems",
        "Knowledge management",
        "Customer support workflows",
      ],
    },
    colB: {
      label: " ",
      items: [
        "Sales enablement",
        "Product operations",
        "Research synthesis",
        "Automation opportunities",
      ],
    },
  },
  {
    num: "03",
    service: "Rapid AI Prototyping",
    engagement: "1 to 4 weeks, per concept",
    bestFor: "Founders and PMs validating new directions",
    title: "From idea to working proof-of-concept in days instead of months.",
    body: "Using modern AI tooling, no-code systems, and lightweight engineering workflows, I help teams validate concepts quickly before committing significant resources. The output is something you can put in front of real users, not a slide deck.",
    colA: {
      label: "/ Examples",
      items: ["AI-enabled product concepts", "MVP workflows", "Internal tools", "Agent experiments"],
    },
    colB: {
      label: " ",
      items: [
        "Prompt systems",
        "UX prototypes",
        "AI-assisted onboarding",
        "Recommendation systems",
      ],
    },
  },
  {
    num: "04",
    service: "Product Strategy & Advisory",
    engagement: "Monthly, ongoing retainer",
    bestFor: "Founders and CPOs navigating ambiguity",
    title: "A pragmatic operator perspective grounded in execution, not just frameworks.",
    body: "For founders and executives navigating product ambiguity, organizational scaling, or platform evolution. We work through real decisions, not abstract slides. The kind of conversations that shape what your team ships next quarter.",
    colA: {
      label: "/ Topics",
      items: ["Product-market fit", "Prioritization", "Team structure", "Product operations"],
    },
    colB: {
      label: " ",
      items: [
        "User onboarding",
        "Platform strategy",
        "AI adoption planning",
        "Cross-functional alignment",
      ],
    },
  },
];

function CapabilitiesPage() {
  useReveal();
  return (
    <div className="portfolio">
      <Header />

      <section>
        <div className="shell">
          <div className="g-12" style={{ rowGap: 40 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">N°&nbsp;002</span>
                <span className="bar"></span>
                <span>Capabilities · 04 services</span>
              </div>
            </div>
            <h1
              className="display-xl reveal"
              style={{ gridColumn: "1 / span 11", marginTop: 24 }}
            >
              Four ways
              <br />I work with
              <br />
              operators.
            </h1>
            <p className="lede reveal" style={{ gridColumn: "6 / span 6", marginTop: 16 }}>
              From embedded product leadership to rapid AI prototyping. Engagements scoped around
              real leverage, not hours billed.
            </p>
          </div>
        </div>
      </section>

      <div className="shell">
        <div className="rule"></div>
      </div>

      {caps.map((c, i) => (
        <div key={c.num}>
          <section className="cap">
            <div className="shell">
              <div className="cap-grid">
                <aside className="cap-side reveal">
                  <div className="cap-num">{c.num}</div>
                  <div className="mono muted-tone">/ Service</div>
                  <div className="cap-tag">{c.service}</div>
                  <div className="rule" style={{ margin: "24px 0" }}></div>
                  <div className="mono muted-tone">/ Engagement</div>
                  <div className="cap-engagement">{c.engagement}</div>
                  <div className="mono muted-tone" style={{ marginTop: 18 }}>
                    / Best for
                  </div>
                  <div className="cap-engagement">{c.bestFor}</div>
                </aside>
                <div className="cap-main">
                  <h2 className="display-md reveal">{c.title}</h2>
                  <p className="body-lg reveal" style={{ marginTop: 28 }}>
                    {c.body}
                  </p>
                  <div className="cap-cols reveal">
                    {[c.colA, c.colB].map((col, idx) => (
                      <div key={idx}>
                        <div className="mono muted-tone">{col.label}</div>
                        <ul className="dash-list">
                          {col.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
          {i < caps.length - 1 && (
            <div className="shell">
              <div className="rule"></div>
            </div>
          )}
        </div>
      ))}

      <section>
        <div className="shell">
          <div className="g-12">
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">N°&nbsp;005</span>
                <span className="bar"></span>
                <span>Operating principle</span>
              </div>
            </div>
            <h2
              className="display-lg reveal"
              style={{ gridColumn: "1 / span 11", marginTop: 32 }}
            >
              Technology is only useful if it improves <em className="serif">decisions</em> and{" "}
              <em className="serif">execution.</em>
            </h2>
            <p className="body-lg reveal" style={{ gridColumn: "6 / span 6", marginTop: 32 }}>
              AI accelerates teams, but only when paired with strong systems, thoughtful strategy,
              and disciplined execution. The future belongs to organizations that learn faster,
              iterate faster, and reduce unnecessary complexity.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="shell">
          <div className="g-12">
            <h2 className="display-lg reveal" style={{ gridColumn: "1 / span 12" }}>
              Where would AI create the most leverage on your team?
            </h2>
            <div
              className="reveal"
              style={{
                gridColumn: "1 / span 12",
                marginTop: 32,
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://book.vimcal.com/p/sarangpatel/30mins"
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                <span>Book a strategy call</span>
                <span className="arrow">→</span>
              </a>
              <Link to="/labs" className="btn-ghost">
                <span>See the labs</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
