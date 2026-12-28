import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Rigging, Crane, Hauling, and Millwright Services",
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
      <CtaBand />
    </>
  );
}
