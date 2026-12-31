import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { homeFaqs, industries, processSteps } from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { locationHrefForArea, projectPages, serviceAreas, services, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Machinery Rigging & Heavy Equipment Moving | Abilene, TX",
  description:
    "Request a written quote for machinery rigging, crane lifts, heavy hauling, and millwright work in Abilene, TX and the Big Country.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <section className="bg-ink px-4 py-12 text-paper md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="font-display text-sm tracking-[0.2em] text-amber uppercase">
              Abilene, TX · Taylor County · Big Country
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] text-white md:text-7xl">
              Machinery rigging and heavy equipment moving for Abilene jobsites
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-paper/80">
              Abilene Rigging quotes industrial machinery moves, data center and power equipment placement,
              crane and heavy-lift packages, RGN hauling, and millwright set work. Send the weight, the
              jobsite, and the timeline. You get a written scope, not a generic callback script.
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
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="border border-white/10 p-4">
                <dt className="font-display text-amber uppercase">Safety basis</dt>
                <dd className="mt-1 text-sm text-paper/75">OSHA crane rules and ASME B30 rigging practices</dd>
              </div>
              <div className="border border-white/10 p-4">
                <dt className="font-display text-amber uppercase">Quote turnaround</dt>
                <dd className="mt-1 text-sm text-paper/75">Written scope after weight, access, and timeline review</dd>
              </div>
              <div className="border border-white/10 p-4">
                <dt className="font-display text-amber uppercase">Coverage</dt>
                <dd className="mt-1 text-sm text-paper/75">Abilene hub with Big Country mobilization</dd>
              </div>
            </dl>
          </div>
          <QuoteForm sourcePath="/" />
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Services</p>
          <h2 className="mt-2 font-display text-4xl text-ink">Rigging, lifting, hauling, and millwright set</h2>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-ink/75">
            Each service page describes the work, the site facts that change the method, and the questions
            estimators usually ask. Use the page that matches the machine, or send the request and let the
            quote desk sort the scope.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <Link key={service.href} href={service.href} className="border border-ink/10 bg-white p-5 hover:border-amber">
                <h3 className="font-display text-2xl text-ink">{service.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{service.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Industries</p>
          <h2 className="mt-2 font-display text-4xl text-ink">Built for high-ticket industrial moves</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {industries.map((industry) => (
              <article key={industry.title} className="bg-paper p-5">
                <h3 className="font-display text-2xl text-ink">{industry.title}</h3>
                <p className="mt-2 leading-7 text-ink/75">{industry.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/70">
            Project-type pages cover{" "}
            {projectPages.map((page, index) => (
              <span key={page.href}>
                {index > 0 ? (index === projectPages.length - 1 ? ", and " : ", ") : null}
                <Link href={page.href} className="underline">
                  {page.label}
                </Link>
              </span>
            ))}
            . See all{" "}
            <Link href="/projects" className="underline">
              project pages
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Coverage</p>
          <h2 className="mt-2 font-display text-4xl text-ink">Abilene hub, Big Country reach</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink/75">
            Quotes are written for jobsites in Abilene and the surrounding towns that feed the same plants,
            energy sites, and commercial mechanical work. See the{" "}
            <Link href="/service-areas" className="underline">
              service areas page
            </Link>{" "}
            for city-level notes, or open a{" "}
            <Link href="/locations" className="underline">
              town landing page
            </Link>{" "}
            for Sweetwater, Midland, Haskell, and other nearby cities.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-5">
            {serviceAreas.map((area) => {
              const href = locationHrefForArea(area.name);
              return (
                <li key={area.name} className="border border-ink/10 bg-white px-3 py-3 font-display text-lg">
                  {href ? (
                    <Link href={href} className="hover:text-amber">
                      {area.name}
                    </Link>
                  ) : (
                    area.name
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-ink px-4 py-14 text-paper">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Process</p>
          <h2 className="mt-2 font-display text-4xl text-white">How a lift or rigging job is quoted and run</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border border-white/10 p-4">
                <p className="font-display text-amber">0{index + 1}</p>
                <h3 className="mt-2 font-display text-xl text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-paper/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">FAQ</p>
          <h2 className="mt-2 font-display text-4xl text-ink">Answers estimators and plant managers ask first</h2>
          <div className="mt-6">
            <FaqList faqs={homeFaqs} />
          </div>
          <p className="mt-6 text-sm text-ink/70">
            For cost factors, site-prep, and Texas permit notes, read the{" "}
            <Link href="/guides/machinery-rigging-cost-abilene-tx" className="underline">
              machinery rigging cost guide for Abilene, TX
            </Link>
            .
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
