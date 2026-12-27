import { ServiceArticle } from "@/components/ServiceArticle";
import { millwrightFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Millwright Services in Abilene, TX",
  description:
    "Precision alignment, leveling, anchoring, grouting, and turnkey equipment installation quotes for plants and jobsites in Abilene, TX and the Big Country.",
  path: "/services/millwright-services",
});

export default function MillwrightPage() {
  return (
    <ServiceArticle
      path="/services/millwright-services"
      name="Millwright Services"
      kicker="Set, align, anchor, grout"
      title="Millwright services for precision equipment installation in Abilene"
      lede="Quote leveling, alignment, anchoring, grouting, and turnkey set work so the machine is ready for the OEM startup checklist, not just sitting on the pad."
      defaultService="Millwright services"
      faqs={millwrightFaqs}
    >
      <p>
        Millwright work starts where the pick ends. A machine can be moved safely and still be unusable if
        it is out of level, out of alignment, or sitting on an unfinished foundation. Abilene plants,
        shops, and commercial mechanical rooms often need the set and the precision work quoted together
        so one crew owns the handoff.
      </p>
      <h2 className="font-display text-3xl text-ink">Leveling and alignment</h2>
      <p>
        Leveling brings the machine to the OEM tolerance on the foundation or pad. Alignment brings shafts,
        couplings, or machine sections into the specified relationship. Both depend on a stable base and
        time for grout or anchors to cure when those steps are required. The quote states the tolerance
        source: OEM manual, owner specification, or a stated field standard.
      </p>
      <h2 className="font-display text-3xl text-ink">Anchoring and grouting</h2>
      <p>
        Anchoring and grouting lock the machine to the foundation. Grout type, thickness, and cure time
        affect the schedule. If the foundation is not ready, the quote separates rig-in from final set so
        the machine is not left on temporary blocking without a plan.
      </p>
      <h2 className="font-display text-3xl text-ink">Turnkey installation</h2>
      <p>
        Turnkey, on this site, means rig-in, set, level, align, and anchor or grout as specified. It does
        not automatically include electrical termination, process piping, or controls programming. Those
        trades stay named in the quote so the owner can see the full path to startup.
      </p>
      <h2 className="font-display text-3xl text-ink">When to request millwright with rigging</h2>
      <p>
        Request both when production, commissioning, or an OEM technician is waiting on a machine that
        must be in tolerance. Request rigging only when another millwright or the owner&apos;s crew will
        complete the set.
      </p>
    </ServiceArticle>
  );
}
