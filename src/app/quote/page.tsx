import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Machinery Rigging Quote in Abilene, TX",
  description:
    "Submit equipment weight, jobsite city or ZIP, and timeline for a written machinery rigging, heavy lift, hauling, or millwright quote in Abilene and the Big Country.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Quote", path: "/quote" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/quote", label: "Quote" },
              ]}
            />
            <h1 className="mt-6 font-display text-5xl text-white">Request a written rigging quote</h1>
            <p className="mt-4 text-lg leading-8 text-paper/80">
              Include the equipment description, approximate weight, jobsite city or ZIP, and target timeline.
              The form stores the request and returns a reference ID on the confirmation screen.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-paper/75">
              <li>Name, company, phone, and email</li>
              <li>Service needed and equipment description with approximate weight</li>
              <li>Jobsite city or ZIP and target timeline</li>
              <li>Project notes for doors, crane access, photos, and disconnect needs</li>
            </ul>
            <p className="mt-6">
              Prefer to talk first? Call{" "}
              <a className="text-amber underline" href={site.phoneTel}>
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <QuoteForm sourcePath="/quote" />
        </div>
      </section>
    </>
  );
}
