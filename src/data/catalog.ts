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
  hero: '/src/assets/images/hero_valve_precision_1795783133399.jpg',
  cncFacility: '/src/assets/images/about_cnc_facility_1795783134091.jpg',
  valvesManifolds: '/src/assets/images/product_valves_manifolds_1795783133726.jpg',
  tubeFittings: '/src/assets/images/product_tube_fittings_1795783133327.jpg',
  industriesPlant: '/src/assets/images/industries_plant_piping_1795783134805.jpg',
};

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
      'A Two-Way Ball Valve with Double Ferrule Tube Ends is a compact, reliable isolation valve designed for instrumentation, hydraulic, and process tubing systems. The double-ferrule tube connection provides a secure, leak-tight connection without welding or threading.',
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
    ],
    image: '/assets/aistudio/image_a2361146.png',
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

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Before switching our impulse line manifolds to Aster Engineering, site hydrostatic tests routinely flagged weeping NPT threads from mixed traders. Since standardizing on Aster’s CNC-machined SS316 5-valve manifolds, our last three skid commissions passed first-time hydrotesting.',
    author: 'Rajesh Kulkarni',
    role: 'Lead Instrumentation Engineer',
    company: 'Sahyadri Process Systems Pvt. Ltd., Pune',
    outcome: '100% first-pass hydrotest across 420+ manifold points',
  },
  {
    quote:
      'During an unscheduled boiler feedwater shutdown, we needed 60 high-temperature Grafoil needle valves and condensate pots within 48 hours. Aster Engineering machined and pressure-tested the batch directly at their Talawade unit and kept our turnaround on schedule.',
    author: 'Vikram Deshmukh',
    role: 'Senior Procurement Manager',
    company: 'Deccan Energy & Utilities Corp., Maharashtra',
    outcome: '48-hour emergency dispatch · Zero line leakage',
  },
];

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  bio: string;
  /**
   * How to add your team photo:
   * 1. Place the image file in `public/team/` (e.g., `public/team/director.jpg`)
   * 2. Set `photo: '/team/director.jpg'` below (recommended 3:4 portrait photo)
   */
  photo: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'leadership',
    index: '01',
    name: 'Managing Director',
    role: 'Founder & Plant Leadership',
    department: 'Strategy & Operations',
    experience: '20+ Years',
    bio: 'Overseeing manufacturing excellence, customer partnerships, and precision engineering standards since 2006.',
    photo: '',
  },
  {
    id: 'production',
    index: '02',
    name: 'Head of Production',
    role: 'CNC & VMC Machining Floor',
    department: 'Manufacturing',
    experience: '15+ Years',
    bio: 'Leading multi-axis turning, custom manifold block machining, and tight-tolerance bar-stock production.',
    photo: '',
  },
  {
    id: 'quality',
    index: '03',
    name: 'Quality Assurance Lead',
    role: 'Hydrotesting & Metrology',
    department: 'Quality Control',
    experience: '12+ Years',
    bio: 'Managing 100% hydrostatic shell tests, pneumatic seat checks, thread gauging, and EN 10204 3.1 certificates.',
    photo: '',
  },
  {
    id: 'sales',
    index: '04',
    name: 'Sales & Client Engineering',
    role: 'Technical Quotes & Dispatch',
    department: 'Customer Support',
    experience: '10+ Years',
    bio: 'Coordinating OEM specifications, material selections, and rapid shutdown deliveries across India.',
    photo: '',
  },
];

