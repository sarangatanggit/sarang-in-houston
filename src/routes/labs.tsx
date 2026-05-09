import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/labs")({
  head: () => ({
    meta: [
      { title: "Labs | Fourteen64 Studios" },
      {
        name: "description",
        content: "Selected case studies and side projects. Applied AI work and weekend experiments.",
      },
      { property: "og:title", content: "Labs | Fourteen64 Studios" },
      {
        property: "og:description",
        content: "Three professional case studies and a few side projects.",
      },
    ],
  }),
  component: LabsPage,
});

type Case = {
  num: string;
  id: string;
  date: string;
  client: string;
  status: { label: string; warm?: boolean };
  pattern: "a" | "b" | "c";
  thumbTag: string;
  title: string;
  role: string;
  team: string;
  stack: string;
  problem: string;
  approach: string;
  outcome: string;
  inputs: string[];
  decisionLogic: string[];
  outputs: string[];
  integrations: string[];
  stats: { num: string; label: string }[];
};

const cases: Case[] = [
  {
    num: "01",
    id: "CASE-001",
    date: "2025",
    client: "Internal · Fourteen64 Studios",
    status: { label: "Shipped" },
    pattern: "a",
    thumbTag: "PLACEHOLDER · CASE_01_RUNBOOKS",
    title: "An AI runbook generator that turned tribal Loom walkthroughs into searchable Notion docs.",
    role: "PM, team lead, and builder of the agent workflow",
    team: "Solo build, validated with new hires",
    stack: "Claude Code · Notion · GitHub · Loom",
    problem:
      "New hires were ramping on the product through ad hoc Loom recordings and scattered Notion pages. Critical context lived in one person's head, videos went stale fast, and existing docs explained what the product did but never why it worked that way.",
    approach:
      "I mapped the actual onboarding flow before automating anything, then built a Claude Code skill that ingests a Loom transcript, the relevant Notion pages, and the linked GitHub repo, and produces a structured runbook covering product behavior, decision rationale, and code references. The agent merges new context into existing docs instead of overwriting them.",
    outcome:
      "Onboarding repetition dropped by more than 80 percent. New hires self-serve answers from runbooks instead of pinging me on Slack, and decision rationale is now preserved alongside implementation details as durable institutional knowledge.",
    inputs: [
      "Loom transcript of a product walkthrough",
      "New and existing Notion documentation",
      "Source code from linked GitHub repo",
      "Reusable Claude Code knowledge transfer skill",
    ],
    decisionLogic: [
      "Extract product concepts, workflows, and decision rationale from the transcript",
      "Cross reference implementation details in the codebase",
      "Merge findings with existing documentation instead of duplicating it",
      "Generate runbooks that capture both what the product does and why",
    ],
    outputs: [
      "Step by step product runbooks in Notion",
      "Architecture and workflow explanations",
      "Operational notes with linked code references",
      "FAQ section seeded from real questions",
    ],
    integrations: ["Claude Code", "Notion", "Loom"],
    stats: [
      { num: "80%", label: "Reduction in onboarding repetition" },
      { num: "1", label: "Reusable skill" },
      { num: "3", label: "Systems integrated" },
      { num: "24/7", label: "Self-serve onboarding" },
    ],
  },
  {
    num: "02",
    id: "CASE-002",
    date: "2025",
    client: "Services client · multi-tenant billing",
    status: { label: "Shipped" },
    pattern: "b",
    thumbTag: "PLACEHOLDER · CASE_02_INVOICES",
    title: "A plain-language invoicing agent that replaced a Google Sheets ritual with a five-minute workflow.",
    role: "PM and builder, working directly with the operator generating invoices",
    team: "Solo build, deployed into a finance ops workflow",
    stack: "Claude Code · Google Sheets · YAML configs · GitHub",
    problem:
      "There was no dedicated invoicing platform, so each invoice was hand-built in Google Sheets. Every client had different formatting, naming conventions, banking details, and billing preferences, and those rules lived in informal notes. Urgent invoice requests interrupted other work and slowed cash collection.",
    approach:
      "I structured client preferences as a versioned YAML config in GitHub so they became a real source of truth, then built a Claude Code agent that takes a plain-language request, loads the right client profile, applies numbering and filename rules, populates banking and line items in the Sheets template, and prompts only when something is genuinely missing. New decisions are written back to the config.",
    outcome:
      "Invoice prep dropped from 30 to 60 minutes down to under 5. Account managers can now generate invoices without spreadsheet expertise, billing is consistent across clients, and faster delivery improved cash collection timing without buying a billing platform.",
    inputs: [
      "Plain-language request such as 'invoice ABC School for April services, $24,500'",
      "Historical invoice examples for tone and structure",
      "Google Sheets invoice template",
      "Per-client YAML config with banking, naming, and formatting rules",
    ],
    decisionLogic: [
      "Identify the client and load saved preferences",
      "Apply invoice numbering and filename conventions",
      "Populate banking, addresses, and billing contacts from config",
      "Structure line items per client formatting rules",
      "Prompt only for missing information, then persist new details to config",
    ],
    outputs: [
      "Completed invoice in Google Sheets",
      "PDF-ready export with the right filename and number",
      "Updated client configuration committed back to GitHub",
    ],
    integrations: ["Claude Code", "Google Sheets", "GitHub config repo", "PDF export"],
    stats: [
      { num: "−95%", label: "Reduction in invoice preparation time" },
      { num: "<1 min", label: "Per invoice" },
      { num: "$0", label: "New SaaS spend" },
      { num: "1", label: "Source of truth for billing rules" },
    ],
  },
  {
    num: "03",
    id: "CASE-003",
    date: "2025",
    client: "White-glove onboarding for a payouts platform",
    status: { label: "Shipped" },
    pattern: "c",
    thumbTag: "PLACEHOLDER · CASE_03_COMP",
    title: "An extraction agent that turned 100+ comp agreements into 3,000+ payout rows ready for import.",
    role: "PM and builder, partnered with the onboarding team",
    team: "Solo build, deployed into a client onboarding squad",
    stack: "Claude Cowork · Claude · GitHub · PDF, Word, Excel ingestion",
    problem:
      "White-glove onboarding required reviewing 100+ contracts, offer letters, and comp schedules per client and converting them into a strict import spreadsheet. The work was repetitive and error-prone, schedules varied wildly (one-time, monthly, custom dates, ad hoc bonuses), and slow prep delayed client go-live and first payouts.",
    approach:
      "I encoded the platform's import rules and payout-expansion logic so the agent could reason about them, then built a Claude Cowork agent that ingests a folder of mixed documents, extracts member and compensation details, expands recurring payments into one row per payout event, and flags ambiguous or conflicting data instead of guessing. Reviewers shifted from data entry to exception handling.",
    outcome:
      "Onboarding prep collapsed from multiple days to a few hours. Manual entry errors dropped sharply, time to first payout shortened, and the team's role moved up the value chain from typing to judgment on flagged exceptions.",
    inputs: [
      "Folder of comp documents (PDF, Word, Excel)",
      "Platform import template with strict schema",
      "Encoded rules for one-time, recurring, and ad hoc payouts",
      "Validation and formatting requirements",
    ],
    decisionLogic: [
      "Extract member details, compensation amounts, and payout terms",
      "Classify each payment as one-time, recurring, or ad hoc",
      "Expand recurring schedules into one row per payout event",
      "Flag missing, conflicting, or ambiguous data for human review",
      "Produce a platform-ready spreadsheet plus an exceptions report",
    ],
    outputs: [
      "Structured CSV/XLSX import file",
      "Exception report highlighting discrepancies",
      "Summary of assumptions requiring confirmation",
    ],
    integrations: ["Claude Cowork", "Claude", "GitHub", "Platform import pipeline"],
    stats: [
      { num: "Days → hours", label: "Onboarding prep" },
      { num: "3,000+", label: "Payout rows generated" },
      { num: "100+", label: "Docs per batch" },
      { num: "Exceptions", label: "New reviewer focus" },
    ],
  },
];

