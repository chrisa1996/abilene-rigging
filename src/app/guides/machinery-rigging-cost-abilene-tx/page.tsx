import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { costFaqs } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Machinery Rigging Cost Guide for Abilene, TX",
  description:
    "B2B planning guide to machinery rigging and heavy-lift cost factors in Abilene, TX: weight, access, crane time, site prep, and Texas oversize permitting notes.",
  path: "/guides/machinery-rigging-cost-abilene-tx",
});

export default function CostGuidePage() {
  return (
    <>
      <JsonLd data={faqSchema(costFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/machinery-rigging-cost-abilene-tx" },
          { name: "Machinery rigging cost in Abilene, TX", path: "/guides/machinery-rigging-cost-abilene-tx" },
        ])}
      />
      <section className="bg-ink px-4 py-12 text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/guides/machinery-rigging-cost-abilene-tx", label: "Cost guide" },
              ]}
            />
            <p className="mt-6 font-display text-sm tracking-[0.18em] text-amber uppercase">Planning guide</p>
            <h1 className="mt-2 font-display text-5xl text-white">
              Machinery rigging and heavy-lift cost factors in Abilene, TX
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-paper/80">
              This guide explains what changes the price of a rigging, crane, hauling, or millwright job in
              Abilene and the Big Country. It is a planning document, not a price list and not a quote.
            </p>
          </div>
          <QuoteForm sourcePath="/guides/machinery-rigging-cost-abilene-tx" compact />
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 text-base leading-7 text-ink/85">
        <section>
          <h2 className="font-display text-3xl text-ink">Why Abilene rigging jobs are not priced from a menu</h2>
          <p className="mt-3">
            Two machines with the same nameplate weight can cost very different amounts to move. One may
            roll through a 16-foot dock door onto a rated slab. The other may need a crane with a long
            radius, mats on soft ground, a night window, and millwright alignment after the set. A useful
            quote names those drivers instead of hiding them in a single number.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">Primary cost factors</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-2 pr-4 font-display text-lg">Factor</th>
                  <th className="py-2 font-display text-lg">Why it changes the quote</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Weight and dimensions</td>
                  <td className="py-3">Sets crane class, trailer type, gantry capacity, and crew size.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Pick points and center of gravity</td>
                  <td className="py-3">Missing OEM lift data can force extra engineering or a different method.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Indoor vs outdoor access</td>
                  <td className="py-3">Door width, roof height, and floor loading decide crane vs gantry vs jack-and-slide.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Site distance and travel</td>
                  <td className="py-3">Sweetwater, Cisco, or Breckenridge adds mobilization compared with an Abilene yard.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Crane or gantry time</td>
                  <td className="py-3">Minimum charges, standby, and extra picks for re-sets all show up as time.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Millwright scope</td>
                  <td className="py-3">Leveling, alignment, anchoring, and grouting add skilled hours and cure time.</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-semibold">Permits and escorts</td>
                  <td className="py-3">Oversize or overweight highway moves add TxDMV permit and escort lines.</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Schedule window</td>
                  <td className="py-3">Nights, weekends, shutdowns, and short-notice mobilizations change labor and equipment cost.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">Weight and access variables</h2>
          <p className="mt-3">
            Approximate weight is enough to start a quote. Certified weight is better before a critical
            lift. Access variables include gate width, turning radius, overhead lines, floor joints, roof
            structure, and whether the trailer can sit close to the pick. Soft caliche, recent rain, or an
            unfinished pad can add mats or a different crane setup.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">Site-prep checklist</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Confirm the machine weight, dimensions, and OEM lift or jacking points.</li>
            <li>Clear the travel path of scrap, vehicles, and unfinished work.</li>
            <li>Identify underground utilities and overhead power before a crane sets up.</li>
            <li>Confirm floor or pad capacity for the machine, gantry, or crane outriggers.</li>
            <li>Lock out electrical, pneumatic, and process connections with the responsible trade.</li>
            <li>Prepare the foundation, anchors, or isolators if the machine is being set for startup.</li>
            <li>Share site rules: badging, PPE, delivery hours, and escort requirements.</li>
            <li>Decide who receives the machine at the far end and who signs the set complete.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">Texas permitting notes for heavy hauls</h2>
          <p className="mt-3">
            TxDMV publishes the usual Texas legal limits as 8 feet 6 inches wide, 14 feet high, and 80,000
            pounds gross for vehicles that are not otherwise exempt. Over those limits, the load needs an
            oversize or overweight permit before it travels on public roads. Escort requirements depend on
            width, height, and length. Loads over 20 feet wide, 18 feet 11 inches high, or 125 feet long
            generally need a route inspection certification. Holiday movement has tighter width, height,
            and length caps. Confirm current rules with TxDMV before the move date; this guide is a
            planning summary, not a permit.
          </p>
          <p className="mt-3">
            Regional routes commonly use I-20, US-83, US-84, and US-277. City streets, county roads, and
            load-zoned bridges can still control the last miles even when the highway segment is permitted.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">How to read a written quote</h2>
          <p className="mt-3">
            A comparable quote lists the method, equipment, crew, estimated duration, mobilization,
            exclusions, and site responsibilities. If millwright work, crane rental, or permits are
            excluded, those lines should be visible. Use the{" "}
            <Link href="/quote" className="underline">
              quote form
            </Link>{" "}
            to request that written scope for an Abilene-area job.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-ink">Cost guide FAQ</h2>
          <div className="mt-4">
            <FaqList faqs={costFaqs} />
          </div>
        </section>
      </article>
      <CtaBand title="Send the weight and access facts for a written Abilene rigging quote" />
    </>
  );
}
