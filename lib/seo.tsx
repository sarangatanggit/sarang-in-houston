import type { Metadata } from "next";
import { site } from "@/content/site";

type Page = {
  /** Without the site name, which the layout adds. */
  title: string;
  description: string;
  path: string;
  /** 1200 by 630, in public/social. */
  image: string;
  imageAlt: string;
  type?: "article" | "website";
};

/** Title, canonical address and social card for any page but the home page. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
}: Page): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  const card = { title: `${title} | ${site.name}`, description, images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...card, type, url: path, siteName: site.name, locale: "en_US" },
    twitter: { ...card, card: "summary_large_image" },
  };
}

export const ids = { person: `${site.url}/#sarang`, website: `${site.url}/#website` };

/** Where a page sits, for search results. */
export const breadcrumbs = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: site.name, item: site.url },
    { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
  ],
});

/** Facts about the page for search engines and AI assistants. */
export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