const sideProjects = [
  {
    side: "game1",
    id: "SIDE-001 · 2024",
    tag: "Game",
    title: "Glyph, a one-button typing roguelike.",
    body: '7-day jam build. ~12k plays. Surprisingly addictive given the only verb is "type."',
  },
  {
    side: "tool1",
    id: "SIDE-002 · 2024",
    tag: "Tool",
    title: "Loop, a tiny weekly review app.",
    body: "Five questions, one screen, no settings. I use it every Friday. ~600 weekly active.",
  },
  {
    side: "game2",
    id: "SIDE-003 · 2025",
    tag: "Game",
    title: "Subway, a NYC-themed daily puzzle.",
    body: "Wordle-shaped, but for stations. Plays nicely on a phone in transit.",
  },
  {
    side: "exp1",
    id: "SIDE-004 · 2025",
    tag: "AI · Toy",
    title: "Roomtone, ambient soundscapes from a prompt.",
    body: 'Type a vibe ("rainy bookstore, 3pm"), get a 30-min loop. People use it to focus. I use it to test prompts.',
  },
  {
    side: "game3",
    id: "SIDE-005 · 2025",
    tag: "Game",
    title: "Mover, physics sandbox for couches.",
    body: "Inspired by the worst day of moving I've ever had. Featured on a few indie game blogs.",
  },
  {
    side: "exp2",
    id: "SIDE-006 · 2026",
    tag: "Toy",
    title: "Type-Off, typography duel for two players.",
    body: "Pick a typeface, defend its honor. A silly thing that taught me a lot about real-time state sync.",
  },
];

