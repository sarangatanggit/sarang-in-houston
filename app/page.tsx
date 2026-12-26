import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { TileSign } from "@/components/TileSign";
import { projects, sideProjects, site, steps } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: "Product manager",
  url: site.url,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Houston",
    addressRegion: "TX",
    addressCountry: "US",
  },
  sameAs: [site.linkedin],
};

function StepTiles({ filled }: { filled: number }) {
  return (
    <svg width="58" height="58" viewBox="0 0 58.5 58.5" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i}
          x={(i % 4) * 15}
          y={Math.floor(i / 4) * 15}
          width="13.5"
          height="13.5"
          className={i < filled ? "b0" : "empty"}
        />
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <header className="hero">
        <h1 className="sr-only">Sarang</h1>
        <div>
          <TileSign />
          <p className="caption">
            After the tile street signs set into Houston curbs in the 1920s. Tap it.
          </p>
        </div>
        <div className="intro">
          <p className="big">
            I’m Sarang, a product manager in Houston. I build AI helpers that do the paperwork, and
            check with a person before anything important happens.
          </p>
          <a className="button" href={site.bookingUrl}>
            Book a call
          </a>
        </div>
      </header>

      <section id="work" className="stack">
        <h2>Things I’ve built</h2>
        {projects.map((p) => (
          <article key={p.slug} className="project">
            <h3>{p.title}</h3>
            <div>
              <p>{p.summary}</p>
              <Link href={`/work/${p.slug}`} aria-label={`How I built it: ${p.title}`}>
                How I built it
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section id="how" className="stack">
        <h2 className="narrow">You wouldn’t hand a new hire the keys on day one. Same with AI.</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <StepTiles filled={s.tiles} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="about">
        <Image
          src="/sarang.jpg"
          alt="Sarang, in dark-rimmed glasses and a black sweater"
          width={999}
          height={1001}
          sizes="(max-width: 640px) 160px, 260px"
        />
        <div className="stack tight">
          <h2>Hi, y’all</h2>
          <p>
            I’ve been building products for more than 15 years, at CSID (now part of Experian),
            Hello Alice, Scout and Charles Schwab. At Scout I helped get more than $25 million to
            student athletes, and nudged the people around me to try AI. I’ve also worked on AI
            transformation at IFF, and joined a hackathon with the Montgomery County Food Bank.
          </p>
          <p>
            Off the clock it’s Montrose, the Tex-Mex spots I’ve been going to since I was a kid, and
            the Rockets, Texans and Astros, in whatever order the season allows.
          </p>
        </div>
      </section>

      <section id="fun" className="stack tight">
        <h2>Just for fun</h2>
        <ul className="plain">
          {sideProjects.map((p) => (
            <li key={p.name}>
              <a href={p.url}>{p.name}</a>
              {p.text}
            </li>
          ))}
        </ul>
      </section>

      <Contact />
    </main>
  );
}
