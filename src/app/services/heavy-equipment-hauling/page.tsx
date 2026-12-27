import { ServiceArticle } from "@/components/ServiceArticle";
import { haulingFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Heavy Equipment Hauling in Abilene, TX",
  description:
    "RGN and lowboy heavy equipment hauling with oversize load coordination on I-20, US-83, US-84, and US-277 for Abilene and the Big Country.",
  path: "/services/heavy-equipment-hauling",
});

export default function HeavyHaulingPage() {
  return (
    <ServiceArticle
      path="/services/heavy-equipment-hauling"
      name="Heavy Equipment Hauling"
      kicker="RGN, lowboy, and oversize transport"
      title="Heavy equipment hauling along I-20 and the Big Country highways"
      lede="Quote RGN and lowboy transport for machinery and construction equipment, with Texas oversize permit planning when the loaded combination exceeds legal limits."
      defaultService="Heavy equipment hauling"
      faqs={haulingFaqs}
    >
      <p>
        Heavy equipment hauling moves machines that cannot travel as ordinary freight. Around Abilene the
        usual corridors are I-20, US-83, US-84, and US-277, with Loop 322 and local industrial streets on
        the last miles. The trailer, the route, and the permit status all depend on loaded width, height,
        length, and weight.
      </p>
      <h2 className="font-display text-3xl text-ink">RGN and lowboy transport</h2>
      <p>
        Removable gooseneck and lowboy trailers keep deck height down so tall machines stay closer to legal
        height. The trailer is matched to the machine&apos;s loaded weight and axle needs. Loading method
        matters: some equipment drives on, some must be craned or winched. Say which applies in the quote
        request.
      </p>
      <h2 className="font-display text-3xl text-ink">Texas legal limits and permits</h2>
      <p>
        TxDMV lists the usual no-permit limits as 8 feet 6 inches wide, 14 feet high, and 80,000 pounds
        gross, with additional axle and length limits. Loads over those limits need an oversize or
        overweight permit, an authorized route, and escorts when the permit requires them. Width over 20
        feet, height over 18 feet 11 inches, or length over 125 feet generally requires a route inspection
        before the permit is issued. The haul quote lists those items separately when they apply.
      </p>
      <h2 className="font-display text-3xl text-ink">What the quote needs</h2>
      <p>
        Provide make and model, loaded dimensions with attachments, weight, pickup and drop-off cities, and
        the date window. Note gate widths, overhead lines, and whether a crane or rigging crew is needed at
        either end. A haul that ends at a dock is a different job from a haul that ends with a machine set
        on a pad.
      </p>
      <h2 className="font-display text-3xl text-ink">Honest scope</h2>
      <p>
        This site quotes hauling and the related rigging. It does not publish a carrier USDOT number or
        claim a specific fleet size. The written quote identifies the transport method, permit planning,
        and any load or unload work included in the price.
      </p>
    </ServiceArticle>
  );
}
