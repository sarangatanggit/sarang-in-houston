import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Print } from "@/components/Print";
import { colorSets, colorStyle } from "@/content/colors";
import { projects, site } from "@/content/site";
import { breadcrumbs, ids, JsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${slug}`,
    image: `/social/${slug}.png`,
    imageAlt: `${project.title}. ${project.short}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const { title, summary, detail, art, team } = projects[index];
  const next = projects[(index + 1) % projects.length];

  const path = `/work/${slug}`;
  const graph = [
    {
      "@type": "Article",
      headline: title,
      description: summary,
      url: `${site.url}${path}`,
      image: `${site.url}/social/${slug}.png`,
      datePublished: "2026-12-26",
      inLanguage: "en",
      author: { "@type": "Person", "@id": ids.person, name: site.fullName, url: site.url },
      isPartOf: { "@id": ids.website },
    },
    breadcrumbs(title, path),
  ];

  return (
    <>
      <div className="page case">
        <JsonLd graph={graph} />
        <nav className="top" aria-label="Site">
          <Link href="/#work">
            <span aria-hidden="true">← </span>Back to all projects
          </Link>
          <Link href="/" className="home">
            Sarang
          </Link>
        </nav>
        <main id="main">
          <header>
            <h1>{title}</h1>
            <p className="big">{detail.lead}</p>
            <div className="print banner" style={colorStyle(colorSets[index])}>
              <Print art={art} wide />
            </div>
          </header>

          <div className="story">
            <section>
              <h2>Before</h2>
              <p>{detail.before}</p>
            </section>
            <section>
              <h2>{team ? "What we built" : "What I built"}</h2>
              <ol>
                {detail.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ol>
            </section>
            <section className="person">
              <h2>Where a person steps in</h2>
              <p>{detail.person}</p>
            </section>
            <section>
              <h2>After</h2>
              <p>{detail.after}</p>
            </section>
            <section>
              <h2>Made with</h2>
              <p>{detail.tools.join(", ")}</p>
              {detail.link && (
                <p>
                  <a href={detail.link.url}>{detail.link.text}</a>
                </p>
              )}
            </section>
            <p className="onward">
              <Link href="/#work">Back to all projects</Link>
              <Link href={`/work/${next.slug}`}>Next: {next.title}</Link>
            </p>
          </div>
        </main>
      </div>
      <Contact />
    </>
  );
}
