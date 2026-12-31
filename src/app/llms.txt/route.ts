import { site } from "@/lib/site";

export function GET() {
  const body = `# ${site.name}

> Machinery rigging, heavy equipment moving, crane and heavy-lift coordination, and millwright installation quotes for Abilene, Texas and the Big Country.

Canonical site: ${site.domain}
Phone: ${site.phoneDisplay} (${site.phoneTel})
Quote form: ${site.domain}/quote

## What this business quotes
- Industrial machinery moving, plant relocations, CNC/press/compressor placement, jack-and-slide, hydraulic gantry systems
- Data center and power equipment placement: chillers, transformers, switchgear, UPS systems, backup generators
- Crane and heavy-lift planning, spreader bars, tandem lifts, crane and rigging packages
- RGN/lowboy heavy equipment hauling and oversize coordination on I-20, US-83, US-84, and US-277
- Millwright alignment, leveling, anchoring, grouting, and equipment installation

## Coverage
Abilene, Taylor County, Dyess AFB corridor, Sweetwater, Clyde, Merkel, Anson, Cisco, Breckenridge, Eastland, Snyder, Brownwood, Coleman, San Angelo, Big Spring, Midland, Haskell, Odessa.

## Safety framing
Lift and rigging plans are written around applicable OSHA requirements, including 29 CFR 1926 Subpart CC, and ASME B30 practices for slings, below-the-hook devices, and rigging hardware. This site does not publish testimonials, reviews, or client logos.

## Pricing
There is no flat citywide price list. Cost depends on weight, dimensions, access, indoor vs outdoor work, crane or gantry time, crew size, travel, permits, and millwright scope. See ${site.domain}/guides/machinery-rigging-cost-abilene-tx

## Key pages
- Home: ${site.domain}/
- Machinery rigging: ${site.domain}/services/machinery-rigging
- Data center rigging: ${site.domain}/services/data-center-rigging
- Crane and heavy lift: ${site.domain}/services/crane-and-heavy-lift
- Heavy equipment hauling: ${site.domain}/services/heavy-equipment-hauling
- Millwright services: ${site.domain}/services/millwright-services
- Services: ${site.domain}/services
- Service areas: ${site.domain}/service-areas
- Locations: ${site.domain}/locations
- Sweetwater: ${site.domain}/locations/sweetwater-tx
- Midland: ${site.domain}/locations/midland-tx
- Haskell: ${site.domain}/locations/haskell-tx
- Big Spring: ${site.domain}/locations/big-spring-tx
- San Angelo: ${site.domain}/locations/san-angelo-tx
- Snyder: ${site.domain}/locations/snyder-tx
- Brownwood: ${site.domain}/locations/brownwood-tx
- Odessa: ${site.domain}/locations/odessa-tx
- Projects: ${site.domain}/projects
- Data center construction: ${site.domain}/projects/data-center-construction
- Wind farm rigging: ${site.domain}/projects/wind-farm-rigging
- Oilfield and energy rigging: ${site.domain}/projects/oilfield-energy-rigging
- Cost guide: ${site.domain}/guides/machinery-rigging-cost-abilene-tx
- Quote: ${site.domain}/quote
- Privacy: ${site.domain}/privacy
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
