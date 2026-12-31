import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import type { LandingPage } from "@/lib/landings";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export function LandingArticle({
  page,
  parent,
}: {
  page: LandingPage;
  parent: { href: string; label: string };
}) {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.name,
          description: page.lede,
          path: page.path,
          areaServed: page.areaServed,
        })}
      />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: parent.label, path: parent.href },
          { name: page.name, path: page.path },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: parent.href, label: parent.label },
                { href: page.path, label: page.name },
              ]}
            />
            <p className="mt-6 font-display text-sm tracking-[0.18em] text-amber uppercase">{page.kicker}</p>
            <h1 className="mt-2 font-display text-4xl leading-none text-white md:text-6xl">{page.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-paper/80">{page.lede}</p>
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
          <QuoteForm sourcePath={page.path} defaultService={page.defaultService} compact />
        </div>
      </section>
      <article className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl space-y-5 text-base leading-7 text-ink/85">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl text-ink">{section.heading}</h2>
              <p className="mt-3">{section.body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12">
          <h2 className="font-display text-3xl text-ink">Related pages</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="font-display text-3xl text-ink">Questions about {page.name.toLowerCase()}</h2>
          <div className="mt-4">
            <FaqList faqs={page.faqs} />
          </div>
        </section>
      </article>
      <CtaBand title={`Need a written quote for a ${page.name} job?`} />
    </>
  );
}
