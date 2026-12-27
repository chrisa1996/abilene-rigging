import { ServiceArticle } from "@/components/ServiceArticle";
import { craneFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane and Heavy Lift Rigging in Abilene, TX",
  description:
    "Lift planning, spreader bars, tandem lifts, and crane and rigging packages for heavy equipment placement in Abilene, TX and the Big Country.",
  path: "/services/crane-and-heavy-lift",
});

export default function CraneHeavyLiftPage() {
  return (
    <ServiceArticle
      path="/services/crane-and-heavy-lift"
      name="Crane and Heavy Lift"
      kicker="Lift planning and crane packages"
      title="Crane and heavy-lift coordination for Abilene jobsites"
      lede="Quote lift planning, spreader bars, tandem lifts, and crane-and-rigging packages when the load, radius, or site geometry makes an ordinary pick the wrong method."
      defaultService="Crane and heavy lift"
      faqs={craneFaqs}
    >
      <p>
        A heavy lift is defined by more than tonnage. Radius, boom clearance, ground bearing, nearby power
        lines, and the load&apos;s center of gravity decide whether a single crane, a tandem pick, or a
        gantry is the right tool. Abilene jobsites range from open industrial yards to tight commercial
        roofs and finished data center pads.
      </p>
      <h2 className="font-display text-3xl text-ink">Lift planning before mobilization</h2>
      <p>
        The quote starts with weight, dimensions, pick points, and the set location. From there the plan
        names crane class or notes that a crane already on site will be used, the rigging hitch, any
        spreader or lifting beam, mat or outrigger needs, and the exclusion zone. OSHA 29 CFR 1926 Subpart
        CC is the construction crane framework. ASME B30 practices cover the rigging and below-the-hook
        devices.
      </p>
      <h2 className="font-display text-3xl text-ink">Spreader bars and below-the-hook devices</h2>
      <p>
        Spreader bars and lifting beams keep sling angles from crushing a vessel, chiller, or long machine.
        They also help when headroom is short. If the equipment data shows dedicated lift lugs, the plan
        uses those points. If the machine has no documented pick points, the quote says so and asks for OEM
        lift instructions before the date is locked.
      </p>
      <h2 className="font-display text-3xl text-ink">Tandem lifts</h2>
      <p>
        Tandem lifts share a load between two cranes or two controlled pick points. They need matched
        capacities, a single lift director, and a written sequence. Tandem work is not quoted from a photo
        alone. Weight, center of gravity, and site geometry have to be known.
      </p>
      <h2 className="font-display text-3xl text-ink">Crane and rigging packages</h2>
      <p>
        Some requests need rigging only. Others need a crane, operator, rigging crew, and lift plan in one
        package. The written scope states who supplies each piece so the general contractor can compare
        quotes without hidden gaps.
      </p>
    </ServiceArticle>
  );
}
