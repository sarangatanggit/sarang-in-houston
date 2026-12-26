import type { Pattern } from "@/components/Sneaker";

export const site = {
  url: "https://fourteen64studios.com",
  name: "Sarang",
  fullName: "Sarang Patel",
  description:
    "Sarang is a product manager in Houston who builds AI helpers that do the paperwork, and check with a person before anything important happens.",
  bookingUrl: "https://book.vimcal.com/p/sarangpatel/30mins",
  linkedin: "https://www.linkedin.com/in/sarangpatel1/",
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  pattern: Pattern;
  /** Two facts for the shoebox label. */
  label: [string, string][];
  detail: {
    lead: string;
    before: string;
    built: string[];
    person: string;
    after: string;
    tools: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "invoices",
    pattern: "lines",
    label: [
      ["Before", "10 minutes"],
      ["Now", "Under 1"],
    ],
    title: "An invoice from one sentence",
    summary:
      "Someone types “Invoice Acme University for April, $24,500.” A finished invoice comes back in under a minute. It used to take ten.",
    detail: {
      lead: "A billing agent for a finance team that was building every invoice by hand.",
      before:
        "Every invoice was built by hand in Google Sheets. Each client had their own format, bank details and naming rules, and those rules lived in informal notes. An urgent request meant dropping other work, and slow invoices meant slow payments.",
      built: [
        "I wrote down every client’s billing rules first and stored them as versioned YAML files in GitHub, so there was one place to look.",
        "A Claude Code agent reads a plain-English request, loads that client’s file, and applies the right invoice number and file name.",
        "It fills in the team’s existing Google Sheets template and leaves it ready to export as a PDF.",
        "When someone confirms a new preference, the agent writes it back to the client’s file, so the next invoice needs fewer questions.",
      ],
      person:
        "If something is missing, the agent stops and asks. It doesn’t ask for anything it already has on file.",
      after:
        "Prep time fell by 95%, from about ten minutes to less than one. Account managers can make an invoice without knowing the spreadsheet, and the team didn’t have to buy a billing platform.",
      tools: ["Claude Code", "GitHub", "Google Sheets"],
    },
  },
  {
    slug: "contracts",
    pattern: "grid",
    label: [
      ["Before", "Days"],
      ["Now", "Hours"],
    ],
    title: "A stack of contracts, sorted",
    summary:
      "More than 100 contracts go in. One clean spreadsheet comes out, in hours instead of days. Anything unclear goes to a person.",
    detail: {
      lead: "A document agent that turns a folder of legal paperwork into a payment schedule.",
      before:
        "Bringing on a client meant reading 100 or more contracts, offer letters and pay schedules, then converting them into a strict import spreadsheet. Some payments were monthly, some were one-time, some had their own dates. It took days, and people waited longer for their first payment.",
      built: [
        "Before writing a prompt, I encoded the platform’s import format, its payment rules and its validation checks. A wrong rule here meant a wrong payment to a real person.",
        "The agent reads a mixed folder of PDF, Word and Excel files and pulls out names, amounts and terms.",
        "It sorts each payment as one-time, recurring or ad hoc, and expands recurring ones into a row per payment. A batch came to more than 1,200 rows.",
        "It hands back the import file, an exceptions report, and a list of the assumptions it made.",
      ],
      person:
        "Missing or conflicting details go on the exceptions report instead of being guessed. The team spends its time on those, and no longer on retyping.",
      after:
        "Days of prep became a few hours per client, with fewer errors and faster first payments. The same rules later shaped the platform’s self-service onboarding.",
      tools: ["Claude Cowork", "GitHub", "PDF, Word and Excel files"],
    },
  },
  {
    slug: "handbook",
    pattern: "sun",
    label: [
      ["Before", "Ask Sarang"],
      ["Now", "Look it up"],
    ],
    title: "A handbook that keeps itself current",
    summary:
      "Screen recordings and old notes become step-by-step guides. New hires find their own answers, and repeat training fell by more than 80%.",
    detail: {
      lead: "A documentation agent for the questions new hires keep asking.",
      before:
        "New people learned the product from one-off Loom videos and scattered Notion pages. The videos went stale fast, the pages said what the product did and never why, and the rest lived in one person’s head.",
      built: [
        "I started with the questions new hires were really asking, and where the existing pages let them down.",
        "A reusable Claude Code skill takes a Loom transcript, the related Notion pages and the linked code.",
        "It writes a step-by-step guide that covers how something works, why it was built that way, and where it lives in the code.",
        "New information is merged into the existing page, so nothing already written gets lost.",
      ],
      person:
        "Someone who knows the product still records the walkthrough and explains the reasoning. The agent does the writing up. I checked the guides with new hires.",
      after:
        "Repeat training dropped by more than 80%. New hires look things up themselves, and the reasons behind decisions stay put when people move on.",
      tools: ["Claude Code", "Notion", "Loom", "GitHub"],
    },
  },
];

export const steps = [
  { title: "At first", text: "It drafts. You check every one." },
  { title: "Once it’s earned it", text: "It does the work. You tap OK." },
  { title: "After that", text: "It handles the routine. You get the odd ones." },
];

export const sideProjects = [
  {
    name: "Word Ball",
    art: "ball",
    url: "https://wordball.vercel.app/",
    text: "A daily sports word puzzle.",
  },
  {
    name: "Thirteen",
    art: "cards",
    url: "https://ti-n-l-n-online.vercel.app/",
    text: "The Vietnamese card game Tiến\u00a0Lên.",
  },
  {
    name: "Harris County",
    art: "county",
    url: "https://harris-county.vercel.app/",
    text: "The county website, if it were built for the people who live here.",
  },
] as const;
