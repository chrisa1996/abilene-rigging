import { ServiceArticle } from "@/components/ServiceArticle";
import { dataCenterFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Data Center Rigging in Abilene, TX",
  description:
    "Place chillers, transformers, switchgear, UPS systems, and backup generators for data center and power projects in Abilene, TX. Request a written rigging quote.",
  path: "/services/data-center-rigging",
});

export default function DataCenterRiggingPage() {
  return (
    <ServiceArticle
      path="/services/data-center-rigging"
      name="Data Center Rigging"
      kicker="Electrical and cooling equipment placement"
      title="Data center rigging for chillers, transformers, switchgear, UPS, and generators"
      lede="Abilene has active data center and power construction. Quote heavy electrical and cooling equipment placement with a lift plan that respects pads, crane radius, and energization windows."
      defaultService="Data center rigging"
      faqs={dataCenterFaqs}
    >
      <p>
        Data center and AI infrastructure work in the Abilene area depends on heavy equipment arriving on
        schedule and landing on prepared pads. Chillers, transformers, switchgear lineups, UPS systems, and
        backup generators are not ordinary freight. They are high-value loads with defined pick points,
        strict set tolerances, and neighbors that may already be energized.
      </p>
      <h2 className="font-display text-3xl text-ink">Equipment this page is written for</h2>
      <p>
        Quotes cover air-cooled and water-cooled chillers, cooling distribution equipment, pad-mounted and
        substation transformers, switchgear and switchboards, UPS cabinets and battery systems, and standby
        generators. Each item is planned from trailer or laydown to final anchor locations. The quote does
        not claim past work for any named campus, owner, or developer.
      </p>
      <h2 className="font-display text-3xl text-ink">Why these lifts are planned, not improvised</h2>
      <p>
        A transformer or generator can be heavy and top-heavy. A chiller may need a long-radius pick over a
        finished yard. Switchgear and UPS cabinets often travel indoors after the shell is closed, which
        pushes the method toward gantry, jack-and-slide, or a controlled skid rather than a crane. Underground
        utilities, crane mats, and ground bearing change the setup before the first pick.
      </p>
      <h2 className="font-display text-3xl text-ink">Coordination with the electrical and mechanical trades</h2>
      <p>
        Placement usually sits between delivery and termination. The rigging scope covers the move and set.
        Electrical disconnect, termination, and energization stay with the licensed electrical contractor.
        Mechanical piping and startup stay with the mechanical contractor. Put those handoff points in the
        project notes so the quote does not assume work that belongs to another trade.
      </p>
      <h2 className="font-display text-3xl text-ink">What to send with the request</h2>
      <p>
        Send the equipment cut sheet or nameplate weight, pad drawing if available, delivery date, crane
        access notes, and whether the unit must be set on vibration isolators or anchor bolts. For generators,
        include fuel tank status and whether the enclosure is already assembled.
      </p>
    </ServiceArticle>
  );
}
