export interface CompanyContact {
  companyName: string;
  tagline: string;
  phonePrimary: string;
  phoneMobile: string;
  email: string;
  addressShort: string;
  addressFull: string;
  hours: string;
  whatsappNumber: string;
  whatsappUrl: string;
  gstNote: string;
}

export const COMPANY_CONTACT: CompanyContact = {
  companyName: 'ASTER ENGINEERING',
  tagline: 'Instrumentation is the perfect source',
  phonePrimary: '+91 20 2769 4820',
  phoneMobile: '+91 9881233606',
  email: 'astervalves@rediffmail.com',
  addressShort: 'Talawade, Pune, India 411062',
  addressFull: 'Gat No. 78, Jyotiba Nagar, Talawade MIDC Road, Pune – 411062, Maharashtra, India',
  hours: 'Mon – Sat · 09:00 AM – 06:30 PM · Thursday Closed',
  whatsappNumber: '919881233606',
  whatsappUrl:
    'https://wa.me/919881233606?text=Hello%20Aster%20Engineering%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20industrial%20valves%20and%20fittings.',
  gstNote: 'Established 2006 · Talawade Industrial Belt, Pune',
};

export const MEDIA_ASSETS = {
  logo: '/assets/aistudio/1000196639_e2a386cdee2dbf5b166cb2f2520529de-10_2_2025__9_37_18_AM_9c014ee4.png',
  hero: '/assets/aistudio/Gemini_Generated_Image_f1aioof1aioof1ai_7e46904b.png',
  cncFacility: '/src/assets/images/about_cnc_facility_1795783134091.jpg',
  valvesManifolds: '/src/assets/images/product_valves_manifolds_1795783133726.jpg',
  tubeFittings: '/src/assets/images/product_tube_fittings_1795783133327.jpg',
  industriesPlant: '/src/assets/images/industries_plant_piping_1795783134805.jpg',
};

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
  standard: string;
}

