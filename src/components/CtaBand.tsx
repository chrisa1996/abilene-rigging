import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Need a written rigging quote for an Abilene-area job?",
}: {
  title?: string;
}) {
  return (
    <section className="bg-ink px-4 py-12 text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Quote desk</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl text-white md:text-4xl">{title}</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phoneTel}
            className="inline-flex h-12 items-center justify-center border border-amber px-5 font-display tracking-wide text-amber uppercase"
          >
            Call {site.phoneDisplay}
          </a>
          <Link
            href="/quote"
            className="inline-flex h-12 items-center justify-center bg-amber px-5 font-display tracking-wide text-ink uppercase"
          >
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
