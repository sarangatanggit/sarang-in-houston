import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Wrong turn" };

export default function NotFound() {
  return (
    <main id="main" className="page">
      <div className="lost">
        <h1>Wrong turn</h1>
        <p className="big">
          There’s nothing at this address. <Link href="/">Head back home</Link>.
        </p>
      </div>
    </main>
  );
}
