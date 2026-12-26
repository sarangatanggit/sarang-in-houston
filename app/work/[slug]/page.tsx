import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Sneaker } from "@/components/Sneaker";
import { colorwayStyle, colorways } from "@/content/colorways";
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
  const { title, detail, pattern } = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main className="page case">
        <header>
          <Link href="/" className="home">
            Sarang
          </Link>
          <h1>{title}</h1>
          <p className="big">{detail.lead}</p>
          <div className="print banner" style={colorwayStyle(colorways[index])}>
            <Sneaker pattern={pattern} />
          </div>
        </header>

        <div className="story">
          <section>
            <h2>Before</h2>
            <p>{detail.before}</p>
          </section>
          <section>
            <h2>What I built</h2>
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
          </section>
          <p>
            Next: <Link href={`/work/${next.slug}`}>{next.title}</Link>
          </p>
        </div>
      </main>
      <Contact />
    </>
  );
}
