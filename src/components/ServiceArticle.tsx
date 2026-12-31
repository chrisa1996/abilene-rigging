import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import Link from "next/link";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { locationPages, projectPages } from "@/lib/site";

export function ServiceArticle({
  path,
  name,
  kicker,
  title,
  lede,
  defaultService,
  faqs,
  children,
}: {
  path: string;
  name: string;
  kicker: string;
  title: string;
  lede: string;
  defaultService: string;
  faqs: { question: string; answer: string }[];
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name,
          description: lede,
          path,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name, path },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: path, label: name },
              ]}
            />
            <p className="mt-6 font-display text-sm tracking-[0.18em] text-amber uppercase">{kicker}</p>
            <h1 className="mt-2 font-display text-4xl leading-none text-white md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-paper/80">{lede}</p>
          </div>
          <QuoteForm sourcePath={path} defaultService={defaultService} compact />
        </div>
      </section>
      <article className="mx-auto max-w-6xl px-4 py-12">
        <div className="prose-rigging max-w-3xl space-y-5 text-base leading-7 text-ink/85">{children}</div>
        <section className="mt-12">
          <h2 className="font-display text-3xl text-ink">Town and project pages</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink/75">
            Use a town page when the search is about a nearby West Texas city, or a project page when the
            work is data center construction, wind, or oilfield and energy equipment.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {[...locationPages, ...projectPages].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="font-display text-3xl text-ink">Questions about {name.toLowerCase()}</h2>
          <div className="mt-4">
            <FaqList faqs={faqs} />
          </div>
        </section>
      </article>
      <CtaBand />
    </>
  );
}
