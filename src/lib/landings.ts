export type LandingFaq = { question: string; answer: string };
export type LandingSection = { heading: string; body: string };
export type LandingLink = { href: string; label: string };

export type LandingPage = {
  slug: string;
  path: string;
  name: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lede: string;
  defaultService: string;
  areaServed: { "@type": "City" | "AdministrativeArea"; name: string };
  sections: LandingSection[];
  faqs: LandingFaq[];
  related: LandingLink[];
};

const serviceLinks: LandingLink[] = [
  { href: "/services/crane-and-heavy-lift", label: "Crane and heavy lift" },
  { href: "/services/machinery-rigging", label: "Machinery rigging" },
  { href: "/services/heavy-equipment-hauling", label: "Heavy equipment hauling" },
  { href: "/services/millwright-services", label: "Millwright services" },
  { href: "/services/data-center-rigging", label: "Data center rigging" },
];

export const townPages: LandingPage[] = [
  {
    slug: "sweetwater-tx",
    path: "/locations/sweetwater-tx",
    name: "Sweetwater",
    title: "Crane & Rigging Quotes in Sweetwater, TX",
    description:
      "Crane, rigging, and machinery moving quotes for Sweetwater, TX jobsites. Send weight, access, and timeline for a written scope from the Abilene quote desk.",
    kicker: "Nolan County · I-20 west of Abilene",
    h1: "Crane rental coordination, rigging, and machinery moving in Sweetwater, TX",
    lede: "Sweetwater sits on I-20 west of Abilene, where energy, manufacturing, and commercial mechanical work often needs a crane plan, a rigging crew, or a machinery move. Send the load facts and the jobsite. You get a written quote, not a generic callback.",
    defaultService: "Crane and heavy lift",
    areaServed: { "@type": "City", name: "Sweetwater, TX" },
    sections: [
      {
        heading: "What Sweetwater searches usually mean on a jobsite",
        body: "People looking for crane rental in Sweetwater, a rigging company in Sweetwater, or machinery moving in Sweetwater are usually trying to unload, set, or relocate a heavy unit. The useful question is not a citywide rate. It is whether the crane can set up with enough radius, whether the ground can take the outriggers, and whether the machine has documented pick points. This page is written for those site facts.",
      },
      {
        heading: "Work that shows up around Nolan County",
        body: "Sweetwater quotes commonly involve compressors, process equipment, commercial chillers, generators, and industrial machines moving between shops, plants, and field sites. Wind-energy support work in the surrounding country can also need controlled lifts of turbine-related components or balance-of-plant equipment. The quote stays general until the actual load, access road, and set point are known. This site does not claim completed work for any named plant, wind farm, or owner.",
      },
      {
        heading: "I-20 access and the last miles into the site",
        body: "Most Sweetwater mobilizations use I-20 from the Abilene hub, then local industrial streets or lease roads. Highway access is only half the plan. Gate width, overhead lines, caliche or pad condition, and whether a trailer can turn around often decide the method. If the loaded combination is oversize, the haul quote lists TxDMV permit planning separately from the lift or set.",
      },
      {
        heading: "Crane package, rigging only, or machinery move",
        body: "Some Sweetwater requests need a crane, operator, rigging crew, and lift plan together. Others need rigging only because a crane is already on site. Indoor or low-headroom work may point to jack-and-slide or a hydraulic gantry instead of a crane. The written scope states who supplies each piece so a contractor can compare quotes without hidden gaps. No crane capacity chart is published here, because the right machine depends on weight, radius, and site geometry.",
      },
      {
        heading: "What to send with a Sweetwater quote request",
        body: "Send the equipment description, approximate weight, overall dimensions, pickup and set points, jobsite city or ZIP, and target timeline. Photos of the approach, the pad, and the nameplate prevent most revisions. Call (551) 206-7835 or use the form on this page. The request is stored with a reference ID.",
      },
    ],
    faqs: [
      {
        question: "Do you quote crane rental in Sweetwater, TX?",
        answer:
          "Quotes can cover a crane and rigging package, rigging only, or coordination with a crane already on the Sweetwater site. The written scope states who supplies the crane, operator, and rigging hardware. Capacity is matched to the load and radius after those facts are known.",
      },
      {
        question: "Can you move machinery to or from a Sweetwater shop or plant?",
        answer:
          "Yes. Machinery moving quotes cover unload, in-plant travel, and set when the floor, doors, and pick points can take the planned method. Millwright leveling or alignment can be added when the machine must be ready for startup.",
      },
      {
        question: "Is Sweetwater close enough to mobilize from Abilene?",
        answer:
          "Sweetwater is a regular I-20 mobilization west of Abilene. Travel is included in the quote after the jobsite, date window, and equipment needs are reviewed.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/projects/wind-farm-rigging", label: "Wind farm rigging" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/locations/big-spring-tx", label: "Big Spring crane and rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "midland-tx",
    path: "/locations/midland-tx",
    name: "Midland",
    title: "Crane & Rigging Quotes in Midland, TX",
    description:
      "Rigging company and machinery moving quotes for Midland, TX. Crane coordination, oilfield equipment moves, and written scopes when travel and permits fit.",
    kicker: "Midland County · Permian Basin · I-20",
    h1: "Rigging company, crane coordination, and machinery moving for Midland, TX",
    lede: "Midland jobs often involve oilfield and industrial equipment that cannot be treated as ordinary freight. Abilene Rigging quotes crane coordination, rigging, hauling, and machinery moving for Midland when the route, permits, and crew travel fit the schedule.",
    defaultService: "Other / not sure",
    areaServed: { "@type": "City", name: "Midland, TX" },
    sections: [
      {
        heading: "Midland search intent is usually equipment, not a storefront visit",
        body: "A search for a rigging company in Midland, crane rental in Midland, or machinery moving in Midland usually starts with a compressor, vessel, skid, generator, or plant machine that has to leave a yard or land on a pad. Midland is west of the Abilene hub on I-20. The quote treats travel, route, and site access as part of the scope rather than assuming a local yard on every request.",
      },
      {
        heading: "Oilfield and industrial loads common to the Permian",
        body: "Midland-area requests often name separators, compressors, pump packages, tanks, MCC buildings, and shop machinery. Those loads vary widely in weight, center of gravity, and whether they can be hauled assembled. The quote asks for nameplate weight, overall dimensions, and whether the unit must be disconnected, lifted, or only transported. This page does not invent fleet sizes, ton ratings, or completed Midland projects.",
      },
      {
        heading: "When a Midland quote is a haul, a lift, or both",
        body: "Some Midland work is an RGN or lowboy haul between yards. Some is a crane pick onto a prepared pad. Many jobs are both: load in one city, permit the route if needed, then set at the destination. Say which ends need a crane or rigging crew. A haul that ends at a dock is a different price from a haul that ends with a precision set.",
      },
      {
        heading: "Honest coverage from the Abilene hub",
        body: "Abilene Rigging is organized around Abilene and the Big Country. Midland quotes are written when the I-20 route, any oversize permits, and the crew window fit the date. If the site needs a same-day local crane already staged in Midland, say that in the notes so the scope can be compared fairly. The phone number and quote form stay the same as the rest of the site.",
      },
      {
        heading: "What to send for a Midland rigging or moving quote",
        body: "Send pickup and drop-off cities, loaded dimensions, weight, photos if available, and whether the unit is on a skid. Include lease-road or plant access notes. Use the form on this page or call (551) 206-7835.",
      },
    ],
    faqs: [
      {
        question: "Do you serve Midland from Abilene?",
        answer:
          "Midland quotes are written when the I-20 route, permits, and crew travel fit the schedule. Send the jobsite and date window so mobilization can be included in the written scope.",
      },
      {
        question: "Can you quote crane rental in Midland, TX?",
        answer:
          "Crane and heavy-lift quotes can include a crane package or rigging coordinated with a crane already on site. The plan depends on weight, radius, and ground conditions, not a published rental catalog.",
      },
      {
        question: "Do Midland oilfield loads need oversize permits?",
        answer:
          "If the loaded combination exceeds Texas legal size or weight, the haul quote lists TxDMV permit planning, route review, and escorts when the permit requires them.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/locations/big-spring-tx", label: "Big Spring crane and rigging" },
      { href: "/locations/odessa-tx", label: "Odessa rigging and machinery moving" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "haskell-tx",
    path: "/locations/haskell-tx",
    name: "Haskell",
    title: "Crane & Rigging Quotes in Haskell, TX",
    description:
      "Machinery moving, crane coordination, and rigging quotes for Haskell, TX. Agricultural, energy, and municipal equipment scopes from the Abilene quote desk.",
    kicker: "Haskell County · north of Abilene",
    h1: "Machinery moving, crane coordination, and rigging in Haskell, TX",
    lede: "Haskell jobs are often rural or small-industrial: a gin or processing machine, a generator, a municipal pump, or energy equipment that has to leave a yard and land on an uneven site. Send the load and the access facts for a written quote.",
    defaultService: "Machinery rigging",
    areaServed: { "@type": "City", name: "Haskell, TX" },
    sections: [
      {
        heading: "Haskell work is usually about access as much as weight",
        body: "Searches for crane rental in Haskell, a rigging company in Haskell, or machinery moving in Haskell often come from sites that are not paved industrial parks. County roads, narrow gates, overhead lines, and soft ground change the plan before anyone talks about crane size. The quote needs the nearest intersection or site address, not just the city name.",
      },
      {
        heading: "Agricultural, municipal, and energy equipment",
        body: "Haskell County requests commonly involve processing equipment, shop machines, generators, transformers, and pumps. Some units can roll or be winched. Others need a controlled pick. The written scope names the planned method and what the site must provide, such as a clear path or a prepared set point. This site does not claim named gin, city, or energy projects in Haskell.",
      },
      {
        heading: "Mobilizing north from Abilene",
        body: "Haskell sits north of Abilene. The haul or crew route may use US-277 or connecting farm-to-market roads depending on loaded height and width. If the combination is oversize, permit planning is listed separately. Rural last miles can add time even when the highway portion is simple.",
      },
      {
        heading: "When a crane is the wrong first assumption",
        body: "A crane is not automatic on a Haskell site. Limited setup room, soft shoulders, or an indoor bay can push the method toward a gantry, jack-and-slide, or a smaller pick with mats. The quote compares methods against the photos and dimensions you send. No tonnage chart is published, because radius and ground bearing decide the machine.",
      },
      {
        heading: "What to send with a Haskell quote request",
        body: "Send weight, dimensions, photos of the gate and set point, and whether the ground is dry and firm enough for a trailer or crane. Call (551) 206-7835 or use the form. Include the target date so rural access and travel can be planned.",
      },
    ],
    faqs: [
      {
        question: "Can you mobilize a crane or rigging crew to Haskell, TX?",
        answer:
          "Haskell quotes are written when the route, site access, and crew travel fit the schedule. Rural gates, road width, and ground conditions should be in the request.",
      },
      {
        question: "Do you move agricultural or municipal machinery in Haskell?",
        answer:
          "Yes, when the machine can be rigged safely and the site can take the trailer or lift equipment. Send make, weight, and photos of the pickup and set points.",
      },
      {
        question: "What if the Haskell site cannot support a crane?",
        answer:
          "The quote can compare a crane pick with gantry, jack-and-slide, or another controlled method. The written scope states the planned method and any site prep the owner must provide.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/locations/sweetwater-tx", label: "Sweetwater crane and rigging" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "big-spring-tx",
    path: "/locations/big-spring-tx",
    name: "Big Spring",
    title: "Crane & Rigging Quotes in Big Spring, TX",
    description:
      "Crane, rigging, and heavy equipment moving quotes for Big Spring, TX. I-20 industrial and energy jobs with written scopes from the Abilene quote desk.",
    kicker: "Howard County · I-20 between Sweetwater and Midland",
    h1: "Crane coordination, rigging, and machinery moving in Big Spring, TX",
    lede: "Big Spring sits on I-20 west of Sweetwater, where industrial, energy, and commercial equipment often has to move between yards, plants, and field sites. Quote the crane plan, the rigging, or the machinery move with the jobsite attached.",
    defaultService: "Heavy equipment hauling",
    areaServed: { "@type": "City", name: "Big Spring, TX" },
    sections: [
      {
        heading: "Big Spring is an I-20 industrial stop, not a copy of Abilene",
        body: "Searches for crane rental in Big Spring, a rigging company in Big Spring, or machinery moving in Big Spring usually involve a load that is already on the interstate corridor or needs to reach it. The city has industrial and energy activity, plus commercial mechanical work. The quote still depends on the actual site: yard, plant, or lease road.",
      },
      {
        heading: "Loads that typically need a plan",
        body: "Big Spring requests often name compressors, vessels, generators, commercial HVAC equipment, and shop machinery. Some units arrive on an RGN and still need a crane to set. Others only need transport. The form asks for weight and dimensions so the quote can separate haul, lift, and set instead of bundling a vague city price.",
      },
      {
        heading: "Corridor position between Sweetwater and Midland",
        body: "Crews and trailers moving to Big Spring typically use I-20 from Abilene through Sweetwater. That corridor is familiar for oversize planning, but the last miles still matter. Refinery-adjacent, plant, or lease-road access can add escort, orientation, or delivery-window constraints. Put those rules in the project notes. This site does not claim work for any named Big Spring facility.",
      },
      {
        heading: "Crane and rigging packages versus haul-only",
        body: "If the machine can be driven or winched onto a trailer and unloaded at a dock, the quote may be haul-focused. If the set point is a pad, a roof, or a tight bay, the quote adds lift planning and rigging. The written scope states who supplies the crane when a crane is required.",
      },
      {
        heading: "What to send for a Big Spring quote",
        body: "Send pickup and set cities, weight, loaded dimensions, and photos of access. Call (551) 206-7835 or use the form on this page. A reference ID is returned after the request is stored.",
      },
    ],
    faqs: [
      {
        question: "Do you quote crane rental in Big Spring, TX?",
        answer:
          "Crane and rigging packages can be quoted for Big Spring jobsites when the load, radius, and ground conditions are known. Rigging-only quotes are available when a crane is already on site.",
      },
      {
        question: "Can equipment be hauled between Big Spring and Abilene?",
        answer:
          "Yes. Heavy equipment hauling quotes cover I-20 moves and list TxDMV permit planning when the loaded combination exceeds legal limits.",
      },
      {
        question: "Is Big Spring covered with Sweetwater and Midland?",
        answer:
          "Big Spring is quoted as its own jobsite on the I-20 corridor. Nearby Sweetwater and Midland pages describe those cities separately so the access notes stay specific.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/locations/sweetwater-tx", label: "Sweetwater crane and rigging" },
      { href: "/locations/midland-tx", label: "Midland rigging and machinery moving" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "san-angelo-tx",
    path: "/locations/san-angelo-tx",
    name: "San Angelo",
    title: "Crane & Rigging Quotes in San Angelo, TX",
    description:
      "Rigging, crane coordination, and machinery moving quotes for San Angelo, TX. Manufacturing, energy, and commercial equipment scopes on the US-277 corridor.",
    kicker: "Tom Green County · US-277 southwest of Abilene",
    h1: "Rigging company, crane coordination, and machinery moving in San Angelo, TX",
    lede: "San Angelo work often mixes manufacturing, commercial mechanical equipment, and energy-related loads. Abilene Rigging quotes crane coordination, rigging, hauling, and millwright set for San Angelo jobsites when travel and site access fit the schedule.",
    defaultService: "Machinery rigging",
    areaServed: { "@type": "City", name: "San Angelo, TX" },
    sections: [
      {
        heading: "San Angelo searches usually point to a plant, roof, or yard",
        body: "A search for crane rental in San Angelo, a rigging company in San Angelo, or machinery moving in San Angelo is often a plant manager or contractor trying to set a machine, chiller, or generator. San Angelo is southwest of Abilene on US-277, a different corridor from the I-20 towns. The quote uses that route and the actual jobsite, not a generic West Texas paragraph.",
      },
      {
        heading: "Manufacturing and commercial mechanical work",
        body: "San Angelo requests commonly involve CNC machines, presses, rooftop units, chillers, and backup generators. Indoor machines need door widths, floor capacity, and pick points. Rooftop work needs crane reach and roof notes from the responsible contractor. The written scope separates rigging from electrical or mechanical startup.",
      },
      {
        heading: "US-277 mobilization and city access",
        body: "Crews and trailers typically reach San Angelo on US-277 from Abilene. Oversize loads still need permit planning when legal limits are exceeded. Downtown or campus-style sites can add delivery windows and escort rules. Put those constraints in the notes. This site does not claim work for any named San Angelo owner, campus, or base.",
      },
      {
        heading: "Millwright set after the machine is in place",
        body: "If the San Angelo machine must be leveled, aligned, anchored, or grouted, say so in the request. Rigging can place the machine; millwright work prepares it for the OEM startup checklist. Those scopes are quoted together only when both are requested.",
      },
      {
        heading: "What to send with a San Angelo quote",
        body: "Send the equipment facts, jobsite city or ZIP, and timeline. Photos of the dock, roof, or pad help. Call (551) 206-7835 or use the form on this page.",
      },
    ],
    faqs: [
      {
        question: "Do you provide rigging quotes for San Angelo, TX?",
        answer:
          "Yes. San Angelo quotes cover machinery rigging, crane coordination, hauling, and millwright set when the US-277 route and site access fit the schedule.",
      },
      {
        question: "Can you quote crane rental in San Angelo?",
        answer:
          "Crane and heavy-lift quotes can include a crane package or coordination with a crane already on site. The plan is based on weight, radius, and setup room.",
      },
      {
        question: "Do you move production machinery inside San Angelo plants?",
        answer:
          "Indoor machinery moves are quoted when doors, floors, and pick points can take the planned method. Send photos of the path from trailer to foundation.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/projects/data-center-construction", label: "Data center construction rigging" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/locations/brownwood-tx", label: "Brownwood crane and rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "snyder-tx",
    path: "/locations/snyder-tx",
    name: "Snyder",
    title: "Crane & Rigging Quotes in Snyder, TX",
    description:
      "Oilfield, crane, and machinery moving quotes for Snyder, TX. Rigging and hauling scopes for Scurry County jobsites on US-84 and nearby West Texas routes.",
    kicker: "Scurry County · US-84 northwest of Abilene",
    h1: "Oilfield rigging, crane coordination, and machinery moving in Snyder, TX",
    lede: "Snyder sits northwest of Abilene, where oilfield, energy, and industrial equipment often moves between yards and field sites. Send the load, the lease-road notes, and the timeline for a written quote.",
    defaultService: "Heavy equipment hauling",
    areaServed: { "@type": "City", name: "Snyder, TX" },
    sections: [
      {
        heading: "Snyder requests are often field equipment, not a warehouse dock",
        body: "Searches for crane rental in Snyder, a rigging company in Snyder, or machinery moving in Snyder frequently involve compressors, pumping units, tanks, or shop equipment that has to leave pavement. US-84 and connecting routes get the trailer close. The lease road, cattle guard, and pad condition decide whether the last mile is routine or a separate plan.",
      },
      {
        heading: "Oilfield and industrial loads around Scurry County",
        body: "Snyder quotes commonly name skids, vessels, generators, and fabrication-shop machines. Some loads can stay assembled. Others need a lift at one or both ends. The quote asks whether the unit is disconnected and whether a crane is required to load or set. This site does not claim completed work for any named Snyder operator or yard.",
      },
      {
        heading: "Northwest mobilization from Abilene",
        body: "Snyder is reached from Abilene on US-84 and related West Texas highways. Oversize combinations need permit planning. Wind and weather on open country roads can affect crane setup even when the haul itself is legal. Put weather windows and site orientation in the notes when they matter.",
      },
      {
        heading: "Rigging company scope versus haul-only",
        body: "If a Snyder job is transport only, the quote stays focused on trailer, route, and permits. If the unit must be picked, stood, or set on a foundation, the quote adds rigging and crane coordination. Mixing those scopes without saying so is how field jobs get delayed.",
      },
      {
        heading: "What to send with a Snyder quote request",
        body: "Send weight, dimensions, pickup and set locations, and photos of the lease road or yard. Call (551) 206-7835 or use the form. Include whether the site requires orientation or a delivery window.",
      },
    ],
    faqs: [
      {
        question: "Do you quote oilfield rigging in Snyder, TX?",
        answer:
          "Yes. Snyder quotes can cover loading, hauling, and setting oilfield and industrial equipment when access and weight are known. The written scope names the planned method.",
      },
      {
        question: "Can you quote crane rental in Snyder?",
        answer:
          "Crane coordination is quoted when the load and setup room require a pick. Rigging-only work is available if a crane is already on the Snyder site.",
      },
      {
        question: "Do Snyder lease roads change the quote?",
        answer:
          "Yes. Road width, turns, overhead lines, and pad condition affect trailer choice and whether a crane can set up. Send photos or a pin for the site.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/projects/wind-farm-rigging", label: "Wind farm rigging" },
      { href: "/locations/sweetwater-tx", label: "Sweetwater crane and rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "brownwood-tx",
    path: "/locations/brownwood-tx",
    name: "Brownwood",
    title: "Crane & Rigging Quotes in Brownwood, TX",
    description:
      "Machinery moving, crane coordination, and rigging quotes for Brownwood, TX. Plant, commercial, and industrial equipment scopes southeast of Abilene.",
    kicker: "Brown County · southeast of Abilene",
    h1: "Machinery moving, crane coordination, and rigging in Brownwood, TX",
    lede: "Brownwood jobs often involve plant machinery, commercial mechanical equipment, and industrial loads that need a controlled move rather than a forklift. Send the machine facts and the jobsite for a written quote from the Abilene desk.",
    defaultService: "Machinery rigging",
    areaServed: { "@type": "City", name: "Brownwood, TX" },
    sections: [
      {
        heading: "Brownwood search intent leans toward plants and commercial sites",
        body: "People searching crane rental in Brownwood, a rigging company in Brownwood, or machinery moving in Brownwood are often dealing with a production machine, a rooftop unit, or a generator. Brownwood is southeast of Abilene, with highway connections that are not the same as the I-20 westbound towns. The quote uses the actual route and site.",
      },
      {
        heading: "Plant and commercial equipment",
        body: "Brownwood requests commonly involve CNC machines, presses, packaging equipment, chillers, and standby generators. Indoor set work depends on door height, floor capacity, and whether the machine can be skated. Rooftop or yard picks depend on crane reach and setup room. This site does not claim named Brownwood plant or hospital projects.",
      },
      {
        heading: "Southeast mobilization",
        body: "Crews and trailers typically reach Brownwood on the highways southeast of Abilene, including US-67 and connecting routes. Oversize loads still need permit planning. Campus, hospital, or downtown sites may have delivery windows. Put those constraints in the project notes.",
      },
      {
        heading: "From unload to millwright set",
        body: "A Brownwood machinery move may stop at placement, or it may continue to leveling, alignment, and anchoring. Say which outcome you need. A machine sitting on the pad is not the same deliverable as a machine ready for the OEM startup checklist.",
      },
      {
        heading: "What to send with a Brownwood quote",
        body: "Send weight, dimensions, photos of the path and foundation, and the target date. Call (551) 206-7835 or use the form on this page.",
      },
    ],
    faqs: [
      {
        question: "Do you move machinery in Brownwood, TX?",
        answer:
          "Yes. Brownwood machinery moving quotes cover unload, in-plant travel, and set when the building and machine data support the planned method.",
      },
      {
        question: "Can you quote crane rental in Brownwood?",
        answer:
          "Crane and rigging packages are quoted when a pick is required. The scope states who supplies the crane and what site prep is needed.",
      },
      {
        question: "Is Brownwood covered from the Abilene hub?",
        answer:
          "Brownwood quotes are written when the southeast route and crew travel fit the schedule. Send the jobsite city or ZIP with the equipment facts.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/locations/san-angelo-tx", label: "San Angelo crane and rigging" },
      { href: "/services/millwright-services", label: "Millwright services" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
  {
    slug: "odessa-tx",
    path: "/locations/odessa-tx",
    name: "Odessa",
    title: "Crane & Rigging Quotes in Odessa, TX",
    description:
      "Rigging, crane coordination, and machinery moving quotes for Odessa, TX. Oilfield and industrial equipment scopes when Permian travel and permits fit.",
    kicker: "Ector County · Permian Basin · west of Midland",
    h1: "Rigging, crane coordination, and machinery moving for Odessa, TX",
    lede: "Odessa sits just west of Midland in the Permian Basin, where oilfield and industrial equipment often needs a haul, a lift, or both. Abilene Rigging quotes Odessa work when the I-20 route, permits, and crew travel fit the schedule.",
    defaultService: "Heavy equipment hauling",
    areaServed: { "@type": "City", name: "Odessa, TX" },
    sections: [
      {
        heading: "Odessa is a separate jobsite from Midland",
        body: "Searches for crane rental in Odessa, a rigging company in Odessa, or machinery moving in Odessa should not be answered with a Midland paragraph and a swapped city name. Yards, plants, and lease roads on the Odessa side of the metro have their own access. The quote uses the Odessa jobsite, the load, and the date window.",
      },
      {
        heading: "Permian equipment that usually needs a written scope",
        body: "Odessa requests often involve compressors, vessels, pump packages, MCC skids, and shop machinery. Weight, center of gravity, and whether the unit can be hauled assembled change the trailer and the lift. The form asks for those facts. This page does not publish crane charts, licenses, or completed Odessa project lists.",
      },
      {
        heading: "Westbound I-20 mobilization",
        body: "Odessa is farther west on I-20 than Midland. Travel time, oversize routing, and crew hours are part of the quote. If a local Odessa crane is already on site, say so. The scope can then focus on rigging, lift direction, and set rather than assuming a crane must mobilize from the Abilene hub.",
      },
      {
        heading: "Haul, lift, or turnkey set",
        body: "Some Odessa jobs are yard-to-yard transport. Others need a crane to load or set. A smaller number need millwright alignment after the machine is on the pad. Split those needs in the request so the written scope matches the work.",
      },
      {
        heading: "What to send with an Odessa quote",
        body: "Send pickup and drop-off cities, weight, dimensions, and access notes. Call (551) 206-7835 or use the form on this page.",
      },
    ],
    faqs: [
      {
        question: "Do you serve Odessa as well as Midland?",
        answer:
          "Odessa quotes are written when the I-20 route, permits, and crew travel fit the schedule. Odessa and Midland are quoted as separate jobsites.",
      },
      {
        question: "Can you quote crane rental in Odessa, TX?",
        answer:
          "Crane and rigging packages can be quoted when the load and setup conditions are known. Rigging-only quotes are available if a crane is already on site.",
      },
      {
        question: "Do Odessa oilfield hauls need permits?",
        answer:
          "If the loaded combination exceeds Texas legal size or weight, the quote lists TxDMV permit planning and escorts when required.",
      },
    ],
    related: [
      ...serviceLinks,
      { href: "/locations/midland-tx", label: "Midland rigging and machinery moving" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/service-areas", label: "All service areas" },
    ],
  },
];

export const projectPagesContent: LandingPage[] = [
  {
    slug: "data-center-construction",
    path: "/projects/data-center-construction",
    name: "Data center construction",
    title: "Data Center Construction Rigging Quotes",
    description:
      "Rigging and crane quotes for data center construction around Abilene, TX: chillers, transformers, generators, and switchgear set during the build.",
    kicker: "Construction-phase equipment placement",
    h1: "Data center construction rigging for Abilene-area builds",
    lede: "Data center construction creates a sequence of heavy deliveries: cooling equipment, transformers, switchgear, UPS systems, and generators arriving while pads, yards, and buildings are still changing. This page is for contractors who need a written rigging and crane scope during that build.",
    defaultService: "Data center rigging",
    areaServed: { "@type": "AdministrativeArea", name: "Abilene, Texas and the Big Country" },
    sections: [
      {
        heading: "How this page differs from equipment-placement quotes",
        body: "The data center rigging service page covers the machines themselves: pick points, pads, and energization windows. This construction page covers the jobsite while it is still a project. Laydown areas move. Crane swing that worked last week may be blocked by steel, duct bank, or a finished yard. The quote needs the current site plan, not only the equipment cut sheet.",
      },
      {
        heading: "Typical construction-phase lifts",
        body: "During a data center or power-adjacent build, quotes often cover setting chillers, cooling towers, transformers, generators, and switchgear lineups. Some units land on exterior pads. Others must enter a building after the shell is closed, which can push the method toward gantry or jack-and-slide. This site does not claim past work for any named campus, owner, or developer.",
      },
      {
        heading: "Coordination with the general contractor and trades",
        body: "Construction lifts sit between delivery and the electrical or mechanical contractor. Rigging covers the move and set. Termination, piping, and startup stay with those trades. Delivery windows, escort rules, and who controls the crane should be in the project notes so the written scope does not assume another contractor's work.",
      },
      {
        heading: "What changes the method on an active site",
        body: "Ground bearing, crane mats, underground utilities, and nearby energized equipment decide whether a crane can set up. Indoor travel depends on slab capacity and overhead clearance. If the pad is not ready, the quote should say whether the crew waits, resets, or returns. Incomplete site status is a common reason a construction lift has to be revised.",
      },
      {
        heading: "What to send during a data center build",
        body: "Send equipment weights, pad or room drawings if available, the current crane access notes, and the delivery window. Call (551) 206-7835 or use the form. Link the request to the data center rigging service page if the question is mainly about a specific machine.",
      },
    ],
    faqs: [
      {
        question: "Do you quote rigging during data center construction in Abilene?",
        answer:
          "Yes. Construction-phase quotes cover moving and setting heavy electrical and cooling equipment when weights, access, and the current site plan are known.",
      },
      {
        question: "Can a crane work on a data center site that is still being built?",
        answer:
          "Often yes, if setup room, ground bearing, and swing clearance are available. Active construction can remove that clearance, so the quote needs current site notes.",
      },
      {
        question: "Is this the same as the data center rigging service page?",
        answer:
          "The service page focuses on the equipment. This page focuses on construction sequencing, laydown, and trade handoffs. Both lead to the same quote form.",
      },
    ],
    related: [
      { href: "/services/data-center-rigging", label: "Data center rigging service" },
      { href: "/services/crane-and-heavy-lift", label: "Crane and heavy lift" },
      { href: "/services/heavy-equipment-hauling", label: "Heavy equipment hauling" },
      { href: "/locations/sweetwater-tx", label: "Sweetwater crane and rigging" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
      { href: "/projects/wind-farm-rigging", label: "Wind farm rigging" },
    ],
  },
  {
    slug: "wind-farm-rigging",
    path: "/projects/wind-farm-rigging",
    name: "Wind farm rigging",
    title: "Wind Farm & Turbine Rigging Quotes",
    description:
      "Wind farm and wind turbine rigging quotes for West Texas jobsites: component handling, pad access, and crane coordination for turbine and plant equipment.",
    kicker: "Turbine components and balance-of-plant lifts",
    h1: "Wind farm and wind turbine rigging for West Texas jobsites",
    lede: "Wind work around the Big Country and nearby West Texas counties often means rural pads, long components, and crane setups that depend on weather and ground conditions. Quote turbine-related handling and balance-of-plant lifts with the site facts attached.",
    defaultService: "Crane and heavy lift",
    areaServed: { "@type": "AdministrativeArea", name: "West Texas wind and energy jobsites" },
    sections: [
      {
        heading: "What wind farm rigging usually includes",
        body: "Wind farm quotes can involve handling turbine components, transformers, switchgear, generators, and other balance-of-plant equipment. Tower sections, nacelles, and blades are specialized loads with OEM lift instructions. The quote stays general until those instructions, weights, and the pad layout are provided. This site does not claim completed work on any named wind farm.",
      },
      {
        heading: "Rural access is part of the lift plan",
        body: "Wind sites are often reached by lease roads that were built for construction traffic, not for an unplanned crane move. Road width, turning radius, overhead lines, and pad compaction decide whether a crane can set up where the pick is needed. Photos and a site pin are more useful than the county name alone.",
      },
      {
        heading: "Crane coordination on a turbine pad",
        body: "A turbine or transformer pick depends on radius, boom clearance, and ground bearing. Mats, exclusion zones, and a single lift director matter when other trades are on the pad. If a crane is already contracted for the turbine erection, the rigging quote can cover supporting lifts or component handling instead of duplicating that crane. No tonnage capacity is published here.",
      },
      {
        heading: "Weather, wind, and schedule windows",
        body: "Crane work on open West Texas sites is sensitive to wind and lightning rules in the lift plan. A date window is more useful than a single hour when the site is exposed. Put weather constraints and any owner orientation requirements in the notes.",
      },
      {
        heading: "What to send with a wind rigging request",
        body: "Send component or equipment weights, OEM lift notes if available, pad location, and access photos. Nearby town pages for Sweetwater, Snyder, and Haskell describe those corridors. Call (551) 206-7835 or use the form on this page.",
      },
    ],
    faqs: [
      {
        question: "Do you quote wind turbine rigging in West Texas?",
        answer:
          "Wind-related quotes are written when the component or equipment data, pad access, and crane needs are known. OEM lift instructions should be included when they exist.",
      },
      {
        question: "Can you handle balance-of-plant equipment as well as turbine parts?",
        answer:
          "Yes. Transformers, switchgear, and other balance-of-plant units are quoted with the same weight, access, and set-point facts used on other energy jobs.",
      },
      {
        question: "Do wind sites near Sweetwater or Snyder use the same quote form?",
        answer:
          "Yes. Use this page or the town page, and put the jobsite city or nearest intersection in the form so mobilization can be planned.",
      },
    ],
    related: [
      { href: "/services/crane-and-heavy-lift", label: "Crane and heavy lift" },
      { href: "/services/heavy-equipment-hauling", label: "Heavy equipment hauling" },
      { href: "/services/data-center-rigging", label: "Data center rigging" },
      { href: "/locations/sweetwater-tx", label: "Sweetwater crane and rigging" },
      { href: "/locations/snyder-tx", label: "Snyder oilfield and rigging" },
      { href: "/projects/oilfield-energy-rigging", label: "Oilfield and energy rigging" },
    ],
  },
  {
    slug: "oilfield-energy-rigging",
    path: "/projects/oilfield-energy-rigging",
    name: "Oilfield and energy rigging",
    title: "Oilfield & Energy Rigging Quotes",
    description:
      "Oilfield and energy rigging quotes for West Texas: compressors, vessels, skids, and generators moved or set with a written crane and hauling scope.",
    kicker: "Compressors, vessels, skids, and field equipment",
    h1: "Oilfield and energy rigging for West Texas yards and field sites",
    lede: "Oilfield and energy work around Abilene and the Permian edge often means compressors, vessels, skids, and generators moving between shops, yards, and lease roads. Quote the haul, the lift, or the set with the equipment facts attached.",
    defaultService: "Other / not sure",
    areaServed: { "@type": "AdministrativeArea", name: "Abilene, Texas and West Texas energy jobsites" },
    sections: [
      {
        heading: "Oilfield rigging is a load-and-access problem",
        body: "Energy quotes usually start with a named unit: compressor package, separator, tank, pump skid, transformer, or generator. The useful facts are weight, dimensions, pick points, and whether the unit is disconnected. A yard with a dock is a different job from a lease road with a narrow cattle guard. This site does not claim work for any named operator or plant.",
      },
      {
        heading: "From shop floor to field pad",
        body: "Some energy equipment is built or repaired in a shop and then hauled to a field site. The quote may include rig-out, RGN or lowboy transport, permit planning, and rig-in. Say which ends need a crane. Loading a vessel with unknown center of gravity is not quoted from a photo alone.",
      },
      {
        heading: "Corridors that show up on these requests",
        body: "Oilfield and energy moves around this market often use I-20, US-83, US-84, and US-277. Town pages for Snyder, Midland, Odessa, Big Spring, and Sweetwater describe those corridors in more detail. Oversize combinations need TxDMV permit planning. The haul page covers legal limits; this page focuses on the energy equipment and field set.",
      },
      {
        heading: "Safety framing without invented credentials",
        body: "Lift and rigging plans are written around applicable OSHA requirements and ASME B30 practices. The quote identifies the planned method, exclusion zone, and who supplies the crane or trailer. This site does not publish licenses, reviews, or a crane capacity list.",
      },
      {
        heading: "What to send with an oilfield or energy quote",
        body: "Send the equipment description, weight, dimensions, pickup and set locations, and whether the unit is on a skid. Call (551) 206-7835 or use the form. Include lease-road photos when the site is off pavement.",
      },
    ],
    faqs: [
      {
        question: "Do you quote oilfield equipment rigging around Abilene and West Texas?",
        answer:
          "Yes. Quotes cover compressors, vessels, skids, and related energy equipment when weight, access, and the pickup and set points are known.",
      },
      {
        question: "Can the quote include both hauling and the field set?",
        answer:
          "Yes. Say whether each end needs a crane or rigging crew. Haul-only and lift-and-set are different scopes.",
      },
      {
        question: "Which towns have their own oilfield or energy pages?",
        answer:
          "Snyder, Midland, Odessa, Big Spring, and Sweetwater have town pages. This project page covers the equipment type across those corridors.",
      },
    ],
    related: [
      { href: "/services/heavy-equipment-hauling", label: "Heavy equipment hauling" },
      { href: "/services/crane-and-heavy-lift", label: "Crane and heavy lift" },
      { href: "/services/machinery-rigging", label: "Machinery rigging" },
      { href: "/locations/snyder-tx", label: "Snyder oilfield and rigging" },
      { href: "/locations/midland-tx", label: "Midland rigging and machinery moving" },
      { href: "/locations/odessa-tx", label: "Odessa rigging and machinery moving" },
      { href: "/projects/wind-farm-rigging", label: "Wind farm rigging" },
    ],
  },
];

export function getTownPage(slug: string): LandingPage | undefined {
  return townPages.find((page) => page.slug === slug);
}

export function getProjectPage(slug: string): LandingPage | undefined {
  return projectPagesContent.find((page) => page.slug === slug);
}
