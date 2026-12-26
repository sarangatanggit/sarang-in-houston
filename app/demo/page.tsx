import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { Demos } from "@/components/demos";
import "./demo.css";

const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--desk-hand-font" });

export const metadata: Metadata = {
  title: "Try it: run a taqueria",
  description:
    "Run a made-up Montrose taqueria. Pay the bills, plan the food orders, and decide what AI may do alone.",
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
      <Demos />
    </main>
  );
}
