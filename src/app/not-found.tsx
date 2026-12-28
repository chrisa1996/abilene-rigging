import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="font-display text-5xl text-ink">Page not found</h1>
      <p className="mt-4 leading-7 text-ink/75">
        That URL is not part of the Abilene Rigging site. Use the quote form or return to the homepage.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="bg-amber px-4 py-3 font-display uppercase text-ink">
          Home
        </Link>
        <Link href="/quote" className="border border-ink px-4 py-3 font-display uppercase">
          Quote
        </Link>
      </div>
    </section>
  );
}
