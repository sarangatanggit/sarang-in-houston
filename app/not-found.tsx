import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <div className="stack tight">
        <h1>Wrong turn</h1>
        <p className="big">
          There’s nothing at this address. <Link href="/">Head back home</Link>.
        </p>
      </div>
    </main>
  );
}
