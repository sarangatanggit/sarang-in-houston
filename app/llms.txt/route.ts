import { inProgress, projects, site } from "@/content/site";

export const dynamic = "force-static";

const work = projects.map(
  ({ slug, title, summary, detail }) => `### [${title}](${site.url}/work/${slug})

${summary}

- About: ${detail.lead}
- Before: ${detail.before}
- Where a person steps in: ${detail.person}
- After: ${detail.after}
- Made with: ${detail.tools.join(", ")}`,
);

const text = `# ${site.fullName}

> ${site.description}

Experience: more than 15 years building products, at CSID, Hello Alice, Scout and Charles Schwab.

## Work

${work.join("\n\n")}

### ${inProgress.title} (in progress)

${inProgress.summary}

## Demos

- [Run a pretend taqueria](${site.url}/demo): two interactive demos, paying supplier bills and planning food orders, in English, Spanish and Vietnamese. The restaurant and its data are made up, and no AI model is connected.

## Contact

- [Book a call](${site.bookingUrl})
- [LinkedIn](${site.linkedin})
`;

/** A plain-text version of the site for AI assistants, built from the same words as the pages. */
export function GET() {
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
