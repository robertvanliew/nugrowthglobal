export interface SupplyItem {
  item: string;
  specs: string;
  unit: string;
}

export interface SupplyCategory {
  slug: string;
  name: string;
  /** Three example items for the home grid */
  examples: [string, string, string];
  /** One line for the overview and the capability statement */
  summary: string;
  /** NAICS codes, first is the matching code */
  naics: string[];
  /** PSC and NIGP codes; shown only when company.codesVerified is true */
  psc: string[];
  nigp: string[];
  title: string;
  metaDescription: string;
  /** First paragraph: a direct, quotable answer */
  intro: string;
  items: SupplyItem[];
  note?: string;
}

export const sourcingStatement =
  "Supplied through authorized distributors. Manufacturer and part documentation provided on request.";

export const categories: SupplyCategory[] = [
  {
    slug: "hardware-fasteners",
    name: "Hardware and fasteners",
    examples: ["Bolts, nuts and washers", "Screws and anchors", "Hand and power tools"],
    summary: "Bolts, screws, nuts, washers, anchors, hand and power tools, general hardware.",
    naics: ["423710"],
    psc: ["5305", "5306", "5310"],
    nigp: ["320-00", "445-00", "450-00"],
    title: "Hardware and Fasteners for Government Buyers | Nugrowth Global LLC",
    metaDescription:
      "Bolts, nuts, screws, anchors, threaded rod, hand and power tools and general hardware for government maintenance and facilities teams. Quoted within one business day by Nugrowth Global LLC, a Virginia small business.",
    intro:
      "Nugrowth Global supplies hardware and fasteners to government maintenance, facilities and fleet teams: hex bolts and cap screws, nuts and washers, machine and sheet-metal screws, concrete anchors, threaded rod, hand and power tools and general hardware. Send a part number, a drawing callout or a list of sizes, and we quote to that exact spec.",
    items: [
      { item: "Hex bolts and cap screws", specs: "Grade 2, 5 and 8; SAE and metric; plain, zinc or stainless", unit: "Each; box of 50 or 100" },
      { item: "Nuts and washers", specs: "Hex, nylon-insert lock and flange nuts; flat and split-lock washers", unit: "Box of 100" },
      { item: "Machine and sheet-metal screws", specs: "Phillips, slotted, square and Torx drives; zinc or stainless", unit: "Box of 100" },
      { item: "Concrete and drywall anchors", specs: "Wedge, sleeve, drop-in and plastic anchors", unit: "Box of 25 to 100" },
      { item: "Threaded rod and fittings", specs: "1/4 to 3/4 in. diameter, zinc or stainless, couplers and nuts", unit: "Each, by length" },
      { item: "Hand tools", specs: "Wrenches, sockets, drivers, pliers, hammers, measuring tools", unit: "Each; set" },
      { item: "Power tools and accessories", specs: "Cordless drills and drivers, batteries, bits and blades", unit: "Each; kit" },
      { item: "General hardware", specs: "Hinges, hasps, padlocks, chain, cable ties", unit: "Each; package" },
    ],
  },
  {
    slug: "safety-ppe",
    name: "Safety gear and PPE",
    examples: ["Work and disposable gloves", "Eye and hearing protection", "First aid and portable lighting"],
    summary: "Gloves, eye and hearing protection, first-aid and safety supplies, portable lighting.",
    naics: ["423840"],
    psc: ["6230"],
    nigp: ["345-00"],
    title: "Safety Gear and PPE for Government Buyers | Nugrowth Global LLC",
    metaDescription:
      "Work and disposable gloves, safety glasses, hearing protection, respirators, first aid kits and portable lighting for government agencies. Quoted within one business day by Nugrowth Global LLC, a Virginia small business.",
    intro:
      "Nugrowth Global supplies safety gear and personal protective equipment to federal, state and local buyers: disposable and cut-resistant gloves, safety glasses and goggles, hearing protection, N95 respirators, first aid kits and portable lighting. Tell us the task, the sizes and the quantity, and we quote items with the ratings your requirement names.",
    items: [
      { item: "Disposable gloves", specs: "Nitrile or vinyl, 4 to 8 mil, powder-free, exam or industrial grade, sizes S to XL", unit: "Box of 100; case of 10 boxes" },
      { item: "Cut-resistant and work gloves", specs: "ANSI/ISEA 105 cut levels A2 to A6, coated knit, leather, cold-weather", unit: "Pair; dozen pairs" },
      { item: "Eye and face protection", specs: "Safety glasses and goggles to ANSI Z87.1, face shields", unit: "Each; box of 12" },
      { item: "Hearing protection", specs: "Disposable foam plugs, banded plugs, earmuffs, rated by NRR", unit: "Box of 200 pairs; each" },
      { item: "Respiratory protection", specs: "NIOSH-approved N95 disposable respirators", unit: "Box of 20" },
      { item: "First aid and safety supplies", specs: "ANSI/ISEA Z308.1 first aid kits and refills, eyewash, spill kits", unit: "Each; case" },
      { item: "Portable lighting", specs: "Flashlights, headlamps and rechargeable work lights, batteries", unit: "Each" },
    ],
  },
  {
    slug: "workwear-uniforms",
    name: "Workwear and uniforms",
    examples: ["Work and duty uniforms", "High-visibility apparel", "Coveralls and outerwear"],
    summary: "Work and duty uniforms, high-visibility and protective apparel.",
    naics: ["424350"],
    psc: ["8415"],
    nigp: ["200-00"],
    title: "Workwear and Uniforms for Government Buyers | Nugrowth Global LLC",
    metaDescription:
      "Work and duty uniforms, high-visibility apparel, coveralls and protective outerwear for public works, facilities and field crews. Quoted within one business day by Nugrowth Global LLC, a Virginia small business.",
    intro:
      "Nugrowth Global supplies workwear and uniforms to public works, facilities and field crews: work and duty uniforms, high-visibility apparel rated to ANSI/ISEA 107, coveralls and protective outerwear. Send the size run and any color or decoration standard, and we quote matching garments.",
    items: [
      { item: "Work shirts and pants", specs: "Poly-cotton twill, sizes S to 5XL, regular and tall", unit: "Each" },
      { item: "Duty uniforms", specs: "Uniform shirts, trousers and polos; embroidery or name tapes to your standard", unit: "Each; set" },
      { item: "High-visibility apparel", specs: "ANSI/ISEA 107 Type R Class 2 and 3 vests, shirts and jackets", unit: "Each" },
      { item: "Coveralls", specs: "Cotton or poly-cotton; flame-resistant options", unit: "Each" },
      { item: "Disposable protective apparel", specs: "Microporous or polypropylene coveralls, sizes M to 4XL", unit: "Case of 25" },
      { item: "Outerwear and rain gear", specs: "Insulated jackets, bib overalls, PVC rain suits", unit: "Each" },
    ],
    note:
      "For Department of Defense requirements that call for U.S.-made textiles, tell us in your request and we will quote compliant items only.",
  },
  {
    slug: "janitorial-paper",
    name: "Janitorial and paper supplies",
    examples: ["Can liners and towels", "Toilet and facial tissue", "Cleaners and hand soap"],
    summary: "Cleaning supplies, can liners, towels, tissue and disposable paper products.",
    naics: ["423850", "424130"],
    psc: ["8540"],
    nigp: ["485-00", "640-00"],
    title: "Janitorial and Paper Supplies for Government Buyers | Nugrowth Global LLC",
    metaDescription:
      "Can liners, paper towels, toilet tissue, cleaners, disinfectants and hand soap for schools, offices and public buildings. Quoted within one business day by Nugrowth Global LLC, a Virginia small business.",
    intro:
      "Nugrowth Global supplies janitorial and paper products to the facilities teams of schools, offices and public buildings: can liners, paper towels, toilet and facial tissue, cleaners and disinfectants, hand soap and cleaning tools. Send your dispenser types, sizes and monthly usage, and we quote products that fit them.",
    items: [
      { item: "Can liners", specs: "LLDPE or high-density, 7 to 60 gal., by mil or micron thickness", unit: "Case of 250 to 500" },
      { item: "Paper towels", specs: "Roll and folded towels; sizes matched to your dispensers", unit: "Case" },
      { item: "Toilet and facial tissue", specs: "Standard and jumbo rolls, 1- and 2-ply; recycled content options", unit: "Case" },
      { item: "Cleaners and disinfectants", specs: "EPA-registered disinfectants, neutral floor cleaners, glass cleaners; concentrates", unit: "Gallon; case of 4" },
      { item: "Hand soap and sanitizer", specs: "Foam and liquid refills, bulk and cartridge", unit: "Each; case" },
      { item: "Cleaning tools", specs: "Mops, buckets, microfiber cloths, floor pads, brooms", unit: "Each; package" },
      { item: "Disposable paper and plastic", specs: "Cups, plates, napkins, cutlery, food-service film", unit: "Case" },
    ],
  },
];
