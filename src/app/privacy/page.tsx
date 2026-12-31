import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How quote-form details and call information are used and shared with local partners who may contact you about a rigging quote in Abilene and West Texas.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/privacy", label: "Privacy" },
            ]}
          />
          <h1 className="mt-6 font-display text-5xl text-white">Privacy policy</h1>
          <p className="mt-4 text-lg leading-8 text-paper/80">
            This page explains how {site.name} uses quote-form details and call information. Those details
            help coordinate a machinery rigging or heavy-equipment quote for jobsites in Abilene and West
            Texas, and they may be shared with independent local partners who contact you about the work.
          </p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 text-base leading-7 text-ink/85">
        <section>
          <h2 className="font-display text-3xl text-ink">What the quote form collects</h2>
          <p className="mt-3">
            The quote form asks for your name, company, phone number, email address, and project scope. Project
            scope includes the service needed, equipment description and approximate weight, jobsite city or
            ZIP, target timeline, and any project notes such as access, photos, or disconnect needs.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-ink">How those details are used</h2>
          <p className="mt-3">
            {site.name} uses quote-form details to review the machine, the jobsite, and the timeline, then to
            coordinate a machinery rigging, crane, hauling, or millwright quote. A coordinator or a local
            partner may call or email you about that request. Quote requests are stored with a reference ID so
            they can be found later. If you call the number on this site, the call information needed to follow
            up, such as your phone number and what you asked about, may be used the same way.
          </p>
          <p className="mt-3">
            Quote requests are used for Abilene, Taylor County, the Big Country, and other West Texas jobsites
            named on the service areas page, including Snyder, Brownwood, Coleman, and San Angelo, when the
            work is in coverage.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-ink">What this site does not do</h2>
          <p className="mt-3">
            Submitting the form does not create an account. This site does not publish quote requests as
            reviews or use them to build a public customer list. The form includes a hidden field used only to
            reduce automated spam.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-ink">Who receives a quote request</h2>
          <p className="mt-3">
            Quote requests are stored for {site.name} so the request can be reviewed. If outbound notification
            is configured, the same request may be sent to the quote desk so a coordinator can follow up.
          </p>
          <p className="mt-3">
            Quote request details and call information are shared with independent local crane, rigging, and
            machinery partners so they can contact you and provide a quote. Those partners may fulfill the
            job. This site may be paid when a request or call is shared with a partner. Partners receive the
            details they need to reach you and understand the work, such as your name, company, phone, email,
            and project scope.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-ink">How to reach the quote desk</h2>
          <p className="mt-3">
            Call{" "}
            <a className="underline" href={site.phoneTel}>
              {site.phoneDisplay}
            </a>{" "}
            or send a new request through the{" "}
            <Link href="/quote" className="underline">
              quote form
            </Link>
            . Include the reference ID if you already submitted a request and want it updated or removed from
            follow-up.
          </p>
        </section>
        <p className="text-sm text-ink/60">Last updated December 31, 2026.</p>
      </article>
    </>
  );
}