function LabsPage() {
  useReveal();
  return (
    <div className="portfolio">
      <Header />

      <section>
        <div className="shell">
          <div className="g-12" style={{ rowGap: 40 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">N°&nbsp;003</span>
                <span className="bar"></span>
                <span>Labs · Case studies &amp; experiments</span>
              </div>
            </div>
            <h1 className="display-xl reveal" style={{ gridColumn: "1 / span 11", marginTop: 24 }}>
              Selected work,
              <br />
              shipped &amp; <em className="serif">in&nbsp;motion.</em>
            </h1>
            <p className="lede reveal" style={{ gridColumn: "6 / span 6", marginTop: 16 }}>
              Three professional case studies, plus a few side projects that exist mostly because they were fun to
              build.
            </p>
            <div
              className="reveal mono muted-tone"
              style={{
                gridColumn: "1 / span 12",
                marginTop: 12,
                display: "flex",
                gap: 24,
                flexWrap: "wrap",
              }}
            >
              <span>↳ Jump to:</span>
              <a className="jump" href="#case-studies">
                Case studies / 03
              </a>
              <a className="jump" href="#side-projects">
                Side projects / 06
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <div className="rule-thick"></div>
      </div>

      <section id="case-studies">
        <div className="shell">
          <div className="section-head">
            <div className="label reveal">
              <div className="eyebrow">
                <span className="num">/ Primary</span>
                <span className="bar"></span>
                <span>Case studies</span>
              </div>
            </div>
            <div className="title reveal">
              <h2 className="display-lg">
                Three engagements
                <br />
                worth pointing at.
              </h2>
            </div>
          </div>

          {cases.map((c, i) => (
            <div key={c.id}>
              <article className="case reveal" id={`case-${c.num}`}>
                <header className="case-head">
                  <div className="case-num">{c.num}</div>
                  <div className="case-meta-row">
                    <span className="mono">{c.id}</span>
                    <span className="mono muted-tone">{c.date}</span>
                    <span className="mono muted-tone">{c.client}</span>
                    <span className={`mono ${c.status.warm ? "pill-warm" : "pill"}`}>{c.status.label}</span>
                  </div>
                </header>

                <div className="case-body">
                  <div className="case-thumb" data-pattern={c.pattern} aria-hidden="true">
                    <span className="thumb-tag mono">{c.thumbTag}</span>
                    <span className="thumb-corner mono">16:9</span>
                  </div>

                  <h3 className="case-title">{c.title}</h3>

                  <div className="case-grid">
                    <div className="case-col">
                      <div className="mono muted-tone">/ Role</div>
                      <p className="case-body-text">{c.role}</p>
                    </div>
                    <div className="case-col">
                      <div className="mono muted-tone">/ Team</div>
                      <p className="case-body-text">{c.team}</p>
                    </div>
                    <div className="case-col">
                      <div className="mono muted-tone">/ Stack</div>
                      <p className="case-body-text">{c.stack}</p>
                    </div>
                  </div>

                  <div className="case-grid case-grid-3">
                    <div>
                      <div className="mono muted-tone">/ Problem</div>
                      <p className="case-body-text">{c.problem}</p>
                    </div>
                    <div>
                      <div className="mono muted-tone">/ Approach</div>
                      <p className="case-body-text">{c.approach}</p>
                    </div>
                    <div>
                      <div className="mono muted-tone">/ Outcome</div>
                      <p className="case-body-text">{c.outcome}</p>
                    </div>
                  </div>

                  <div className="case-grid case-grid-3" style={{ marginTop: 32 }}>
                    <div>
                      <div className="mono muted-tone">/ Inputs</div>
                      <ul className="case-list">
                        {c.inputs.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="mono muted-tone">/ Decision logic</div>
                      <ol className="case-list case-list-num">
                        {c.decisionLogic.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <div className="mono muted-tone">/ Outputs</div>
                      <ul className="case-list">
                        {c.outputs.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ marginTop: 24 }}>
                    <div className="mono muted-tone">/ Integrations</div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        marginTop: 8,
                      }}
                    >
                      {c.integrations.map((x) => (
                        <span key={x} className="mono pill-soft">
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="case-stats">
                    {c.stats.map((s) => (
                      <div key={s.label} className="stat">
                        <div className="stat-num">{s.num}</div>
                        <div className="mono muted-tone">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {i < cases.length - 1 && <div className="rule" style={{ margin: "clamp(56px, 8vw, 96px) 0" }}></div>}
            </div>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: "clamp(80px, 10vw, 140px)", paddingBottom: 0 }}>
        <div className="shell">
          <div className="rule-thick"></div>
          <div className="g-12" style={{ marginTop: 40 }}>
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">/ Secondary</span>
                <span className="bar"></span>
                <span>Side projects · made for fun</span>
              </div>
            </div>
            <h2 className="display-md reveal" style={{ gridColumn: "1 / span 11", marginTop: 16 }}>
              Games &amp; consumer
              <br />
              experiments.
            </h2>
            <p className="body-lg reveal" style={{ gridColumn: "6 / span 6", marginTop: 16 }}>
              Things I build on weekends to stay sharp. Not client work, just curiosity, plus a soft spot for tiny
              browser games and weird tools.
            </p>
          </div>
        </div>
      </section>

      <section id="side-projects">
        <div className="shell">
          <div className="side-grid">
            {sideProjects.map((s) => (
              <a key={s.id} className="side-card reveal" href="#">
                <div className="side-thumb" data-side={s.side}>
                  <span className="thumb-tag mono">PLACEHOLDER</span>
                </div>
                <div className="side-meta">
                  <span className="mono muted-tone">{s.id}</span>
                  <span className="mono pill-soft">{s.tag}</span>
                </div>
                <h4 className="side-title">{s.title}</h4>
                <p className="side-body">{s.body}</p>
              </a>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: 56 }}>
            <p className="mono muted-tone">
              / More on GitHub. Most of these are open source and unmaintained on purpose.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="shell">
          <div className="g-12">
            <div className="reveal" style={{ gridColumn: "1 / span 12" }}>
              <div className="eyebrow">
                <span className="num">/ Note</span>
                <span className="bar"></span>
                <span>On the work</span>
              </div>
            </div>
            <p
              className="lede reveal"
              style={{
                gridColumn: "1 / span 11",
                marginTop: 24,
                maxWidth: "none",
              }}
            >
              Case studies are real engagements, anonymized where required. Side projects are real too. I just don't
              pretend they're strategy.
            </p>
            <div className="reveal" style={{ gridColumn: "1 / span 12", marginTop: 32 }}>
              <Link to="/" hash="contact" className="link-arrow">
                Talk about a project <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
