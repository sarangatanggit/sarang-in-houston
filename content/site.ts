import type { Art } from "@/components/Print";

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
  art: Art;
  /** Two facts for the wall label. */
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
    art: "receipt",
    label: [
      ["Before", "10 minutes"],
      ["Now", "Under 1"],
    ],
    title: "An invoice from one sentence",
    summary:
      "Someone types “Invoice Acme University for April, $24,500.” A finished invoice comes back in under a minute. It used to take ten.",
    detail: {
      lead: "A helper for a finance team that was making every invoice by hand.",
      before:
        "Someone filled in a spreadsheet for every invoice. Each client wanted it a different way, and those details lived in people’s notes. A rush request meant dropping everything else. And when invoices go out late, the money comes in late.",
      built: [
        "I started by writing down how each client likes to be billed, and put it all in one place.",
        "Now someone types a request the way they’d text a coworker. The helper looks up that client and works out the details, down to the invoice number.",
        "It fills in the same spreadsheet the team already used, ready to save as a PDF and send.",
        "When a client’s preferences change, it remembers, so the next invoice takes fewer questions.",
      ],
      person:
        "If something is missing, the helper stops and asks. It never asks for something it already knows.",
      after:
        "An invoice that took about ten minutes now takes less than one. Anyone on the team can make one, and the company didn’t have to buy new billing software.",
      tools: ["Claude Code", "GitHub", "Google Sheets"],
    },
  },
  {
    slug: "contracts",
    art: "stack",
    label: [
      ["Before", "Days"],
      ["Now", "Hours"],
    ],
    title: "A stack of contracts, sorted",
    summary:
      "More than 100 contracts go in. One clean spreadsheet comes out, in hours instead of days. Anything unclear goes to a person.",
    detail: {
      lead: "A helper that reads a pile of contracts and works out who gets paid, how much and when.",
      before:
        "Every new client arrived with 100 or more contracts, offer letters and pay schedules. Someone had to read them all and type the details into one spreadsheet, exactly right. Some people were paid monthly, some once, some on their own dates. It took days, and people waited longer for their first payment.",
      built: [
        "I wrote the rules down first: what a correct payment looks like, and what to double-check. A mistake here means a real person gets paid the wrong amount.",
        "The helper reads the whole folder, whether a file is a PDF, a Word document or a spreadsheet. It pulls out the names, amounts and terms.",
        "It turns each contract into a list of payments with dates. One batch came to more than 1,200 payments.",
        "It hands back the finished spreadsheet, a list of anything that looked off, and a note of every assumption it made.",
      ],
      person:
        "When a detail is missing or two papers disagree, the helper doesn’t guess. It puts the question on a list for a person. The team spends its time on those, not on typing.",
      after:
        "Days of work became a few hours for each client, with fewer mistakes and faster first payments. The same rules later helped clients get set up on their own.",
      tools: ["Claude Cowork", "GitHub", "PDF, Word and Excel files"],
    },
  },
  {
    slug: "handbook",
    art: "book",
    label: [
      ["Before", "Ask Sarang"],
      ["Now", "Look it up"],
    ],
    title: "A handbook that keeps itself current",
    summary:
      "Screen recordings and old notes become step-by-step guides. New hires find their own answers, and repeat training fell by more than 80%.",
    detail: {
      lead: "A helper that writes the how-to guides nobody has time to write.",
      before:
        "New people learned the job from old videos and scattered notes. The videos went out of date fast. The notes said what to do but never why. Everything else was in one person’s head.",
      built: [
        "I started with the questions new hires were really asking, and where the old notes let them down.",
        "Someone who knows the job records their screen and talks it through, once.",
        "The helper takes that recording, along with the existing notes and the product itself, and writes a step-by-step guide. It covers how something works and why it’s done that way.",
        "When something changes, it updates the guide that’s already there and keeps what people wrote before.",
      ],
      person:
        "A person still does the explaining. The helper does the writing up. I checked the guides with new hires to make sure they made sense.",
      after:
        "Repeat training dropped by more than 80%. New hires look things up themselves, and the know-how stays when someone leaves.",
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
