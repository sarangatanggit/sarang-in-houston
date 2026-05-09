import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";
import headshot from "@/assets/sarang-headshot.webp";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="portfolio">
      <Header />

      {/* HERO */}
      <section id="hero">
        <div className="shell">
          <div className="g-12" style={{ rowGap: 56 }}>
            <div style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow reveal">
                <span className="num">N°&nbsp;001</span>
                <span className="bar"></span>
                <span>Sarang Patel · Fourteen64 Studios · Product, AI, Operations</span>
              </div>
            </div>

            <div className="reveal" style={{ gridColumn: "1 / span 11", marginTop: "clamp(28px, 4vw, 56px)" }}>
              <div className="hero-byline mono">
                <span className="muted-tone">/ By</span>
                <span>Sarang Patel</span>
              </div>
              <h1 className="display-xl" style={{ marginTop: 18 }}>
                Build AI-native
                <br />
                products, systems
                <br />
                and workflows that
                <br />
                move <em className="serif">faster.</em>
              </h1>
            </div>

            <div className="reveal" style={{ gridColumn: "1 / span 4", marginTop: 64 }}>
              <div className="mono muted-tone" style={{ marginBottom: 16 }}>
                / Practice
              </div>
              <p className="lede">
                Product leadership for startups and growth-stage teams making the shift from
                traditional software to AI-powered experiences.
              </p>
            </div>

            <div className="reveal" style={{ gridColumn: "6 / span 5", marginTop: 64 }}>
              <div className="mono muted-tone" style={{ marginBottom: 16 }}>
                / Approach
              </div>
              <p className="body-lg">
                I help founders and teams find high-leverage opportunities across product,
                operations, and AI enablement, from workflow automation and internal tooling to
                customer-facing AI experiences.
              </p>
              <p className="body-lg" style={{ marginTop: 18 }}>
                Twelve plus years leading products at startups and scaling organizations. I
                specialize in turning ambiguity into practical execution.
              </p>
            </div>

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
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <Link to="/labs" className="btn-ghost">
                <span>Explore AI experiments</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/capabilities" className="btn-ghost">
                <span>See how I work</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CREDIBILITY STRIP */}
      <div className="creds-strip" style={{ marginTop: "clamp(56px, 8vw, 112px)" }}>
        <div className="shell">
          <div className="creds-inner">
            <span className="mono muted-tone">/ Selected experience</span>
            <ul className="creds-list" aria-label="Companies">
              <li>CSID</li>
              <li>Experian</li>
              <li>Hello Alice</li>
              <li>Fintech</li>
              <li>B2B SaaS</li>
              <li>Consumer</li>
            </ul>
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true" style={{ marginTop: "clamp(40px, 6vw, 96px)" }}>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              Ship faster<i className="dot"></i>Reduce operational drag<i className="dot"></i>
              Prototype AI-enabled products<i className="dot"></i>Improve customer workflows
              <i className="dot"></i>Align product strategy with business outcomes
              <i className="dot"></i>
            </span>
          ))}
        </div>
      </div>

      {/* WHAT I DO */}
      <section id="what">
        <div className="shell">
          <div className="section-head">
            <div className="label reveal">
              <div className="eyebrow">
                <span className="num">N°&nbsp;002</span>
                <span className="bar"></span>
                <span>What I do</span>
              </div>
            </div>
            <div className="title reveal">
              <h2 className="display-lg">AI-forward product leadership for modern teams.</h2>
            </div>
          </div>

          <div className="g-12" style={{ rowGap: 48 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 4" }}>
              <div className="mono muted-tone" style={{ marginBottom: 18 }}>
                / Focus areas
              </div>
              <ul className="focus-list">
                <li>AI-assisted workflows</li>
                <li>Internal tooling</li>
                <li>Product strategy</li>
                <li>Onboarding optimization</li>
                <li>Operational systems</li>
                <li>Rapid prototyping</li>
                <li>Experimentation frameworks</li>
                <li>Customer experience modernization</li>
              </ul>
            </div>

            <div className="reveal" style={{ gridColumn: "5 / span 7" }}>
              <p className="body-lg">
                The companies that win in the next decade won't simply{" "}
                <span style={{ color: "var(--muted-tone)" }}>"use AI."</span> They'll redesign how
                decisions get made, how teams operate, how software gets built, and how customers
                experience value.
              </p>
              <p className="body-lg" style={{ marginTop: 24 }}>
                I work with startups and operators to find where AI creates real leverage, not
                noise.
              </p>
              <div style={{ marginTop: 32 }}>
                <Link to="/capabilities" className="link-arrow">
                  View capabilities <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BACKGROUND / ABOUT */}
      <section id="background">
        <div className="shell">
          <div className="section-head">
            <div className="label reveal">
              <div className="eyebrow">
                <span className="num">N°&nbsp;003</span>
                <span className="bar"></span>
                <span>Background</span>
              </div>
            </div>
            <div className="title reveal">
              <h2 className="display-lg">
                Twelve years in
                <br />
                the messy middle.
              </h2>
            </div>
          </div>

          <div className="g-12" style={{ rowGap: 32 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 3" }}>
              <img
                src={headshot}
                alt="Sarang Patel, founder of Fourteen64 Studios"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: 4,
                  display: "block",
                  filter: "grayscale(100%)",
                }}
              />
              <div className="vitals" style={{ marginTop: 20 }}>
                <div className="vitals-row">
                  <span className="mono muted-tone">/ Name</span>
                  <span className="mono">Sarang Patel</span>
                </div>
                <div className="vitals-row">
                  <span className="mono muted-tone">/ Role</span>
                  <span className="mono">Founder · Operator</span>
                </div>
                <div className="vitals-row">
                  <span className="mono muted-tone">/ Based</span>
                  <span className="mono">Houston, TX</span>
                </div>
                <div className="vitals-row">
                  <span className="mono muted-tone">/ Tenure</span>
                  <span className="mono">12+ yrs</span>
                </div>
              </div>
            </div>
            <div className="reveal" style={{ gridColumn: "5 / span 7" }}>
              <p className="body-lg">
                I've spent the last 12+ years helping early and mid-stage companies navigate the
                messy middle by building products, leading teams, and standing up the operational
                backbone that helps businesses scale. My experience spans fintech, B2B SaaS, and
                consumer platforms, where I've led not just product but also operations and
                customer success. I like working where clarity matters, tradeoffs are real, and
                momentum beats perfection.
              </p>
              <p className="body-lg" style={{ marginTop: 24 }}>
                As an early product hire, I've driven everything from product discovery to platform
                rebuilds and GTM. At CSID, I helped scale features and services ahead of our
                acquisition by Experian. At Hello Alice, I defined product strategy through 60x
                user growth, combining data, empathy, and urgency to turn vision into execution.
              </p>
              <p className="body-lg" style={{ marginTop: 24 }}>
                Most recently, I've been operating at the intersection of product, payments, and
                operations to support evolving stakeholder needs that hold up under regulatory
                pressure. I'm often brought in to translate ambiguity ("we need to grow," "this
                isn't scaling") into concrete product bets, clearer systems, and measurable
                progress.
              </p>
              <p className="body-lg" style={{ marginTop: 24 }}>
                Lately, I've focused on and experimented with how AI can reshape product
                development and operations, not as a magic wand but as a real tool for speed,
                insight, and leverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LABS PREVIEW */}
      <section id="labs-preview">
        <div className="shell">
          <div className="section-head">
            <div className="label reveal">
              <div className="eyebrow">
                <span className="num">N°&nbsp;004</span>
                <span className="bar"></span>
                <span>Labs</span>
              </div>
            </div>
            <div className="title reveal">
              <h2 className="display-lg">
                Applied AI experiments
                <br />
                and product systems.
              </h2>
            </div>
          </div>

          <div className="g-12" style={{ rowGap: 24 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 3" }}>
              <div className="stat-block">
                <div className="stat-num">03</div>
                <div className="mono muted-tone">/ Featured experiments</div>
              </div>
            </div>
            <div className="reveal" style={{ gridColumn: "5 / span 7" }}>
              <p className="body-lg">
                Rapid prototypes, workflow experiments, internal tooling concepts, and AI-assisted
                product systems built to solve real business problems.
              </p>
              <p className="mono muted-tone" style={{ marginTop: 18 }}>
                / Not trend-chasing. Practical implementation.
              </p>
            </div>

            <div
              className="reveal"
              style={{ gridColumn: "1 / span 12", marginTop: "clamp(40px, 5vw, 64px)" }}
            >
              <div className="lab-grid">
                {[
                  {
                    p: "a",
                    id: "L-001 · 2025-08",
                    tag: "Internal Copilot",
                    title: "Sales enablement agent for a B2B fintech.",
                  },
                  {
                    p: "b",
                    id: "L-002 · 2025-09",
                    tag: "Workflow",
                    title: "Doc-aware research synthesis pipeline.",
                  },
                  {
                    p: "c",
                    id: "L-003 · 2025-11",
                    tag: "Onboarding",
                    title: "AI-assisted onboarding for grants platform.",
                  },
                ].map((c) => (
                  <Link key={c.id} to="/labs" className="lab-card">
                    <div className="lab-thumb" data-pattern={c.p}></div>
                    <div className="lab-meta">
                      <span className="mono muted-tone">{c.id}</span>
                      <span className="mono">{c.tag}</span>
                    </div>
                    <div className="lab-title">{c.title}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="reveal" style={{ gridColumn: "1 / span 12", marginTop: 16 }}>
              <Link to="/labs" className="link-arrow">
                View all experiments <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="shell">
          <div className="g-12">
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">N°&nbsp;005</span>
                <span className="bar"></span>
                <span>Engage</span>
              </div>
            </div>
            <h2
              className="display-lg reveal"
              style={{ gridColumn: "1 / span 11", marginTop: 32 }}
            >
              Looking to modernize how your team builds and operates?
            </h2>
            <div className="reveal" style={{ gridColumn: "1 / span 6", marginTop: 48 }}>
              <p className="body-lg">
                Whether you're exploring AI adoption, refining product strategy, or improving
                operational leverage, I help teams move from ideas to execution quickly.
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
                <a className="btn" href="mailto:sarang@1464studios.com">
                  <span>Let's talk</span>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <Link to="/capabilities" className="btn-ghost">
                  <span>Capabilities</span>
                </Link>
              </div>
            </div>
            <div className="reveal" style={{ gridColumn: "8 / span 5", marginTop: 48 }}>
              <div className="contact-card">
                <div className="mono muted-tone">/ Direct</div>
                <a className="contact-line" href="mailto:sarang@1464studios.com">
                  sarang@1464studios.com
                </a>
                <div className="rule" style={{ margin: "18px 0" }}></div>
                <div className="mono muted-tone">/ Booking</div>
                <a
                  className="contact-line"
                  href="https://book.vimcal.com/p/sarangpatel/30mins"
                  target="_blank"
                  rel="noreferrer"
                >
                  book.vimcal.com/p/sarangpatel
                </a>
                <div className="rule" style={{ margin: "18px 0" }}></div>
                <div className="mono muted-tone">/ Elsewhere</div>
                <a
                  className="contact-line"
                  href="https://www.linkedin.com/in/sarangpatel1/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/sarangpatel1
                </a>
                <div className="rule" style={{ margin: "18px 0" }}></div>
                <div className="mono muted-tone">/ Response time</div>
                <div className="contact-line">Within 24 hours, weekdays.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