/**
 * Hero Slideshow Images (auto-advances every 4.5 seconds).
 * Add, remove, or reorder slide entries here—any new image placed in `public/assets/`
 * or `src/assets/` can be listed below.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/Gemini_Generated_Image_f1aioof1aioof1ai_7e46904b.png',
    alt: 'Precision CNC-machined SS316 needle valves, 5-way manifolds, and double compression tube fittings manufactured by Aster Engineering Pune',
    caption: '5-Valve Manifolds, Needle Valves & Twin-Ferrule Fittings',
    standard: 'ASME B16.34 · MSS SP-99',
  },
  {
    src: '/src/assets/images/product_valves_manifolds_1795783133726.jpg',
    alt: 'High-pressure stainless steel instrumentation valves and multi-port valve manifolds by Aster Engineering Pune',
    caption: 'Instrumentation Ball, Needle & Multi-Way Manifolds',
    standard: 'Up to 10,000 PSI · Hydrotested',
  },
  {
    src: '/src/assets/images/product_tube_fittings_1795783133327.jpg',
    alt: 'Double compression twin-ferrule stainless steel tube fittings and connectors by Aster Engineering',
    caption: 'Double Compression Tube Fittings & Connectors',
    standard: 'Metric & Fractional ODT',
  },
  {
    src: '/src/assets/images/about_cnc_facility_1795783134091.jpg',
    alt: 'In-house CNC and VMC precision machining center at Aster Engineering Talawade Pune',
    caption: 'In-House CNC & VMC Machining Floor · Talawade, Pune',
    standard: 'ISO 9001:2015 · ±0.01 mm',
  },
];

export type ProductCategory =
  | 'All'
  | 'Instrumentation Valves'
  | 'Manifolds'
  | 'Fittings & Tubes';

export interface ProductItem {
  id: string;
  code: string;
  category: Exclude<ProductCategory, 'All'>;
  section?: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  imageAlt: string;
  summary: string;
  cardSummary?: string;
  pressureRating: string;
  tempRange?: string;
  materials: string;
  sizeRange?: string;
  endConnections: string;
  standards: string;
  features?: string[];
  applications: string[];
  relatedIds: string[];
  image: string;
}

export interface ProductSectionMeta {
  id: string;
  label: string;
  description?: string;
}

export interface ProductCatalogMeta {
  id: Exclude<ProductCategory, 'All'>;
  label: string;
  description: string;
  varieties: string[];
  sections?: ProductSectionMeta[];
}

export const PRODUCT_CATALOGS: ProductCatalogMeta[] = [
  {
    id: 'Instrumentation Valves',
    label: 'Instrumentation Valves',
    description: 'Precision isolation, control & non-return valves',
    varieties: [
      'Ball Valves',
      'Gauge Valves',
      'Needle Valves',
      'Check Valves',
      'Bleed & Purge Valves',
    ],
    sections: [
      {
        id: 'ball-valves',
        label: 'Ball Valves',
        description: 'Quarter-turn instrumentation and process ball valves',
      },
      {
        id: 'gauge-valves',
        label: 'Gauge Valves',
        description: 'Precision pressure gauge isolation, bleed, and block valves',
      },
      {
        id: 'needle-valves',
        label: 'Needle Valves',
        description: 'Tapered-stem precision throttling and bubble-tight shut-off valves',
      },
    ],
  },
  {
    id: 'Manifolds',
    label: 'Manifolds',
    description: 'Block, bleed & differential pressure valve manifolds',
    varieties: [
      '2-Way Manifold Valves',
      '3-Way Manifold Valves',
      '5-Way Manifold Valves',
      'Direct & Remote Mount',
    ],
  },
  {
    id: 'Fittings & Tubes',
    label: 'Fittings & Tubes',
    description: 'Tube fittings, pipe fittings & steam accessories',
    varieties: [
      'Double Compression Tube Fittings',
      'Instrumentation Pipe Fittings',
      'Hydraulic Fittings',
      'Condensate Pots & Siphon Tubes',
      'Pressure Snubbers',
    ],
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  ...PRODUCT_CATALOGS.map((c) => c.id),
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'two-way-ball-valve-pn-400-screwed-ends',
    code: 'AE-BV-PN400',
    category: 'Instrumentation Valves',
    section: 'ball-valves',
    name: 'Two Way Ball Valve – PN 400 Screwed Ends',
    seoTitle:
      'Two Way Ball Valve PN 400 Screwed Ends Pune | High Pressure Ball Valve – Aster Engineering',
    seoDescription:
      'High-pressure Two Way Ball Valve PN 400 with screwed NPT, BSPP & BSPT ends in A 105, SS 304, SS 316, Monel & Hastelloy C276. Heat-code traceable and 100% tested.',
    imageAlt:
      'Two Way Ball Valve PN 400 Screwed Ends in stainless steel with blue handles by Aster Engineering Pune',
    summary:
      'Two-way instrumentation ball valve rated PN 400, with BSP or NPT screwed ends in sizes 1/4-inch to 2-inch.',
    pressureRating: 'Up to PN 400',
    materials: 'A 105, SS 304, SS 316, Monel, Hastelloy C276',
    endConnections: 'Screwed Ends — NPT, BSPP, BSPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Two-way full/standard bore design for efficient flow and isolation.',
      'Quarter-turn operation for quick and easy ON/OFF control.',
      'PN 400 pressure rating for high-pressure service.',
      'Screwed/threaded end connections for easy installation.',
      'Low operating torque with smooth valve operation.',
      'Available in various materials.',
      'Wide range of seat and seal materials for different process conditions.',
      'Compact and robust construction for space-constrained installations.',
    ],
    applications: [
      'High-pressure hydraulic systems',
      'Instrumentation and process lines',
      'Oil & gas applications',
      'Chemical and petrochemical industries',
      'Pressure testing systems',
    ],
    relatedIds: [
      'two-way-ball-valve-pn-200-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/assets/aistudio/image_da2ce339.png',
  },
  {
    id: 'two-way-ball-valve-pn-200-screwed-ends',
    code: 'AE-BV-PN200',
    category: 'Instrumentation Valves',
    section: 'ball-valves',
    name: 'Two Way Ball Valve – PN 200 Screwed Ends',
    seoTitle:
      'Two Way Ball Valve PN 200 Screwed Ends Pune | High Pressure Ball Valve – Aster Engineering',
    seoDescription:
      'Robust Two Way Ball Valve PN 200 with screwed NPT, BSPP & BSPT ends in A 105, SS 304, SS 316, Monel & Hastelloy C276. Heat-code traceable and 100% tested.',
    imageAlt:
      'Two Way Ball Valve PN 200 Screwed Ends in stainless steel with blue handles by Aster Engineering Pune',
    summary:
      'Two-way instrumentation ball valve rated PN 200, with BSP or NPT screwed ends in sizes 1/4-inch to 1-inch.',
    pressureRating: 'Up to PN 200',
    materials: 'A 105, SS 304, SS 316, Monel, Hastelloy C276',
    endConnections: 'Screwed Ends — NPT, BSPP, BSPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Two-way full/standard bore design for efficient flow and isolation.',
      'Quarter-turn operation for quick and easy ON/OFF control.',
      'PN 200 pressure rating for high-pressure service.',
      'Screwed/threaded end connections for easy installation.',
      'Low operating torque with smooth valve operation.',
      'Available in various materials.',
      'Wide range of seat and seal materials for different process conditions.',
      'Compact and robust construction for space-constrained installations.',
    ],
    applications: [
      'High-pressure hydraulic systems',
      'Instrumentation and process lines',
      'Oil & gas applications',
      'Chemical and petrochemical industries',
      'Pressure testing systems',
    ],
    relatedIds: [
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/assets/aistudio/image_da2ce339.png',
  },
  {
    id: 'two-way-ball-valve-double-ferrule-tube-ends',
    code: 'AE-BV-DFT',
    category: 'Instrumentation Valves',
    section: 'ball-valves',
    name: 'Two Way Ball Valve Double Ferrule Tube Ends',
    seoTitle:
      'Two Way Ball Valve Double Ferrule Tube Ends Pune | Aster Engineering',
    seoDescription:
      'Compact Two Way Ball Valve with Double Ferrule Tube Ends rated up to 3000 psig in A 105, SS 304, SS 316 & Brass. Heat-code traceable and 100% tested.',
    imageAlt:
      'Two Way Ball Valve Double Ferrule Tube Ends in stainless steel with blue handle by Aster Engineering Pune',
    summary:
      'Two-way instrumentation ball valve with double-ferrule compression tube ends, metric 6–16 mm and 1/4-inch to 1-inch.',
    pressureRating: 'Up to 3000 psig',
    materials: 'A 105, SS 304, SS 316, Brass',
    endConnections: 'Double Ferrule Tube Ends',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Two-way, quarter-turn operation',
      'Double-ferrule tube ends for reliable, leak-tight connections',
      'Compact and lightweight construction',
      'Excellent resistance to vibration and tube movement',
      'Low operating torque with smooth operation',
      'Available in various materials, sizes, and pressure ratings',
      'Suitable for high-pressure instrumentation and process applications',
      'Easy installation, maintenance, and removal',
    ],
    applications: [
      'Instrumentation and impulse lines',
      'Hydraulic systems',
      'Pneumatic systems',
      'Gas and liquid sampling',
      'Process control systems',
    ],
    relatedIds: [
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-pn-200-screwed-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/assets/aistudio/image_def3ef5b.png',
  },
  {
    id: 'three-way-switching-service-ball-valve',
    code: 'AE-BV-3WAY',
    category: 'Instrumentation Valves',
    section: 'ball-valves',
    name: 'Three-Way Switching Service Ball Valve',
    seoTitle:
      'Three-Way Switching Service Ball Valve Pune | 3000 PSIG 3-Way Ball Valve – Aster Engineering',
    seoDescription:
      'Three-Way Switching Service Ball Valve rated to 3000 PSIG (-29 °C to +204 °C) with FNPT, BSPP, BSPT & ODT double-ferrule ends in A 105, SS 304, SS 316 & Brass. Heat-code traceable and 100% tested.',
    imageAlt:
      'Three-Way Switching Service Ball Valve in stainless steel with blue directional handle by Aster Engineering Pune',
    summary:
      'Three-way switching-service ball valve with 180° stem rotation for mixing and changeover duty, panel-mountable, 3 mm to 3/4-inch.',
    pressureRating: 'Up to 3000 PSIG',
    tempRange: '-29 °C to +204 °C',
    materials: 'A 105, SS 304, SS 316, BRASS',
    sizeRange: '3 mm to 12 mm · 1/8" to 3/4"',
    endConnections: 'FNPT, BSPP, BSPT, ODT (Double-Ferrule Tube Ends)',
    standards: 'Heat-code traceable · 100% tested · Fugitive emission testing available',
    features: [
      'Three-port configuration for flow switching and diversion',
      'Available in L-port or T-port flow patterns',
      '180° stem rotation for quick changeover or mixing duty with panel-mount provision',
      'Compact and robust construction for reliable service',
      'Low operating torque and smooth operation',
      'Wide range of materials and pressure ratings',
      'Various end connections available as per requirement',
      'Positive shut-off with low leakage',
    ],
    applications: [
      'Flow direction switching',
      'Pipeline selection and changeover',
      'Instrumentation and hydraulic systems',
      'Process isolation and bypass arrangements',
      'Sampling and drain systems',
    ],
    relatedIds: [
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-pn-200-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
    ],
    image: '/assets/aistudio/image_01c1e29a.png',
  },
  {
    id: 'four-way-switching-service-ball-valve',
    code: 'AE-BV-4WAY',
    category: 'Instrumentation Valves',
    section: 'ball-valves',
    name: 'Four-Way Switching Service Ball Valve',
    seoTitle:
      'Four-Way Switching Service Ball Valve Pune | 3000 PSIG Multi-Port Ball Valve – Aster Engineering',
    seoDescription:
      'Four-Way Switching Service Ball Valve rated to 3000 PSIG (-29 °C to +204 °C) with 90° quarter-turn operation, FNPT, BSPP, BSPT & ODT double-ferrule ends in A 105, SS 304, SS 316 & Brass. NACE-compliant option, heat-code traceable and 100% tested.',
    imageAlt:
      'Four-Way Switching Service Ball Valve in stainless steel with blue directional handle by Aster Engineering Pune',
    summary:
      'Four-way switching-service ball valve with 90° stem rotation and low operating torque, panel-mountable, 3 mm to 3/4-inch.',
    pressureRating: 'Up to 3000 PSIG',
    tempRange: '-29 °C to +204 °C',
    materials: 'A 105, SS 304, SS 316, BRASS',
    sizeRange: '3 mm to 12 mm · 1/8" to 3/4"',
    endConnections: 'FNPT, BSPP, BSPT, ODT (Double-Ferrule Tube Ends)',
    standards: 'Heat-code traceable · 100% tested · NACE-compliant construction available',
    features: [
      'Four-way flow switching for directing process media between multiple flow paths.',
      'Multi-port ball design enables efficient flow-path selection and changeover.',
      'Quick quarter-turn operation for fast and reliable switching.',
      'Positive flow isolation with reliable sealing between selected ports.',
      'Low operating torque for smooth and easy operation.',
      'Compact construction helps reduce installation space and weight.',
      'Multiple port configurations available as per application requirements.',
      'NACE-compliant construction available for sour-service applications.',
      'Can be customized for specific switching sequences and flow patterns.',
    ],
    applications: [
      'Process flow switching',
      'Sampling and instrumentation systems',
      'Hydraulic and pneumatic circuits',
      'Oil & Gas and petrochemical plants',
      'Chemical processing',
      'Process skids and manifolds',
      'Changeover and bypass arrangements',
    ],
    relatedIds: [
      'three-way-switching-service-ball-valve',
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
    ],
    image: '/assets/aistudio/image_0e593bd7.png',
  },
  {
    id: 'needle-valves-screwed-bonnet-male-female-ends',
    code: 'AE-NV-SB-MF',
    category: 'Instrumentation Valves',
    section: 'needle-valves',
    name: 'Needle Valves – Screwed Bonnet Design, Male × Female Ends',
    seoTitle:
      'Needle Valves Screwed Bonnet Design Male × Female Ends Pune | 6000 PSIG – Aster Engineering',
    seoDescription:
      'Needle Valve with Screwed Bonnet Design and Male × Female NPT, BSPP, BSPT & SW ends rated up to 6000 psig in CS, SS 304, SS 316, Duplex, Super Duplex, Inconel 625/825 & Hastelloy C276. Heat-code traceable and 100% tested.',
    imageAlt:
      'Needle Valves Screwed Bonnet Design Male × Female Ends in stainless steel with T-bar handles by Aster Engineering Pune',
    summary:
      'The Needle Valve features a tapered needle-shaped stem that gradually enters or withdraws from the valve seat, allowing fine and repeatable flow adjustment. The screwed bonnet design securely retains the stem assembly and packing components, ensuring reliable performance and maintenance.',
    cardSummary:
      'Needle Valves with a screwed bonnet design and Male × Female end connections are engineered for precise flow regulation and dependable shut-off in instrumentation and process systems.',
    pressureRating: 'Up to 6000 psig',
    materials:
      'CS, SS 304, SS 316, Duplex, Super Duplex, Inconel 625, Inconel 825, Hastelloy C276',
    endConnections: 'Male × Female Ends — NPT, BSPP, BSPT, SW',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Robust screwed bonnet construction for reliable service.',
      'Precise flow regulation through tapered needle stem design.',
      'Bubble-tight shut-off capability.',
      'Male × Female threaded end connections for simple installation.',
      'Non-rotating stem tip minimizes seat wear and extends service life.',
      'Blow-out resistant stem design for enhanced safety.',
      'Replaceable packing for easy maintenance and extended valve life.',
    ],
    applications: [
      'Instrument Isolation',
      'Sampling Systems',
      'Hydraulic & Pneumatic Systems',
      'Oil & Gas Processing',
      'Chemical & Petrochemical Plants',
      'Power Generation',
    ],
    relatedIds: [
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/assets/aistudio/Gemini_Generated_Image_hg0vfxhg0vfxhg0v_067a81e4.png',
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  headline: string;
  description: string;
  recommendedHardware: string;
  materialFocus: string;
  pressureClass: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'oil-gas',
    index: '01',
    name: 'Oil & Gas',
    headline: 'Sour-service & upstream instrumentation integrity',
    description:
      'Engineered to withstand hydrocarbon line surges, H2S exposure, and offshore vibration across wellheads, compressor stations, and refinery tank farms.',
    recommendedHardware: 'Monoflange DBB Valves · 5-Valve Manifolds · Double-Ferrule Tube Fittings',
    materialFocus: 'NACE MR0175 SS 316L, Duplex F51 & Monel 400',
    pressureClass: 'Up to 10,000 PSI (689 bar)',
  },
  {
    id: 'chemical',
    index: '02',
    name: 'Chemical & Petrochemical',
    headline: 'Corrosion-resistant flow isolation & dosing control',
    description:
      'Tight fugitive-emission stem packing and corrosion-proof alloy options built for aggressive acids, solvents, and continuous reactor monitoring.',
    recommendedHardware: 'Needle Valves · PTFE-Seated Ball Valves · Forged Pipe Fittings',
    materialFocus: 'SS 316L, Hastelloy C-276 & PTFE / PEEK Seat Options',
    pressureClass: '3,000 – 6,000 PSI · Vacuum to High Pressure',
  },
  {
    id: 'power',
    index: '03',
    name: 'Power Generation',
    headline: 'High-temperature steam & boiler feedwater reliability',
    description:
      'Grafoil-packed manifolds, condensate pots, and gauge root valves engineered for thermal cycling in thermal, captive, and cogeneration power plants.',
    recommendedHardware: 'Condensate Pots · High-Temp Needle Valves · Syphons & Root Valves',
    materialFocus: 'ASTM A182 F316, Alloy Steel F11/F22 & Grafoil Packing',
    pressureClass: 'Class 1500 – 2500 · Up to +538 °C',
  },
  {
    id: 'instrumentation',
    index: '04',
    name: 'Process Instrumentation',
    headline: 'Zero-leak impulse lines & OEM analyzer panels',
    description:
      'Gauge-verified threads and twin-ferrule bite seals ensuring repeatable, drift-free calibration for pressure transmitters, flow meters, and PLC skids.',
    recommendedHardware: '2/3/5-Valve Manifolds · Bulkhead Unions · Calibration Bleed Valves',
    materialFocus: 'Bar-Stock SS 316, Brass & Silver-Plated Anti-Galling Nuts',
    pressureClass: '0.01 mm Dimensional Repeatability',
  },
];

export interface AdvantageItem {
  number: string;
  title: string;
  detail: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'In-House CNC & VMC Machining',
    detail:
      'Complete bar-stock turning, multi-axis milling, and precision threading executed under one roof in Talawade, Pune—eliminating subcontract delays.',
  },
  {
    number: '02',
    title: '100% Hydrostatic & Pneumatic Testing',
    detail:
      'Every valve and manifold undergoes shell testing at 1.5× rated working pressure and nitrogen bubble-tight seat testing prior to dispatch.',
  },
  {
    number: '03',
    title: 'Certified Raw Material Traceability',
    detail:
      'Machined exclusively from mill-certified ASTM A276 / A479 bar stock and A182 forgings with EN 10204 3.1 test certificates available on request.',
  },
  {
    number: '04',
    title: 'Rapid Turnaround & Scheduled OEM Supply',
    detail:
      'Dedicated buffer stock of standard SS316 manifolds and twin-ferrule fittings enables 48–72 hour dispatch for urgent plant shutdowns.',
  },
  {
    number: '05',
    title: 'Thread & Dimensional Verification',
    detail:
      'Strict Go/No-Go API/NPT/BSP thread gauging and calibrated digital metrology ensure seamless assembly on site without galling or weeping.',
  },
  {
    number: '06',
    title: 'Direct Engineering & Custom Drawings',
    detail:
      'Speak directly with Pune manufacturing engineers—not generic call centers—for custom port orientations, special alloys, and OEM skid kits.',
  },
];

export interface TeamPhotoConfig {
  title: string;
  subtitle: string;
  caption: string;
  locationLabel: string;
  /**
   * How to add your team group photo:
   * 1. Place the horizontal/landscape image file in `public/team/` (e.g., `public/team/aster-team.jpg`)
   * 2. Set `photo: '/team/aster-team.jpg'` below (recommended 16:9 or 2:1 horizontal photo)
   */
  photo: string;
  alt: string;
}

export const TEAM_PHOTO: TeamPhotoConfig = {
  title: 'Our Team',
  subtitle:
    'Skilled machinists, quality inspectors, and engineers behind every valve, manifold, and tube fitting manufactured at Aster Engineering.',
  caption: 'Aster Engineering Team · Gat No. 78, Jyotibanagar, Talawade, Pune',
  locationLabel: 'Talawade, Pune · Est. 2006',
  photo: '',
  alt: 'Aster Engineering manufacturing and engineering team at Talawade, Pune facility',
};

