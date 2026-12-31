import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { projectPages, services } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Rigging, Crane, Hauling, and Millwright",
  description:
    "Compare machinery rigging, data center equipment placement, crane and heavy lift, heavy equipment hauling, and millwright services for Abilene, TX.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
            ]}
          />
          <h1 className="mt-6 font-display text-5xl text-white">Services for Abilene industrial moves</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-paper/80">
            Choose the service that matches the machine and the site. Every page includes a quote form so the
            request is stored with the equipment facts attached.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-2">
        {services.map((service) => (
          <Link key={service.href} href={service.href} className="border border-ink/10 bg-white p-6 hover:border-amber">
            <h2 className="font-display text-3xl text-ink">{service.name}</h2>
            <p className="mt-3 leading-7 text-ink/75">{service.short}</p>
          </Link>
        ))}
      </section>
      <section className="bg-paper-2 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl text-ink">Project-type pages</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink/75">
            Use these pages when the work is a data center build, a wind site, or oilfield and energy
            equipment rather than a single service line.
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {projectPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="block border border-ink/10 bg-white p-4 hover:border-amber">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
