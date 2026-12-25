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
  hero: '/assets/aistudio/IMG_20261202_142835157.jpg_99fc4e83.jpeg',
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
  objectPosition?: string;
  imageFilterClass?: string;
}

/**
 * Hero Slideshow Images (auto-advances every 4.5 seconds).
 * Add, remove, or reorder slide entries here—any new image placed in `public/assets/`
 * or `src/assets/` can be listed below.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/IMG_20261202_142835157.jpg_99fc4e83.jpeg',
    alt: 'Aster Engineering manufacturing facility entrance at Gat No. 78, Jyotibanagar, Talawade, Pune',
    caption: 'Aster Engineering Facility · Talawade, Pune',
    standard: 'ISO 9001:2015 · Gat No. 78, Jyotibanagar',
    imageFilterClass: 'brightness-90',
  },
  {
    src: '/assets/aistudio/image_249f6f60.png',
    alt: 'Aster laser-marked stainless steel double-ferrule tube fittings, union tees, connectors, reducers, and caps by Aster Engineering Pune',
    caption: 'Aster Branded Tube Fittings, Tees, Unions & Connectors',
    standard: 'SS 316 · Double-Ferrule · 100% Tested',
  },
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
  | 'Tube Fittings & Connectors';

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
  galleryImages?: string[];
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
      '4-Way Manifold Valves',
      '5-Way Manifold Valves',
      'Direct & Remote Mount',
    ],
  },
  {
    id: 'Tube Fittings & Connectors',
    label: 'Tube Fittings & Connectors',
    description: 'Tube fittings, pipe fittings & connectors',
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
  {
    id: 'five-valve-manifold',
    code: 'AE-MV-5WAY',
    category: 'Manifolds',
    name: '5-Valve Manifold',
    seoTitle:
      '5-Valve Manifold Pune | 6000 & 10,000 PSIG 5-Way Manifold Valve – Aster Engineering',
    seoDescription:
      '5-Valve Manifold combining dual isolation valves, dual equalizing valves, and one bleed/vent valve up to 6000 & 10,000 psig with NPT, BSPP & BSPT ends in CS, SS 304, SS 316, Duplex, Super Duplex, Inconel & Hastelloy C276. Heat-code traceable and 100% tested.',
    imageAlt:
      '5-Valve Manifold in SS 316 stainless steel with five T-bar handles and NPT connections by Aster Engineering Pune',
    summary:
      'Designed for high-reliability differential pressure systems, our 5-valve manifold combines dual isolation valves, dual equalizing valves, and a single bleed/vent valve into a compact, unified unit.',
    pressureRating: 'Up to 6000 psig & 10,000 psig',
    materials:
      'CS, SS 304, SS 316, Duplex, Super Duplex, Inconel 625, Inconel 825, Hastelloy C276',
    endConnections: 'NPT, BSPP, BSPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Two isolation valves, two equalizing valves, and one bleed valve.',
      'Complete transmitter isolation and calibration capability.',
      'Built-in venting and pressure release functionality.',
      'Simplifies commissioning and maintenance procedures.',
      'Minimizes installation space and leak paths.',
      'Precision-machined valve seats for reliable sealing.',
    ],
    applications: [
      'Differential pressure transmitters',
      'Custody transfer systems',
      'Refinery and petrochemical plants',
      'Offshore and onshore oil & gas facilities',
      'Power generation instrumentation',
      'Process control and automation systems',
    ],
    relatedIds: [
      'needle-valves-screwed-bonnet-male-female-ends',
      'two-way-ball-valve-pn-400-screwed-ends',
      'two-way-ball-valve-double-ferrule-tube-ends',
    ],
    image: '/src/assets/images/five_valve_manifold_aster_v2_1796204816007.jpg',
  },
  {
    id: 'four-valve-manifold',
    code: 'AE-MV-4WAY',
    category: 'Manifolds',
    name: '4-Valve Manifold',
    seoTitle:
      '4-Valve Manifold Pune | 6000 PSIG DP Transmitter Manifold – Aster Engineering',
    seoDescription:
      '4-Valve Manifold providing two block, one vent, and one equalise valve for DP transmitter installations up to ≤ 6000 psig in SS 316 and Duplex with NPT connections by Aster Engineering Pune.',
    imageAlt:
      '4-Valve Manifold in stainless steel for differential pressure transmitter installations by Aster Engineering Pune',
    summary:
      'A 4-valve manifold gives two block, one vent and one equalise valve for DP transmitter installations.',
    pressureRating: 'Up to ≤ 6000 psig',
    materials: 'SS 316, Duplex',
    endConnections: 'NPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Two block valves, one vent valve, and one equalise valve in one compact block.',
      'Engineered specifically for differential pressure (DP) transmitter installations.',
      'Enables transmitter isolation, pressure equalising, calibration, and safe venting.',
      'Precision-machined valve seats minimize potential leak paths.',
      'Rated up to ≤ 6000 psig in SS 316 and Duplex body materials.',
    ],
    applications: [
      'Differential pressure (DP) transmitter installations',
      'Transmitter isolation, zeroing, and calibration',
      'Oil & gas and petrochemical instrumentation lines',
      'Power generation and chemical process control',
    ],
    relatedIds: [
      'five-valve-manifold',
      'needle-valves-screwed-bonnet-male-female-ends',
      'two-way-ball-valve-pn-400-screwed-ends',
    ],
    image: '/src/assets/images/four_valve_manifold_aster_1796205520843.jpg',
  },
  {
    id: 'three-valve-manifold',
    code: 'AE-MV-3WAY',
    category: 'Manifolds',
    name: '3-Valve Manifold',
    seoTitle:
      '3-Valve Manifold Pune | 6000 & 10,000 PSIG 3-Way Manifold Valve – Aster Engineering',
    seoDescription:
      '3-Valve Manifold with two isolation valves and one equalizing or bleed/vent valve, rated up to 6000 & 10,000 psig with NPT, BSPP & BSPT ends in CS, SS 304, SS 316, Duplex, Super Duplex, Inconel & Hastelloy C276 by Aster Engineering Pune.',
    imageAlt:
      '3-Valve Manifold in stainless steel with blue isolation collars, green equalizing collar, and Aster logo marking by Aster Engineering Pune',
    summary:
      'A 3-valve manifold is a compact industrial assembly designed to safely control, isolate, and service pressure instruments. Depending on the system setup, it features either two isolation valves and one equalizing valve to balance pressures and calibrate differential pressure transmitters, or two isolation valves and one bleed/vent valve to safely release trapped media before removing pressure gauges.',
    pressureRating: 'Up to 6000 psig & 10,000 psig',
    materials:
      'CS, SS 304, SS 316, Duplex, Super Duplex, Inconel 625, Inconel 825, Hastelloy C276',
    endConnections: 'NPT, BSPP, BSPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Designed specifically for differential pressure transmitters.',
      'Enables safe transmitter calibration and zero adjustment.',
      'Protects transmitter from pressure surges and over-range conditions.',
      'Compact and lightweight construction.',
    ],
    applications: [
      'Differential pressure transmitters',
      'Flow measurement systems',
      'Filter monitoring systems',
      'Hydraulic systems',
      'Chemical injection systems',
      'Instrument air systems',
      'Oil & gas process instrumentation',
      'Utility and process isolation points',
    ],
    relatedIds: [
      'five-valve-manifold',
      'four-valve-manifold',
      'needle-valves-screwed-bonnet-male-female-ends',
    ],
    image: '/src/assets/images/three_valve_manifold_aster_1796205706611.jpg',
  },
  {
    id: 'two-valve-manifold',
    code: 'AE-MV-2WAY',
    category: 'Manifolds',
    name: '2-Valve Manifold',
    seoTitle:
      '2-Valve Manifold Pune | 6000 & 10,000 PSIG Block & Bleed Manifold – Aster Engineering',
    seoDescription:
      '2-Valve Block & Bleed Manifold with one isolation valve and one bleed/vent valve rated up to 6000 & 10,000 psig with NPT, BSPP, BSPT, ASME B16.5 & API 6A Flange ends in CS, SS 304, SS 316, Duplex, Inconel & Hastelloy C276 by Aster Engineering Pune.',
    imageAlt:
      '2-Valve Manifold in stainless steel with Aster logo marking for pressure gauges and static transmitters by Aster Engineering Pune',
    summary:
      'The 2-Valve Manifold consists of one isolation valve and one bleed (vent) valve mounted within a single body. Aster Engineering Block & Bleed Manifolds provide reliable isolation and venting for pressure instruments, enabling safe maintenance and calibration. Available with pressure ratings up to 420 bar (6,092 psi) as standard and up to 689 bar (10,000 psi) for high-pressure applications, they offer a compact, durable, and efficient instrumentation solution.',
    pressureRating: 'Up to 6000 psig & 10,000 psig',
    materials:
      'CS, SS 304, SS 316, Duplex, Super Duplex, Inconel 625, Inconel 825, Hastelloy C276',
    endConnections: 'NPT, BSPP, BSPT, ASME B16.5 Flange, API 6A Flange',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Compact one-piece body construction.',
      'Available in direct-mount and remote-mount configurations.',
      'Low operating torque for smooth operation.',
      'Suitable for high-pressure and high-temperature applications.',
    ],
    applications: [
      'Pressure gauges',
      'Static pressure transmitters',
      'Hydraulic systems',
      'Chemical injection systems',
      'Instrument air systems',
      'Oil & gas process instrumentation',
      'Utility and process isolation points',
    ],
    relatedIds: [
      'three-valve-manifold',
      'four-valve-manifold',
      'five-valve-manifold',
    ],
    image: '/src/assets/images/two_valve_manifold_aster_1796205951086.jpg',
  },
  {
    id: 'three-way-pressure-instrument-manifold',
    code: 'AE-MV-2MNV',
    category: 'Manifolds',
    name: 'Three-Way Pressure Instrument Manifold',
    seoTitle:
      'Three-Way Pressure Instrument Manifold Pune | Model 2 MNV & Angle Type II – Aster Engineering',
    seoDescription:
      'Three-Way Pressure Instrument Manifold (Straight Model No. 2 MNV and Angle Type II) tested to 620 kg/cm² body / 413 kg/cm² seat with NPT, BSP & NBSW ends in A 105, SS 304, SS 316, F316, Monel & Hastelloy by Aster Engineering Pune.',
    imageAlt:
      'Three-Way Pressure Instrument Manifold in stainless steel with Aster logo marking, Straight Model 2 MNV and Angle Type II configurations by Aster Engineering Pune',
    summary:
      'Two valve manifold is designed in a single block with female screwed inlet and outlet port combining isolation valve and calibration / vent valve. Generally used on static pressure transmitters, switches or gauges. Two patterns are offered: Straight type (Model No. 2 MNV) takes process, gauge and drain in line, while Angle Type II puts the gauge in line with the drain/vent and brings the process in at a right angle—both measuring 70 mm across the block, 98 mm to the first valve centre and 110 mm overall across listed port combinations. Ports are 1/2" and 3/4" NPT (F) and 1/2" BSP (F), with 1/2" and 3/4" nipple butt / socket weld process ends available against female NPT gauge and drain ports (drain port also available at 1/4" when process and gauge ports are 1/2").',
    cardSummary:
      'Single-block pressure instrument manifold combining isolation and calibration/vent valves in Straight (Model 2 MNV) and Angle Type II patterns for static transmitters, switches, and gauges.',
    pressureRating: 'Up to 620 kg/cm² body / 413 kg/cm² seat (hydrostatic test)',
    materials: 'A 105, A 479 SS304, A 479 SS316, A182 Gr F 316 SS, Monel, Hastelloy',
    sizeRange: '1/2" & 3/4" NPT (F), 1/2" BSP (F), 1/4" Drain option',
    endConnections: 'NPT, BSP, NBSW (Nipple Butt / Socket Weld)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Straight (Model No. 2 MNV) and Angle Type II patterns',
      'Female screwed process, gauge and drain ports',
      '1/2" and 3/4" NPT (F), 1/2" BSP (F) and NBSW process ends',
      'Isolation and calibration / vent valve in one block',
      'PTFE gland packing as standard, Graphoil above 180 °C',
    ],
    applications: [
      'Static pressure transmitter hook-ups',
      'Pressure switch isolation',
      'Gauge isolation and calibration',
      'Instrument impulse lines',
    ],
    relatedIds: [
      'two-valve-manifold',
      'three-valve-manifold',
      'five-valve-manifold',
    ],
    image: '/assets/aistudio/image_83bfdbef.png',
  },
  {
    id: 'o-seal-male-adapter',
    code: 'AE-TF-OMA',
    category: 'Tube Fittings & Connectors',
    name: 'O-Seal Male Adapter',
    seoTitle:
      'O-Seal Male Adapter Pune | Tube OD to Male Straight Thread O-Seal Fitting – Aster Engineering',
    seoDescription:
      'O-Seal Male Adapters providing leak-tight connections between Inch & Metric Tube OD instrumentation tubing and female-threaded ports with Male Straight Thread ends in SS, Brass, CS & Monel. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel O-Seal Male Adapter with Tube OD end, black O-ring, Male Straight Thread, and Aster laser marking by Aster Engineering Pune',
    summary:
      'O-Seal Male Adapters are designed to provide secure, leak-tight connections between instrumentation tubing and female-threaded ports. They feature a Tube OD connection on one side and a male-threaded connection with an O-Seal on the other side. Available in SS, Brass, CS & Monel. Offered in a wide range of Inch and Metric Tube OD sizes, with male ends available in Male Straight Thread.',
    cardSummary:
      'Leak-tight Tube OD to Male Straight Thread O-Seal adapter for female-threaded instrumentation ports in Inch & Metric OD sizes.',
    pressureRating: 'As per Tube OD & Thread Spec',
    materials: 'SS, Brass, CS, Monel',
    sizeRange: 'Inch & Metric Tube OD Sizes',
    endConnections: 'Tube OD × Male Straight Thread (O-Seal)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Tube OD instrumentation connection on one side and male-threaded O-Seal end on the other.',
      'Body materials: SS, Brass, CS & Monel.',
      'Thread systems: Male Straight Thread.',
      'Offered in a wide range of Inch and Metric Tube OD sizes.',
      'Provides secure, leak-tight sealing in female-threaded ports.',
    ],
    applications: [
      'Instrumentation tubing to female-threaded ports',
      'Process control & analyzer lines',
      'Hydraulic & pneumatic systems',
      'Oil, gas & chemical process instrumentation',
    ],
    relatedIds: [
      '45-degree-male-elbow',
      'two-way-ball-valve-double-ferrule-tube-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/src/assets/images/oseal_male_adapter_aster_v2_1796206755137.jpg',
  },
  {
    id: '45-degree-male-elbow',
    code: 'AE-TF-ME45',
    category: 'Tube Fittings & Connectors',
    name: '45° Male Elbow',
    seoTitle:
      '45° Male Elbow Tube Fitting Pune | Double-Ferrule 45 Degree Male Elbow – Aster Engineering',
    seoDescription:
      '45° Male Elbow Double-Ferrule tube fitting connecting 1/16"–2" inch & 3–32 mm metric OD instrumentation tubing to NPT, BSPT, ISO Parallel RP & RS female ports in SS, Brass & Monel. Certified to ASTM F1387-99 (2012), ANSI B31.1, ABS & PED.',
    imageAlt:
      'Stainless steel 45-degree Male Elbow Double-Ferrule tube fitting with Aster laser logo marking and diagonal Aster watermark by Aster Engineering Pune',
    summary:
      'A 45° Male Elbow is a directional tube fitting designed to connect instrumentation tubing to a female threaded port at a 45-degree angle. It features a Double-Ferrule compression end on one side and a male threaded end (NPT/BSPT/BSPP/Metric) on the other. The range includes 1/16" to 2" in inch OD tube and 3 mm to 32 mm in metric OD tube.',
    cardSummary:
      '45° directional Double-Ferrule compression to male threaded (NPT/BSPT/BSPP/Metric) elbow for 1/16"–2" & 3–32 mm OD tubing.',
    pressureRating: 'As per Tube OD & ASTM F1387-99 Spec',
    materials: 'SS, Brass, Monel',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 32 mm Metric OD',
    endConnections: 'Double-Ferrule Tube End × NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS',
    standards: 'Heat-code traceable · 100% tested · ASTM F1387-99 (2012), ANSI B31.1, ABS, PED',
    features: [
      'Leak-tight Double-Ferrule compression end with 45° male threaded outlet.',
      'Full dimensions published for every size: T Tube OD, P NPT Male, A, B, C, D, E min., F A/F, G A/F, Hx.',
      'Body materials: SS, Brass, Monel.',
      'Thread systems: NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS.',
      'Sizes: 1/16", 1/8", 3/16", 1/4", 5/16", 3/8", 1/2", 5/8", 3/4", 7/8", 1", 1-1/4", 1-1/2" & 2" inch tube OD; 3 mm to 32 mm metric tube OD.',
      'Built and certified to ASTM F1387-99 (2012), ANSI B31.1, ABS, and PED (certificates held in Aster Engineering quality records).',
    ],
    applications: [
      'Oil & Gas instrumentation systems',
      'Process Plants',
      'Petrochemical plants',
      'Power Plants',
      'Railways',
    ],
    relatedIds: [
      'o-seal-male-adapter',
      'two-way-ball-valve-double-ferrule-tube-ends',
      'three-way-switching-service-ball-valve',
    ],
    image: '/src/assets/images/45_male_elbow_aster_1796206925551.jpg',
  },
  {
    id: '45-degree-positionable-male-elbow',
    code: 'AE-TF-PME45',
    category: 'Tube Fittings & Connectors',
    name: '45° Positionable Male Elbow',
    seoTitle:
      '45° Positionable Male Elbow Pune | Double-Ferrule SAE/MS & ISO Parallel Thread Fitting – Aster Engineering',
    seoDescription:
      '45° Positionable Male Elbow in Double-Ferrule design for instrumentation tube systems in SS 316, Brass & Monel with NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS & SAE/MS Straight threads. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel 45-degree Positionable Male Elbow Double-Ferrule tube fittings with Aster laser logo markings and diagonal Aster watermark by Aster Engineering Pune',
    summary:
      '45° Positionable Male Elbow in Double-Ferrule design for instrumentation tube systems. Available in SS 316, Brass, and Monel with SAE/MS Straight & Male ISO Parallel Thread options across 1/4" to 1" sizes in NPT, ISO Taper (BSPT), ISO Parallel RP, and ISO Parallel RS.',
    cardSummary:
      'Double-Ferrule 45° Positionable Male Elbow in SS 316, Brass & Monel with SAE/MS Straight, NPT, BSPT & ISO Parallel RP/RS threads.',
    pressureRating: 'As per Tube OD & Thread Spec',
    materials: 'SS 316, Brass, Monel',
    sizeRange: '1/4" to 1" · 1 mm',
    endConnections:
      'NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS, SAE/MS Straight',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, P ISO Male, A, B, C, D, E min., F, Fx A/F, G A/F.',
      'Body materials: SS 316, Brass, Monel.',
      'Thread systems: NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS.',
      'SAE/MS Straight & Male ISO Parallel Thread options for exact 45° port orientation.',
      'Sizes: 1/4" to 1" range (1 mm specification).',
    ],
    applications: [
      'Instrumentation tube systems requiring adjustable 45° orientation',
      'Process control & analyzer hook-ups',
      'Oil & Gas, chemical & petrochemical piping',
      'Hydraulic & pneumatic instrumentation circuits',
    ],
    relatedIds: [
      '45-degree-male-elbow',
      'o-seal-male-adapter',
      'two-way-ball-valve-double-ferrule-tube-ends',
    ],
    image: '/src/assets/images/45_positionable_male_elbow_aster_1796207050699.jpg',
  },
  {
    id: 'back-ferrule',
    code: 'AE-TF-BF',
    category: 'Tube Fittings & Connectors',
    name: 'Back Ferrule',
    seoTitle:
      'Back Ferrule Pune | Double-Ferrule SS 316, Brass & Monel Back Ferrule – Aster Engineering',
    seoDescription:
      'Double-Ferrule Back Ferrule for instrumentation tube systems in SS 316, Brass & Monel across 1/16" to 2" inch and 3 mm to 38 mm metric OD sizes. Heat-code traceable and 100% tested by Aster Engineering Pune.',
    imageAlt:
      'Stainless steel Double-Ferrule Back Ferrule side profile and 3D view with Aster laser marking and diagonal background watermark by Aster Engineering Pune',
    summary:
      'Back Ferrule in Double-Ferrule design for instrumentation tube systems. Available in SS 316, Brass, and Monel across sizes from 1/16" to 2" and 3 mm to 38 mm.',
    cardSummary:
      'Double-Ferrule Back Ferrule in SS 316, Brass & Monel for 1/16"–2" inch & 3–38 mm metric instrumentation tube systems.',
    pressureRating: 'As per Double-Ferrule Tube Rating',
    materials: 'SS 316, Brass, Monel',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Instrumentation Tube Connection',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD & Aster Engineering Part No.',
      'Body materials: SS 316, Brass, Monel.',
      'Metric sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 14 mm, 15 mm, 16 mm, 18 mm, 20 mm, 22 mm, 25 mm, 28 mm, 30 mm, 32 mm, 38 mm.',
      'Fractional sizes: 1/16 in, 1/8 in, 1/4 in, 5/16 in, 3/8 in, 1/2 in, 5/8 in, 3/4 in, 7/8 in, 1 in, 1-1/4 in, 1-1/2 in, 2 in.',
    ],
    applications: [
      'Double-ferrule instrumentation tube systems',
      'Oil & Gas and petrochemical impulse lines',
      'Process control & analyzer hook-ups',
      'Hydraulic & pneumatic instrumentation circuits',
    ],
    relatedIds: [
      '45-degree-positionable-male-elbow',
      '45-degree-male-elbow',
      'o-seal-male-adapter',
    ],
    image: '/src/assets/images/back_ferrule_vertical_aster_1796207514987.jpg',
    galleryImages: [
      '/src/assets/images/back_ferrule_vertical_aster_1796207514987.jpg',
      '/src/assets/images/back_ferrule_3d_aster_1796207356160.jpg',
    ],
  },
  {
    id: 'bulkhead-elbow',
    code: 'AE-TF-BE',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Elbow',
    seoTitle:
      'Bulkhead Elbow Fitting Pune | Double-Ferrule 90° Bulkhead Elbow – Aster Engineering',
    seoDescription:
      'Bulkhead Elbow in Double-Ferrule design for instrumentation tube systems in SS, Brass, CS & Monel across 1/8 in to 1 in inch and metric sizes. Heat-code traceable and 100% tested by Aster Engineering Pune.',
    imageAlt:
      'Stainless steel 90-degree Bulkhead Elbow Double-Ferrule fitting with Aster laser logo marking and diagonal background watermark by Aster Engineering Pune',
    summary:
      'Bulkhead Elbow in Double-Ferrule design for instrumentation tube systems. Available in SS, CS, Brass, and Monel, offered in a range of inch and metric sizes for various industrial applications.',
    cardSummary:
      'Double-Ferrule 90° Bulkhead Elbow in SS, Brass, CS & Monel across inch and metric instrumentation tube sizes.',
    pressureRating: 'As per Double-Ferrule Tube Rating',
    materials: 'SS, Brass, CS, Monel',
    sizeRange: '1/8 in, 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in & Metric OD',
    endConnections: 'Double-Ferrule Tube Ends (90° Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, A, Ax, Ay, C, D, E min., F A/F, G A/F, H.',
      'Body materials: SS, Brass, CS, Monel.',
      'Sizes: 1/8 in, 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in (plus metric range).',
      'Double-Ferrule panel/bulkhead mounting design ensures leak-tight 90° tube routing.',
    ],
    applications: [
      'Panel and bulkhead instrumentation tube routing',
      'Process control and analyzer cabinets',
      'Oil & Gas, chemical & petrochemical skids',
      'Hydraulic & pneumatic instrumentation lines',
    ],
    relatedIds: ['bulkhead-female-connector', '45-degree-male-elbow', 'back-ferrule'],
    image: '/src/assets/images/bulkhead_elbow_aster_v4_1796207973938.jpg',
  },
  {
    id: 'bulkhead-female-connector',
    code: 'AE-TF-BFC',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Female Connector',
    seoTitle:
      'Bulkhead Female Connector Pune | Double-Ferrule NPT/BSP/BSPT Panel Fitting – Aster Engineering',
    seoDescription:
      'Bulkhead Female Connector with Double-Ferrule design connecting Inch & Metric instrumentation tubing to Female NPT, BSP & BSPT ports through panels or bulkheads in SS, Brass, CS & Monel. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Bulkhead Female Connector Double-Ferrule fitting with Aster laser logo marking and diagonal background watermark by Aster Engineering Pune',
    summary:
      'Aster Engineering Bulkhead Female Connectors with a Double-Ferrule Design provide secure, leak-tight connections between instrumentation tubing and female-threaded ports through panels or bulkheads. They offer excellent tube gripping, sealing performance, and reliable service in demanding operating conditions. Available in SS, Brass, CS & Monel across Inch and Metric Tube OD sizes with Female NPT, BSP & BSPT ends.',
    cardSummary:
      'Double-Ferrule Bulkhead Female Connector in SS, Brass, CS & Monel for panel/bulkhead mounting with Female NPT, BSP & BSPT ends.',
    pressureRating: 'As per Double-Ferrule & Thread Rating',
    materials: 'SS, Brass, CS, Monel',
    sizeRange: 'Wide Range of Inch & Metric Tube OD Sizes',
    endConnections: 'Double-Ferrule Tube OD × Female NPT, BSP & BSPT (Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Double-Ferrule design delivers reliable tube gripping and leak-tight sealing through panels or bulkheads.',
      'Body materials: SS, Brass, CS & Monel.',
      'Offered in a wide range of Inch and Metric Tube OD sizes.',
      'Female threaded ends available in NPT, BSP & BSPT standards.',
    ],
    applications: [
      'Through-panel and bulkhead instrumentation connections',
      'Analyzer enclosures and control cabinets',
      'Oil & Gas, chemical & petrochemical instrumentation',
      'Hydraulic & pneumatic pressure gauge and sensor hook-ups',
    ],
    relatedIds: ['bulkhead-elbow', 'o-seal-male-adapter', 'back-ferrule'],
    image: '/src/assets/images/bulkhead_female_connector_aster_1796207724297.jpg',
  },
  {
    id: 'bulkhead-male-connector',
    code: 'AE-TF-BMC',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Male Connector',
    seoTitle:
      'Bulkhead Male Connector Pune | Double-Ferrule NPT/BSP/BSPT Panel Fitting – Aster Engineering',
    seoDescription:
      'Bulkhead Male Connector with Double-Ferrule design connecting Inch & Metric instrumentation tubing to ports through panels or bulkheads with Male NPT, BSP & BSPT ends in SS, Brass, CS & Monel. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Bulkhead Male Connector Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Aster Engineering Bulkhead Male Connectors with a Double-Ferrule Design provide secure, leak-tight connections between instrumentation tubing and threaded ports through panels or bulkheads. They offer excellent tube gripping, sealing performance, and reliable service in demanding operating conditions. Available in SS, Brass, CS & Monel across Inch and Metric Tube OD sizes with Male Ends in NPT, BSP & BSPT.',
    cardSummary:
      'Double-Ferrule Bulkhead Male Connector in SS, Brass, CS & Monel for panel/bulkhead mounting with Male NPT, BSP & BSPT ends.',
    pressureRating: 'As per Double-Ferrule & Thread Rating',
    materials: 'SS, Brass, Monel, CS',
    sizeRange: '3 mm to 38 mm Metric · 1/8 in to 1-1/2 in Inch OD',
    endConnections:
      'Double-Ferrule Tube OD × Male NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS (Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, P NPT Male, A, Ax, B, D, E min., F A/F, G A/F, H.',
      'Body materials: SS, Brass, Monel, CS.',
      'Thread systems: NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS.',
      'Sizes: 3 mm, 6 mm, 10 mm, 12 mm, 16 mm, 22 mm, 25 mm, 32 mm, 38 mm, 1/8 in, 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in (22 standard part configurations).',
    ],
    applications: [
      'Through-panel and bulkhead instrumentation hook-ups',
      'Analyzer enclosures and process control cabinets',
      'Oil & Gas, chemical & petrochemical instrumentation',
      'Hydraulic & pneumatic pressure lines',
    ],
    relatedIds: ['bulkhead-female-connector', 'bulkhead-reducer', 'bulkhead-elbow'],
    image: '/src/assets/images/bulkhead_male_connector_aster_v2_1796208243013.jpg',
  },
  {
    id: 'bulkhead-reducer',
    code: 'AE-TF-BR',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Reducer',
    seoTitle:
      'Bulkhead Reducer Pune | Double-Ferrule ASTM F1387-99 Tube Reducer – Aster Engineering',
    seoDescription:
      'Bulkhead Reducer in Double-Ferrule design for instrumentation tube systems in SS 316, CS, Brass & Monel across 23 sizes from 1/8" to 1-1/2" & 6–38 mm metric. Built to ASTM F1387-99 (2012), ANSI B31.1, ABS & PED.',
    imageAlt:
      'Stainless steel Bulkhead Reducer Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Bulkhead Reducer in double-ferrule design for instrumentation tube systems, available in SS, Brass, CS and Monel across 23 sizes from 1/8" to 1-1/2" and 6 mm to 38 mm metric. Built to ASTM F1387-99 (2012), ANSI B31.1, ABS, and PED for high-pressure and critical media.',
    cardSummary:
      'Double-Ferrule Bulkhead Reducer in SS, CS, Brass & Monel built to ASTM F1387-99, ANSI B31.1, ABS & PED for critical media.',
    pressureRating: 'As per Double-Ferrule & ASTM F1387-99 Spec',
    materials: 'SS, CS, Brass, Monel (incl. SS 316)',
    sizeRange: '6 mm to 38 mm Metric · 1/8 in to 1-1/2 in Inch OD',
    endConnections: 'Double-Ferrule Tube OD × Stepped Tube Stub Reducer (Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested · ASTM F1387-99 (2012), ANSI B31.1, ABS, PED',
    features: [
      'Full dimensions published for every size: T Tube OD, Tx Tube OD, A, Ax, D, E min., F A/F, G A/F, H, Hx.',
      'Body materials: SS (incl. SS 316), CS, Brass, Monel.',
      'Sizes: 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 20 mm, 22 mm, 25 mm, 32 mm, 38 mm, 1/8 in, 1/4 in, 3/8 in, 1/2 in, 5/8 in, 1 in, 1-1/4 in, 1-1/2 in (23 standard part configurations).',
      'Built to ASTM F1387-99 (2012), ANSI B31.1, ABS, and PED for high-pressure and critical media.',
    ],
    applications: [
      'High-pressure and critical media instrumentation lines',
      'Through-panel tube size reductions on process skids',
      'Oil & Gas, petrochemical & chemical plants',
      'Power generation & marine instrumentation',
    ],
    relatedIds: ['bulkhead-reducing-union', 'bulkhead-male-connector', 'bulkhead-female-connector'],
    image: '/src/assets/images/bulkhead_reducer_aster_v2_1796208251447.jpg',
  },
  {
    id: 'bulkhead-reducing-union',
    code: 'AE-TF-BRU',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Reducing Union',
    seoTitle:
      'Bulkhead Reducing Union Pune | Double-Ferrule Inch & Metric Panel Union – Aster Engineering',
    seoDescription:
      'Bulkhead Reducing Union in Double-Ferrule design for instrumentation tube systems in SS, Brass, CS & Monel covering 1/16" to 1-1/2" inch and 3 mm to 38 mm metric OD tubing. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Bulkhead Reducing Union Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Bulkhead Reducing Union in Double-Ferrule design for instrumentation tube systems. Available in SS, Brass, CS and Monel across sizes from 1/16" to 1-1/2" in inches and 3 mm to 38 mm in metric.',
    cardSummary:
      'Double-Ferrule Bulkhead Reducing Union joining 1/16"–1-1/2" inch or 3–38 mm metric tubing through panels in SS, Brass, CS & Monel.',
    pressureRating: 'As per Double-Ferrule Tube Rating',
    materials: 'SS, Brass, CS, Monel',
    sizeRange: '1/16" to 1-1/2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Reducing Tube Ends (Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Double-Ferrule gripping and leak-tight sealing for unequal tube sizes across panels.',
      'Body materials: SS, Brass, CS, Monel.',
      'Sizes from 1/16" to 1-1/2" in inches and 3 mm to 38 mm in metric.',
    ],
    applications: [
      'Joining unequal OD instrumentation tubes across panels or bulkheads',
      'Analyzer panels & process control cabinets',
      'Oil & Gas, chemical & petrochemical lines',
      'Hydraulic and pneumatic instrumentation test rigs',
    ],
    relatedIds: ['bulkhead-reducer', 'bulkhead-elbow', 'bulkhead-male-connector'],
    image: '/src/assets/images/bulkhead_reducing_union_aster_v2_1796208247830.jpg',
  },
  {
    id: 'bulkhead-union',
    code: 'AE-TF-BU',
    category: 'Tube Fittings & Connectors',
    name: 'Bulkhead Union',
    seoTitle:
      'Bulkhead Union Pune | Double-Ferrule Inch & Metric Tube Union – Aster Engineering',
    seoDescription:
      'Bulkhead Union in Double-Ferrule design for secure, leak-tight instrumentation tube connections in SS 316, CS, Brass & Monel across 1/16" to 2" inch and 3 mm to 38 mm metric sizes. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Bulkhead Union Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Tube Unions feature a reliable double-ferrule design for secure, leak-tight connections in instrumentation tube fitting systems. Available in SS, CS, Brass, and Monel, they are offered in sizes from 1/16" to 2" (inch) and 3 mm to 38 mm (metric) to suit a wide range of industrial applications.',
    cardSummary:
      'Double-Ferrule Bulkhead Union for secure, leak-tight instrumentation tube connections across 1/16"–2" inch & 3–38 mm metric OD sizes.',
    pressureRating: 'As per Double-Ferrule Tube Rating',
    materials: 'SS 316, CS, Brass, Monel',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Tube Ends (Bulkhead Mount)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, A, Ax, C, D, E min., F A/F, G A/F, H, Hx.',
      'Body materials: SS 316, Brass, Monel.',
      'Sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 14 mm, 15 mm, 16 mm, 18 mm, 20 mm, 25 mm, 30 mm, 32 mm, 38 mm, 1/16 in, 1/8 in, 1/4 in, 5/16 in, 3/8 in, 1/2 in, 5/8 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in, 2 in.',
    ],
    applications: [
      'Through-panel and bulkhead instrumentation tube connections',
      'Process control and analyzer cabinets',
      'Oil & Gas, chemical & petrochemical plants',
      'Hydraulic & pneumatic instrumentation lines',
    ],
    relatedIds: ['bulkhead-reducing-union', 'bulkhead-elbow', 'bulkhead-male-connector'],
    image: '/assets/aistudio/image_5d4c228e.png',
  },
  {
    id: 'butt-weld-pipe-connector',
    code: 'AE-TF-BWPC',
    category: 'Tube Fittings & Connectors',
    name: 'Butt Weld Pipe Connector',
    seoTitle:
      'Butt Weld Pipe Connector Pune | Double-Ferrule Tube to Pipe Weld Fitting – Aster Engineering',
    seoDescription:
      'Butt Weld Pipe Connector in Double-Ferrule design for secure, leak-tight instrumentation tube-to-pipe connections in SS 316, CS, Brass & Monel across 1/16" to 2" inch and 3 mm to 38 mm metric sizes. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Butt Weld Pipe Connector Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Butt Weld Pipe Connectors feature a reliable double-ferrule design for secure, leak-tight connections in instrumentation tube fitting systems. Available in SS, CS, Brass, and Monel, they are offered in sizes from 1/16" to 2" (inch) and 3 mm to 38 mm (metric) to suit a wide range of industrial applications.',
    cardSummary:
      'Double-Ferrule Butt Weld Pipe Connector in SS 316, CS, Brass & Monel across 1/16"–2" inch & 3–38 mm metric OD sizes.',
    pressureRating: 'As per Double-Ferrule & Pipe Weld Rating',
    materials: 'SS 316, CS, Brass, Monel',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Tube OD × Pipe Weld Male (Butt Weld)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, Pipe Weld Male, A, B, C, D, E min., F A/F, G A/F, H.',
      'Body materials: SS 316, Brass, Monel.',
      'Sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 20 mm, 22 mm, 25 mm, 30 mm, 32 mm, 38 mm, 1/8 in, 1/4 in, 5/16 in, 3/8 in, 1/2 in, 5/8 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in.',
    ],
    applications: [
      'Instrumentation tubing to butt-weld pipe connections',
      'High-pressure oil & gas and petrochemical lines',
      'Power generation & process control systems',
      'Chemical plants and permanent leak-tight impulse lines',
    ],
    relatedIds: ['bulkhead-union', 'o-seal-male-adapter', 'bulkhead-male-connector'],
    image: '/assets/aistudio/image_7dfab7eb.png',
  },
  {
    id: 'butt-weld-pipe-elbow',
    code: 'AE-TF-BWPE',
    category: 'Tube Fittings & Connectors',
    name: 'Butt Weld Pipe Elbow',
    seoTitle:
      'Butt Weld Pipe Elbow Pune | Double-Ferrule 90° Tube to Pipe Weld Elbow – Aster Engineering',
    seoDescription:
      'Butt Weld Pipe Elbow in Double-Ferrule design for secure, leak-tight instrumentation tube-to-pipe connections in SS, CS, Brass & Monel across 1/16" to 2" inch and 3 mm to 38 mm metric sizes. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Butt Weld Pipe Elbow Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Butt Weld Pipe Elbows feature a reliable Double-Ferrule Design for secure, leak-tight connections in instrumentation tube fitting systems. Available in SS, CS, Brass, and Monel, they are offered in sizes from 1/16" to 2" (inch) and 3 mm to 38 mm (metric) to suit a wide range of industrial applications.',
    cardSummary:
      'Double-Ferrule 90° Butt Weld Pipe Elbow in SS, CS, Brass & Monel across 1/16"–2" inch & 3–38 mm metric OD sizes.',
    pressureRating: 'As per Double-Ferrule & Pipe Weld Rating',
    materials: 'SS, Brass, Monel, CS',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Tube OD × Pipe Weld Male (90° Butt Weld Elbow)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, Pipe Weld Male, A, B, C, D, E min., F A/F, G A/F, Hx.',
      'Body materials: SS, Brass, Monel & CS.',
      'Sizes: 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in.',
    ],
    applications: [
      '90° instrumentation tubing to butt-weld pipe connections',
      'High-pressure oil & gas and petrochemical lines',
      'Power generation & process control systems',
      'Chemical plants and permanent leak-tight impulse lines',
    ],
    relatedIds: ['butt-weld-pipe-connector', 'bulkhead-elbow', '45-degree-male-elbow'],
    image: '/assets/aistudio/image_3f48ddf8.png',
  },
  {
    id: 'coupling-cap',
    code: 'AE-TF-CC',
    category: 'Tube Fittings & Connectors',
    name: 'Coupling Cap',
    seoTitle:
      'Coupling Cap Pune | Double-Ferrule Inch & Metric Tube Coupling Cap – Aster Engineering',
    seoDescription:
      'Coupling Cap in Double-Ferrule design for secure, leak-tight instrumentation tube fitting systems in SS, CS, Brass & Monel across 1/16" to 2" inch and 3 mm to 38 mm metric sizes. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Coupling Cap Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Coupling Caps feature a reliable Double-Ferrule design for secure, leak-tight connections in instrumentation tube fitting systems. Available in SS, CS, Brass, and Monel, they are offered in sizes from 1/16" to 2" (inch) and 3 mm to 38 mm (metric) to suit a wide range of industrial applications.',
    cardSummary:
      'Double-Ferrule Coupling Cap in SS, CS, Brass & Monel across 1/16"–2" inch & 3–38 mm metric OD sizes.',
    pressureRating: 'As per Double-Ferrule Tube Rating',
    materials: 'SS, Brass, Monel, CS',
    sizeRange: '1/16" to 2" Inch OD · 3 mm to 38 mm Metric OD',
    endConnections: 'Double-Ferrule Tube End (Coupling Cap)',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, L, G A/F, Aster Engineering Part No.',
      'Body materials: SS, Brass, Monel & CS.',
      'Sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 14 mm, 15 mm, 16 mm, 18 mm, 20 mm, 22 mm, 25 mm, 28 mm, 30 mm, 32 mm, 38 mm, 1/16 in, 1/8 in, 1/4 in, 5/16 in, 3/8 in, 1/2 in, 5/8 in, 3/4 in, 7/8 in, 1 in, 1-1/4 in, 1-1/2 in, 2 in.',
    ],
    applications: [
      'Instrumentation tube end sealing and blanking',
      'Process control & analyzer line termination',
      'Oil & Gas, chemical & petrochemical plants',
      'Hydraulic & pneumatic instrumentation circuits',
    ],
    relatedIds: ['back-ferrule', 'bulkhead-union', 'butt-weld-pipe-connector'],
    image: '/assets/aistudio/image_644562ae.png',
  },
  {
    id: 'female-adapter',
    code: 'AE-TF-FA',
    category: 'Tube Fittings & Connectors',
    name: 'Female Adapter',
    seoTitle:
      'Female Adapter Pune | Double-Ferrule NPT/BSP/BSPT Tube Adapter – Aster Engineering',
    seoDescription:
      'Female Adapter in Double-Ferrule design connecting Inch & Metric instrumentation tubing to threaded ports with Female NPT, BSP & BSPT ends in SS, Brass, CS & Monel. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Female Adapter Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Aster Engineering Female Adapters feature a reliable Double-Ferrule Design for secure, leak-tight connections between instrumentation tubing and threaded ports. They provide excellent tube gripping, sealing performance, and dependable service in demanding operating conditions. Available in SS, Brass, CS, and Monel, with a wide range of Inch and Metric Tube OD sizes and Female ends in NPT, BSP, and BSPT threads.',
    cardSummary:
      'Double-Ferrule Female Adapter in SS, Brass, Monel & CS with Female NPT, BSPT & ISO Parallel RP/RS ends across 6–38 mm & 1/4"–1-1/2".',
    pressureRating: 'As per Double-Ferrule & Thread Rating',
    materials: 'SS, Brass, Monel, CS',
    sizeRange: '6 mm to 38 mm Metric · 1/4 in to 1-1/2 in Inch OD',
    endConnections:
      'Double-Ferrule Tube OD × Female NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, P ISO Female, A, B, E min., F A/F, Aster Engineering Part No.',
      'Body materials: SS, Brass, Monel & CS.',
      'Thread systems: NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS.',
      'Sizes: 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 22 mm, 25 mm, 32 mm, 38 mm, 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in.',
    ],
    applications: [
      'Instrumentation tubing to female-threaded port connections',
      'Process control & analyzer lines',
      'Oil & Gas, chemical & petrochemical instrumentation',
      'Hydraulic & pneumatic systems',
    ],
    relatedIds: ['o-seal-male-adapter', 'bulkhead-female-connector', 'bulkhead-union'],
    image: '/assets/aistudio/image_a89969cb.png',
  },
  {
    id: 'female-branch-tee',
    code: 'AE-TF-FBT',
    category: 'Tube Fittings & Connectors',
    name: 'Female Branch Tee',
    seoTitle:
      'Female Branch Tee Pune | Double-Ferrule NPT/BSP/BSPT Tube Branch Tee – Aster Engineering',
    seoDescription:
      'Female Branch Tee with two Tube OD connections and a female-threaded branch outlet in NPT, BSPT & ISO Parallel RP/RS threads, available in SS, Brass, CS & Monel across 3–25 mm & 1/8"–1" sizes. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Female Branch Tee Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Female Branch Tees are designed to provide secure, leak-tight connections between instrumentation tubing and female-threaded ports, with Tube OD connections on two sides and a female-threaded branch outlet. Available in SS, Brass, CS & Monel. Offered in a wide range of Inch and Metric Tube OD sizes, with the branch female thread available in NPT, BSP & BSPT configurations.',
    cardSummary:
      'Double-Ferrule Female Branch Tee with Tube OD run ends and Female NPT, BSPT & ISO Parallel RP/RS branch in SS, Brass, Monel & CS.',
    pressureRating: 'As per Double-Ferrule & Thread Rating',
    materials: 'SS, Brass, Monel, CS',
    sizeRange: '3 mm to 25 mm Metric · 1/8 in to 1 in Inch OD',
    endConnections:
      '2× Double-Ferrule Tube OD × Female Branch NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, P NPT Female, A, Ax, B, C, D, E min., F A/F, G A/F.',
      'Body materials: SS, Brass, Monel, CS.',
      'Thread systems: NPT, ISO Taper (BSPT), ISO Parallel RP, ISO Parallel RS.',
      'Sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 16 mm, 25 mm, 1/8 in, 1/4 in, 3/8 in, 1/2 in, 3/4 in, 1 in.',
    ],
    applications: [
      'Instrumentation branch take-offs for pressure gauges and transmitters',
      'Process control & analyzer impulse lines',
      'Oil & Gas, chemical & petrochemical plants',
      'Hydraulic & pneumatic instrumentation circuits',
    ],
    relatedIds: ['female-adapter', 'bulkhead-female-connector', 'bulkhead-union'],
    image: '/assets/aistudio/image_670faa21.png',
  },
  {
    id: 'female-connector',
    code: 'AE-TF-FC',
    category: 'Tube Fittings & Connectors',
    name: 'Female Connector',
    seoTitle:
      'Female Connector Pune | Double-Ferrule NPT/BSPP/BSPT Tube Connector – Aster Engineering',
    seoDescription:
      'Female Connector providing secure, leak-tight connections between Inch & Metric instrumentation tubing and male-threaded ports with Female NPT, BSPP & BSPT ends in SS 316, Brass, CS & Monel. Heat-code traceable and 100% tested.',
    imageAlt:
      'Stainless steel Female Connector Double-Ferrule fitting with Aster laser logo marking and four diagonal background watermarks by Aster Engineering Pune',
    summary:
      'Female Connectors are designed to provide secure, leak-tight connections between instrumentation tubing and male-threaded ports. They feature a Tube OD connection on one side and a female-threaded connection on the other side, available in SS, Brass, CS & Monel. Offered in a wide range of Inch and Metric Tube OD sizes, with female ends available in NPT, BSP & BSPT thread configurations.',
    cardSummary:
      'Double-Ferrule Female Connector linking Tube OD to Female NPT, BSPP & BSPT ports across 3–38 mm & 1/16"–1-1/2" in SS 316, Brass, CS & Monel.',
    pressureRating: 'As per Double-Ferrule & Thread Rating',
    materials: 'SS 316, Brass, CS, Monel',
    sizeRange: '3 mm to 38 mm Metric · 1/16 in to 1-1/2 in Inch OD',
    endConnections: 'Double-Ferrule Tube OD × Female NPT, BSPP, BSPT',
    standards: 'Heat-code traceable · 100% tested',
    features: [
      'Full dimensions published for every size: T Tube OD, P ISO Female, A, B, C, D, E min, F A/F, G A/F, H.',
      'Body materials: SS 316, Brass (CS & Monel also available).',
      'Thread systems: NPT, BSPP, BSPT.',
      'Sizes: 3 mm, 6 mm, 8 mm, 10 mm, 12 mm, 15 mm, 16 mm, 20 mm, 22 mm, 25 mm, 32 mm, 38 mm, 1/16 in, 1/8 in, 1/4 in, 5/16 in, 3/8 in, 1/2 in, 5/8 in, 3/4 in, 1 in, 1-1/4 in, 1-1/2 in.',
      '51 standard part configurations published for this product.',
    ],
    applications: [
      'Instrumentation tubing to male-threaded port connections',
      'Pressure gauges, switches & transmitter hook-ups',
      'Oil & Gas, chemical & petrochemical plants',
      'Hydraulic & pneumatic instrumentation circuits',
    ],
    relatedIds: ['female-adapter', 'bulkhead-female-connector', 'female-branch-tee'],
    image: '/assets/aistudio/image_8b7e4b87.png',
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

