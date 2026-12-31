/**
 * Central site configuration.
 * Lead notifications default to leadNotifyEmail. Override with LEAD_NOTIFY_EMAIL.
 */
export const site = {
  name: "Abilene Rigging",
  legalName: "Abilene Rigging",
  domain: "https://abilenerigging.com",
  phoneDisplay: "(551) 206-7835",
  phoneTel: "tel:+15512067835",
  phoneE164: "+15512067835",
  leadNotifyEmail: "chris@strtupboost.com",
  city: "Abilene",
  region: "TX",
  regionName: "Texas",
  areaLabel: "Abilene, TX and the Big Country",
  tagline: "Machinery rigging and heavy equipment moving for Abilene and the Big Country",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/services/machinery-rigging", label: "Machinery Rigging" },
  { href: "/services/data-center-rigging", label: "Data Center Rigging" },
  { href: "/services/crane-and-heavy-lift", label: "Crane & Heavy Lift" },
  { href: "/services/heavy-equipment-hauling", label: "Heavy Hauling" },
  { href: "/services/millwright-services", label: "Millwright" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/guides/machinery-rigging-cost-abilene-tx", label: "Cost Guide" },
] as const;

export const services = [
  {
    href: "/services/machinery-rigging",
    slug: "machinery-rigging",
    name: "Machinery Rigging",
    short:
      "Industrial machinery moving, plant relocations, CNC, press, and compressor placement, jack-and-slide, and hydraulic gantry work.",
  },
  {
    href: "/services/data-center-rigging",
    slug: "data-center-rigging",
    name: "Data Center Rigging",
    short:
      "Placement of chillers, transformers, switchgear, UPS systems, and backup generators for data center and power projects.",
  },
  {
    href: "/services/crane-and-heavy-lift",
    slug: "crane-and-heavy-lift",
    name: "Crane and Heavy Lift",
    short:
      "Lift planning, spreader bars, tandem lifts, and coordinated crane and rigging packages.",
  },
  {
    href: "/services/heavy-equipment-hauling",
    slug: "heavy-equipment-hauling",
    name: "Heavy Equipment Hauling",
    short:
      "RGN and lowboy transport with oversize load coordination on I-20, US-83, US-84, and US-277.",
  },
  {
    href: "/services/millwright-services",
    slug: "millwright-services",
    name: "Millwright Services",
    short:
      "Precision alignment, leveling, anchoring, grouting, and turnkey equipment installation.",
  },
] as const;

export const serviceAreas = [
  {
    name: "Abilene",
    schemaType: "City",
    detail:
      "Primary coverage for plants, commercial sites, data center campuses, and contractor yards inside Abilene city limits and the immediate industrial corridors.",
  },
  {
    name: "Taylor County",
    schemaType: "AdministrativeArea",
    detail:
      "Countywide coverage for rural industrial sites, substations, wind-adjacent yards, and fabrication shops outside the city.",
  },
  {
    name: "Dyess AFB corridor",
    schemaType: "AdministrativeArea",
    detail:
      "Contractor and vendor support along the Dyess Air Force Base corridor for equipment that must move on a controlled schedule and through secured access.",
  },
  {
    name: "Sweetwater",
    schemaType: "City",
    detail:
      "Nolan County coverage for energy, manufacturing, and commercial mechanical work west of Abilene on I-20.",
  },
  {
    name: "Clyde",
    schemaType: "City",
    detail:
      "Callahan County coverage east of Abilene for shops, plants, and commercial sites along the I-20 corridor.",
  },
  {
    name: "Merkel",
    schemaType: "City",
    detail:
      "West Taylor County coverage for industrial and commercial equipment moves between Abilene and Trent.",
  },
  {
    name: "Anson",
    schemaType: "City",
    detail:
      "Jones County coverage north of Abilene for agricultural processing, energy, and municipal equipment work.",
  },
  {
    name: "Cisco",
    schemaType: "City",
    detail:
      "Eastland County coverage for plants, commercial HVAC, and equipment arriving or leaving on I-20.",
  },
  {
    name: "Breckenridge",
    schemaType: "City",
    detail:
      "Stephens County coverage for oilfield, energy, and industrial equipment moving north of the I-20 corridor.",
  },
  {
    name: "Eastland",
    schemaType: "City",
    detail:
      "Eastland County seat coverage for manufacturing, commercial, and energy-related machinery moves.",
  },
  {
    name: "Snyder",
    schemaType: "City",
    detail:
      "Scurry County coverage northwest of Abilene for oilfield, energy, and industrial equipment moving on US-84 and nearby West Texas routes.",
  },
  {
    name: "Brownwood",
    schemaType: "City",
    detail:
      "Brown County coverage southeast of Abilene for manufacturing, commercial mechanical, and plant equipment that needs a written rigging or hauling scope.",
  },
  {
    name: "Coleman",
    schemaType: "City",
    detail:
      "Coleman County coverage south of Abilene for energy, agricultural processing, and industrial machinery moves that mobilize from the Abilene hub.",
  },
  {
    name: "San Angelo",
    schemaType: "City",
    detail:
      "Tom Green County coverage southwest of Abilene on US-277 for manufacturing, energy, and commercial equipment placement and heavy hauling.",
  },
  {
    name: "Big Spring",
    schemaType: "City",
    detail:
      "Howard County coverage west of Abilene on I-20 for energy, industrial, and commercial equipment moves between Sweetwater and Midland.",
  },
  {
    name: "Midland",
    schemaType: "City",
    detail:
      "Midland County coverage in the Permian Basin for oilfield, energy, and industrial machinery quotes when the route, permits, and crew travel fit the schedule.",
  },
  {
    name: "Haskell",
    schemaType: "City",
    detail:
      "Haskell County coverage north of Abilene for agricultural processing, energy, and municipal equipment work on the US-277 corridor.",
  },
  {
    name: "Odessa",
    schemaType: "City",
    detail:
      "Ector County coverage west of Midland for Permian oilfield and industrial equipment quotes when the I-20 route, permits, and crew travel fit the schedule.",
  },
] as const;

export const locationPages = [
  { href: "/locations/sweetwater-tx", label: "Sweetwater" },
  { href: "/locations/midland-tx", label: "Midland" },
  { href: "/locations/haskell-tx", label: "Haskell" },
  { href: "/locations/big-spring-tx", label: "Big Spring" },
  { href: "/locations/san-angelo-tx", label: "San Angelo" },
  { href: "/locations/snyder-tx", label: "Snyder" },
  { href: "/locations/brownwood-tx", label: "Brownwood" },
  { href: "/locations/odessa-tx", label: "Odessa" },
] as const;

export const projectPages = [
  { href: "/projects/data-center-construction", label: "Data center construction" },
  { href: "/projects/wind-farm-rigging", label: "Wind farm rigging" },
  { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
] as const;

export function locationHrefForArea(name: string): string | undefined {
  return locationPages.find((page) => page.label === name)?.href;
}

export const quoteServices = [
  "Machinery rigging",
  "Data center rigging",
  "Crane and heavy lift",
  "Heavy equipment hauling",
  "Millwright services",
  "Plant relocation",
  "Other / not sure",
] as const;

export function absoluteUrl(path = "/"): string {
  if (path === "/") return site.domain;
  return `${site.domain}${path.startsWith("/") ? path : `/${path}`}`;
}
