import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { Demos } from "@/components/demos";
import { site } from "@/content/site";
import { breadcrumbs, ids, JsonLd, pageMetadata } from "@/lib/seo";
import "./demo.css";

const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--desk-hand-font" });

const title = "Try it: run a taqueria";
const description =
  "Run a made-up Montrose taqueria. Pay the bills, plan the food orders, and decide what AI may do alone.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/demo",
  image: "/social/demo.png",
  imageAlt: "Run a pretend taqueria. Decide what the AI can do alone.",
});

const graph = [
  {
    "@type": "WebApplication",
    name: "Run a pretend taqueria",
    description,
    url: `${site.url}/demo`,
    image: `${site.url}/social/demo.png`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Needs JavaScript",
    inLanguage: ["en", "es", "vi"],
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    author: { "@type": "Person", "@id": ids.person, name: site.fullName, url: site.url },
  },
  breadcrumbs(title, "/demo"),
];

export default function DemoPage() {
  return (
    <div className={`page demo ${caveat.variable}`}>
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
        <Demos />
      </main>
    </div>
  );
}
