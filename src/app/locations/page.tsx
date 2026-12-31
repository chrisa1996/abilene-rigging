import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { townPages } from "@/lib/landings";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "West Texas Crane and Rigging Locations",
  description:
    "Town pages for crane, rigging, and machinery moving quotes in Sweetwater, Midland, Haskell, Big Spring, San Angelo, Snyder, Brownwood, and Odessa.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/locations", label: "Locations" },
            ]}
          />
          <h1 className="mt-6 font-display text-5xl text-white">West Texas crane and rigging locations</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-paper/80">
            Abilene is the hub. These town pages describe crane coordination, rigging, and machinery moving
            for nearby West Texas jobsites. Each page asks for the same equipment facts and uses the same
            quote form.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.phoneTel}
              className="inline-flex h-12 items-center justify-center bg-amber px-5 font-display tracking-wide text-ink uppercase"
            >
              Call {site.phoneDisplay}
            </a>
            <Link
              href="/quote"
              className="inline-flex h-12 items-center justify-center border border-white/20 px-5 font-display tracking-wide text-white uppercase"
            >
              Open the quote form
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-2">
        {townPages.map((page) => (
          <Link key={page.path} href={page.path} className="border border-ink/10 bg-white p-6 hover:border-amber">
            <h2 className="font-display text-3xl text-ink">{page.name}, TX</h2>
            <p className="mt-3 leading-7 text-ink/75">{page.lede}</p>
          </Link>
        ))}
      </section>
      <CtaBand title="Quote a West Texas jobsite with the city or ZIP attached" />
    </>
  );
}
