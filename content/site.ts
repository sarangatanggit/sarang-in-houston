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
  /** One line under the frame on the wall. */
  short: string;
  summary: string;
  art: Art;
  /** Built with others, so the page says "we". */
  team?: boolean;
  /** Two facts for the wall label. */
  label: [string, string][];
  detail: {
    lead: string;
    before: string;
    built: string[];
    person: string;
    after: string;
    tools: string[];
    link?: { text: string; url: string };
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
    short: "Ten minutes of typing, now under one.",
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
    short: "Days of reading, now a few hours.",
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
    slug: "food-bank",
    art: "crate",
    label: [
      ["Made at", "Hackathon"],
      ["Status", "Prototype"],
    ],
    title: "Every food request, read",
    short: "So a food bank misses fewer of them.",
    summary:
      "Food pantries type what they need into a comment box, and a lot of it gets missed. This sorts every request, then asks a person before changing an order.",
    team: true,
    detail: {
      lead: "A prototype for the Montgomery County Food Bank, built by our team of four at a Houston hackathon.",
      before:
        "Local partners order food from a list. When they can’t find something, they type it in a comment box: “Need 8 gallons of milk,” “leche 6 galones,” “any turkeys left?” One staff member reads all of it and adds the items by hand. In two weeks of sample orders, only 35 of 112 items asked for this way were added correctly.",
      built: [
        "We started with a plan for how a review should work, from the first comment to the packing list.",
        "The helper reads every comment, in English or Spanish, and splits it into separate requests. The sample had 269.",
        "It sorts them. 87 were clear enough to add right away. The rest were missing a detail, changed an order, or needed a person to answer.",
        "At the end, it makes a simple packing list for each order that a volunteer can follow.",
      ],
      person:
        "Nothing goes back to the food bank’s ordering system until a staff member signs off. The helper can’t make up an item or guess an amount. Phone numbers and emails are removed before the AI sees anything.",
      after:
        "It works on the sample orders. It isn’t connected to the food bank’s real system. The next step would be a practice run on one day of real orders.",
      tools: ["Claude", "Python"],
      link: {
        text: "See the team’s code",
        url: "https://github.com/rfh0393/Claude-impact-lab-hotpot",
      },
    },
  },
];

/** Work in progress, described in general terms only. */
export const inProgress: Pick<Project, "art" | "label" | "title" | "short" | "summary"> = {
  art: "gathered",
  label: [
    ["For", "Researchers"],
    ["Status", "Early"],
  ],
  title: "One place to look",
  short: "Scattered test results, pulled together.",
  summary:
    "A research team’s test results were spread across spreadsheets, slides and people’s memories. I’m leading product work on an early AI helper: drop in a file, and it helps pull the results together, with less work by hand.",
};

export const steps = [
  { title: "At first", text: "It drafts. You check every one." },
  { title: "Once it’s earned it", text: "It does the work. You tap OK." },
  { title: "After that", text: "It handles the routine. You get the odd ones." },
];

/** How a helper gets built, start to finish. The middle four go in a circle. */
export const loop = [
  { title: "Start with an idea", text: "Usually something you redo every week." },
  { title: "Pick one job", text: "Is it worth it? Would something simpler do?" },
  { title: "Watch how it’s done", text: "Then agree on what a good job looks like." },
  { title: "Build it and test it", text: "It practices next to you. Nothing it does counts yet." },
  { title: "You say go", text: "It doesn’t start until you’ve seen it get things right." },
  { title: "Keep an eye on it", text: "It earns more trust, and a person stays in charge." },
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

export const demos = [
  {
    name: "Pay the bills",
    art: "bills",
    url: "/demo",
    text: "Ten bills are waiting. Decide which ones the AI can pay.",
  },
  {
    name: "Plan orders",
    art: "order",
    url: "/demo#order",
    text: "See what to order, when, and how much.",
  },
] as const;
