import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { HowItWorks, InvoiceDesk } from "@/components/invoice-desk";
import "./demo.css";

const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--desk-hand-font" });

export const metadata: Metadata = {
  title: "Friday bills",
  description:
    "Run a made-up Montrose taqueria for a day, and decide how much AI may pay on its own.",
};

export default function DemoPage() {
  return (
    <main className={`page demo ${caveat.variable}`}>
      <div>
        <Link className="home" href="/">
          Sarang
        </Link>
        <InvoiceDesk lang="en" />
      </div>
      <HowItWorks lang="en" />
    </main>
  );
}
