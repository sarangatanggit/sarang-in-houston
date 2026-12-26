import type { Metadata } from "next";
import Image from "next/image";
import { Contact } from "@/components/Contact";
import { ChoppedName } from "@/components/ChoppedName";
import { DemoLinks } from "@/components/DemoLinks";
import { Gallery } from "@/components/Gallery";
import { Loop } from "@/components/Loop";
import { Posters } from "@/components/Posters";
import { site, steps } from "@/content/site";
import { ids, JsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const graph = [
  {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: site.name,
    alternateName: site.fullName,
    inLanguage: "en",
    publisher: { "@id": ids.person },
  },
  {
    "@type": "ProfilePage",
    url: site.url,
    name: `${site.fullName}, product manager in Houston`,
    isPartOf: { "@id": ids.website },
    mainEntity: { "@id": ids.person },
  },
  {
    "@type": "Person",
    "@id": ids.person,
    name: site.fullName,
    alternateName: site.name,
    jobTitle: "Product manager",
    description: site.description,
    url: site.url,
    image: `${site.url}/sarang.jpg`,
    homeLocation: {
      "@type": "City",
      name: "Houston",
      address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" },
    },
    knowsAbout: ["AI product management", "AI agents", "Human in the loop AI", "Automation"],
    sameAs: [site.linkedin],
  },
];

export default function Home() {
  return (
    <>
      <main id="main" className="page">
        <JsonLd graph={graph} />

        <header className="hero">
          <h1 className="sr-only">{site.fullName}</h1>
          <ChoppedName />
          <p className="caption">Chopped, after Houston’s own DJ Screw. Tap it.</p>
          <div className="intro">
            <p className="big">
              I’m a product manager in Houston. I build AI helpers that do the paperwork, and check
              with a person before anything important happens.
            </p>
            <div className="links">
              <a className="button" href={site.bookingUrl}>
                Book a call
              </a>
              <a href="#try">Try a demo</a>
            </div>
          </div>
        </header>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="sr-only">
            Things I’ve built
          </h2>
          <Gallery />
        </section>

        <section id="how" className="how">
          <h2>Trust it a little at a time.</h2>
          <ol className="steps" role="list">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <Loop />
        </section>

        <section id="try">
          <h2>Try it. Run a pretend taqueria.</h2>
          <DemoLinks />
        </section>

        <section id="about" className="about">
          <span className="poster">
            <Image
              src="/sarang.jpg"
              alt="Sarang, in dark-rimmed glasses and a black sweater"
              width={999}
              height={1001}
              sizes="(max-width: 700px) 200px, 340px"
            />
          </span>
          <div>
            <h2>About me</h2>
            <p>
              I’m Sarang Patel. I’ve been building products for more than 15 years, at CSID
              (identity theft protection, now part of Experian), Hello Alice (tools and capital for
              small businesses), Scout (fintech for sports) and Charles Schwab. At Scout I helped
              get more than $25 million to student athletes, and nudged the people around me to
              adopt AI. These days I’m helping large companies outside of tech change how they work
              with AI.
            </p>
            <p>
              Off the clock it’s Montrose, the Tex-Mex spots I’ve been going to since I was a kid,
              and the Rockets, Texans and Astros, in whatever order the season allows.
            </p>
          </div>
        </section>

        <section id="fun">
          <h2>Just for fun</h2>
          <Posters />
        </section>
      </main>
      <Contact />
    </>
  );
}
