import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { areaFaqs } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { locationHrefForArea, serviceAreas } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas: Abilene and the Big Country",
  description:
    "Machinery rigging and heavy equipment moving for Abilene, Sweetwater, Midland, San Angelo, Snyder, and nearby West Texas towns.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={faqSchema(areaFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/service-areas", label: "Service Areas" },
              ]}
            />
            <h1 className="mt-6 font-display text-5xl text-white">Service areas across Abilene and the Big Country</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-paper/80">
              Abilene is the hub. Quotes cover Taylor County, nearby Big Country towns, and West Texas
              jobsites in Sweetwater, Midland, Haskell, San Angelo, Snyder, Brownwood, Big Spring, and
              Odessa when the route, permits, and crew travel fit the schedule. Send the jobsite city or
              ZIP with the equipment facts.
            </p>
          </div>
          <QuoteForm sourcePath="/service-areas" compact />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {serviceAreas.map((area) => {
            const href = locationHrefForArea(area.name);
            return (
              <article key={area.name} className="border border-ink/10 bg-white p-5">
                <h2 className="font-display text-3xl text-ink">
                  {href ? (
                    <Link href={href} className="hover:text-amber">
                      {area.name}, TX
                    </Link>
                  ) : (
                    `${area.name}, TX`
                  )}
                </h2>
                <p className="mt-2 leading-7 text-ink/75">{area.detail}</p>
                {href ? (
                  <p className="mt-3 text-sm">
                    <Link href={href} className="underline">
                      Crane, rigging, and machinery moving in {area.name}
                    </Link>
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
        <section className="mt-12">
          <h2 className="font-display text-3xl text-ink">Coverage questions</h2>
          <div className="mt-4">
            <FaqList faqs={areaFaqs} />
          </div>
        </section>
      </section>
      <CtaBand title="Quote a Big Country jobsite with the city or ZIP attached" />
    </>
  );
}
