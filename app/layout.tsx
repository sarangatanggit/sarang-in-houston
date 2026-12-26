import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Script from "next/script";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  // Only this one is preloaded. Vietnamese and other letters load when a page uses them.
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Sarang Patel | AI helpers, made in Houston", template: "%s | Sarang" },
  description: site.description,
  authors: [{ name: site.fullName, url: site.url }],
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Microsoft Clarity, for visit recordings and heatmaps.
const CLARITY = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","wp7c2fb83d");`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.className}>
      <body>
        <a className="skip" href="#main">
          Skip to the main part
        </a>
        {children}
        {process.env.VERCEL_ENV === "production" && (
          <Script id="clarity" strategy="lazyOnload">
            {CLARITY}
          </Script>
        )}
      </body>
    </html>
  );
}
