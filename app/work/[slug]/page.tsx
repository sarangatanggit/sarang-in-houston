import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Print } from "@/components/Print";
import { colorSets, colorStyle } from "@/content/colors";
import { projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.detail.lead,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const { title, detail, art, team } = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main className="page case">
        <nav className="top" aria-label="Site">
          <Link href="/#work">
            <span aria-hidden="true">← </span>Back to all projects
          </Link>
          <Link href="/" className="home">
            Sarang
          </Link>
        </nav>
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
      <Contact />
    </>
  );
}
