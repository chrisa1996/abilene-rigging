import { ServiceArticle } from "@/components/ServiceArticle";
import { machineryFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Machinery Rigging in Abilene, TX",
  description:
    "Industrial machinery moving, plant relocations, CNC, press, and compressor placement, jack-and-slide, and hydraulic gantry rigging quotes for Abilene, TX.",
  path: "/services/machinery-rigging",
});

export default function MachineryRiggingPage() {
  return (
    <ServiceArticle
      path="/services/machinery-rigging"
      name="Machinery Rigging"
      kicker="Industrial machinery moving"
      title="Machinery rigging for plants, shops, and production equipment in Abilene"
      lede="Quote CNC machines, presses, compressors, and full plant relocations with jack-and-slide, hydraulic gantry, or crane methods matched to the building, the floor, and the machine."
      defaultService="Machinery rigging"
      faqs={machineryFaqs}
    >
      <p>
        Machinery rigging is the controlled move of industrial equipment from a trailer, dock, or existing
        foundation to a new set point. In Abilene that work shows up in fabrication shops, food and packaging
        plants, compressor stations, and contractor yards that receive machines too heavy for a forklift and
        too awkward for an unplanned pick.
      </p>
      <h2 className="font-display text-3xl text-ink">What a machinery rigging quote covers</h2>
      <p>
        A complete request names the machine, approximate weight, overall dimensions, pickup point, and final
        set point. The quote then states the planned method: unload and skate, jack-and-slide, hydraulic
        gantry, or crane pick. It also states whether the machine stays on its shipping skid, whether
        production equipment must be protected, and whether millwright leveling is in the same scope.
      </p>
      <h2 className="font-display text-3xl text-ink">Jack-and-slide and hydraulic gantry work</h2>
      <p>
        Jack-and-slide is used when a machine must travel across a floor or pad without a crane overhead.
        Hydraulic gantries are used when headroom is limited, when the pick is inside a building, or when a
        crane cannot set up with enough radius. Both methods depend on floor capacity, pick points, and a
        clear travel path. Photos of the door, the floor, and the machine nameplate prevent most quote
        revisions.
      </p>
      <h2 className="font-display text-3xl text-ink">Plant relocations</h2>
      <p>
        A plant relocation is a sequence, not a single pick. Machines are inventoried, utilities are locked
        out by the responsible trades, equipment is rigged out, transported, rigged in, and set. The first
        quote needs a machine list. Without weights, the crew days, trailer count, and lift method are
        guesses.
      </p>
      <h2 className="font-display text-3xl text-ink">Safety and planning standards</h2>
      <p>
        Rigging hardware is selected against the load and the hitch. Plans follow applicable OSHA
        requirements and ASME B30 practices for slings, shackles, and below-the-hook devices. Critical or
        tight-clearance moves get a written sequence before the crew mobilizes. The quote identifies
        exclusions such as electrical disconnect, concrete cutting, or roof opening unless those items are
        requested.
      </p>
    </ServiceArticle>
  );
}
