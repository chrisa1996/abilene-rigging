import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { projectPagesContent } from "@/lib/landings";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Data Center, Wind, and Oilfield Rigging",
  description:
    "Project-type pages for data center construction, wind farm rigging, and oilfield or energy equipment moves around Abilene and West Texas.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/projects", label: "Projects" },
            ]}
          />
          <h1 className="mt-6 font-display text-5xl text-white">Project-type rigging pages</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-paper/80">
            These pages cover data center construction, wind farm work, and oilfield or energy rigging.
            They sit beside the service pages and use the same quote form and phone number.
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
        {projectPagesContent.map((page) => (
          <Link key={page.path} href={page.path} className="border border-ink/10 bg-white p-6 hover:border-amber">
            <h2 className="font-display text-3xl text-ink">{page.name}</h2>
            <p className="mt-3 leading-7 text-ink/75">{page.lede}</p>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
