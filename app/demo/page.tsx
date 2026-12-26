import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { InvoiceDesk } from "@/components/invoice-desk";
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
      <nav className="top" aria-label="Site">
        <Link href="/#work">
          <span aria-hidden="true">← </span>Back to all projects
        </Link>
        <Link href="/" className="home">
          Sarang
        </Link>
      </nav>
      <InvoiceDesk />
    </main>
  );
}
