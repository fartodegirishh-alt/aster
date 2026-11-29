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

export type ProductCategory = 'All' | 'Valves' | 'Manifolds' | 'Fittings & Tubes';

export interface ProductItem {
  id: string;
  code: string;
  category: Exclude<ProductCategory, 'All'>;
  name: string;
  seoTitle: string;
  seoDescription: string;
  imageAlt: string;
  summary: string;
  pressureRating: string;
  tempRange: string;
  materials: string;
  sizeRange: string;
  endConnections: string;
  standards: string;
  applications: string[];
  relatedIds: string[];
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Valves',
  'Manifolds',
  'Fittings & Tubes',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'needle-valves',
    code: 'AE-NV',
    category: 'Valves',
    name: 'Needle Valves',
    seoTitle: 'Needle Valves Supplier Pune | SS 316 Bar-Stock Valves – Aster Engineering',
    seoDescription:
      'Industrial needle valve supplier in Talawade, Pune. Precision SS 316, brass & carbon steel bar-stock needle valves rated up to 6,000 PSI. Request a factory quote.',
    imageAlt:
      'Stainless steel SS 316 instrumentation needle valves manufactured by Aster Engineering in Pune',
    summary:
      'Precision bar-stock needle valves for accurate flow control and leak-tight shutoff in instrumentation lines.',
    pressureRating: 'Up to 6,000 PSI (414 bar)',
    tempRange: '-54 °C to +232 °C (PTFE) / +538 °C (Grafoil)',
    materials: 'SS 316, SS 304, Brass, Carbon Steel',
    sizeRange: '1/8" to 1" NPT / BSP & 6 mm to 25 mm OD',
    endConnections: 'Male/Female NPT, BSP, Tube Ends',
    standards: 'ASME B16.34 · MSS SP-99 · Hydrotested',
    applications: [
      'Pressure gauge isolation and venting',
      'Fine flow metering on process lines',
      'Hydraulic and pneumatic test benches',
    ],
    relatedIds: ['two-way-manifolds', 'double-compression-tube-fittings', 'pressure-snubbers'],
    image: MEDIA_ASSETS.valvesManifolds,
  },
  {
    id: 'ball-valves',
    code: 'AE-BV',
    category: 'Valves',
    name: 'Ball Valves',
    seoTitle: 'Industrial Ball Valves Pune | SS 316 Instrumentation Ball Valves – Aster Engineering',
    seoDescription:
      'Quarter-turn instrumentation and process ball valves in SS 316, brass & carbon steel up to 3,000 PSI from Aster Engineering Pune. Hydrotested and ready to dispatch.',
    imageAlt:
      'SS 316 quarter-turn instrumentation ball valves supplied by Aster Valves Pune',
    summary:
      'Quarter-turn instrumentation and process ball valves with blowout-proof stems for quick, reliable on/off flow control.',
    pressureRating: 'Up to 3,000 PSI (207 bar)',
    tempRange: '-29 °C to +200 °C',
    materials: 'SS 316, SS 304, Brass, Carbon Steel',
    sizeRange: '1/4" to 2" NPT / BSP & 6 mm to 25 mm OD',
    endConnections: 'Female NPT, BSP, Double-Ferrule Tube Ends',
    standards: 'MSS SP-99 · API 598 Seat Test',
    applications: [
      'Fast shutoff on gas and liquid lines',
      'Control panels and analyzer skids',
      'Utility air and chemical transfer lines',
    ],
    relatedIds: ['needle-valves', 'check-valves', 'double-compression-tube-fittings'],
    image: MEDIA_ASSETS.valvesManifolds,
  },
  {
    id: 'gate-valves',
    code: 'AE-GV',
    category: 'Valves',
    name: 'Gate Valves',
    seoTitle: 'Industrial Gate Valves Supplier Pune | API 602 Forged Steel – Aster Engineering',
    seoDescription:
      'Heavy-duty SS 316 and forged carbon steel gate valves Class 150 to Class 1500 from Aster Engineering, Talawade, Pune for steam, oil & gas, and process piping.',
    imageAlt:
      'Heavy-duty forged stainless steel and carbon steel industrial gate valves by Aster Engineering Pune',
    summary:
      'Heavy-duty industrial gate valves designed for full-bore, unobstructed flow and positive shutoff in main process pipelines.',
    pressureRating: 'Class 150 to Class 800 / 1500',
    tempRange: '-29 °C to +425 °C',
    materials: 'SS 316, SS 304, Forged Carbon Steel A105',
    sizeRange: '1/2" to 4" Nominal Pipe Size',
    endConnections: 'Flanged (RF), Socket Weld, Screwed NPT/BSP',
    standards: 'API 602 · ASME B16.34 · Hydrotested',
    applications: [
      'Main process isolation in chemical & power plants',
      'High-temperature steam and water headers',
      'Oil & gas refinery piping networks',
    ],
    relatedIds: ['globe-valves', 'check-valves', 'pipe-fittings'],
    image: MEDIA_ASSETS.hero,
  },
  {
    id: 'globe-valves',
    code: 'AE-GLV',
    category: 'Valves',
    name: 'Globe Valves',
    seoTitle: 'Industrial Globe Valves Pune | Throttling & Steam Service – Aster Engineering',
    seoDescription:
      'Forged carbon steel and SS 316 globe valves for precise throttling, boiler feedwater, and steam isolation. Supplied by Aster Engineering in Talawade, Pune.',
    imageAlt:
      'Precision industrial globe valves for throttling and steam isolation from Aster Engineering Pune',
    summary:
      'Linear-motion throttling and shutoff globe valves built for reliable flow regulation across steam, oil, and chemical service.',
    pressureRating: 'Class 150 to Class 800 / 1500',
    tempRange: '-29 °C to +450 °C',
    materials: 'ASTM A105 Carbon Steel, SS 316, SS 304, F11/F22',
    sizeRange: '1/2" to 4" Nominal Pipe Size',
    endConnections: 'Flanged (RF), Socket Weld, Screwed NPT/BSP',
    standards: 'API 602 · ASME B16.34 · Hydrotested',
    applications: [
      'Throttling flow control on process and steam lines',
      'Boiler feedwater and condensate return headers',
      'High-differential pressure bypass circuits',
    ],
    relatedIds: ['gate-valves', 'needle-valves', 'condensate-pots'],
    image: MEDIA_ASSETS.hero,
  },
  {
    id: 'check-valves',
    code: 'AE-CV',
    category: 'Valves',
    name: 'Check Valves',
    seoTitle: 'Check Valves & Non-Return Valves Pune | Instrumentation & Process – Aster Engineering',
    seoDescription:
      'Poppet and swing check valves in SS 316, brass & carbon steel for zero-backflow protection up to 6,000 PSI. Industrial valves supplier in Pune.',
    imageAlt:
      'Stainless steel instrumentation poppet check valves for non-return flow protection in Pune',
    summary:
      'Spring-loaded poppet and swing check valves engineered to prevent reverse flow and protect pumps, gauges, and process lines.',
    pressureRating: 'Up to 6,000 PSI (414 bar)',
    tempRange: '-54 °C to +232 °C (Viton / PTFE / Metal Seat)',
    materials: 'SS 316 / 316L, Brass, Carbon Steel',
    sizeRange: '1/8" to 2" NPT / BSP & 6 mm to 25 mm OD',
    endConnections: 'Male/Female NPT, BSP, Double-Ferrule Tube Ends',
    standards: 'ASME B16.34 · MSS SP-99 · Cracking Pressure Tested',
    applications: [
      'Backflow prevention on instrumentation and dosing skids',
      'Pump discharge and compressor outlet lines',
      'Hydraulic and pneumatic gas manifolds',
    ],
    relatedIds: ['needle-valves', 'ball-valves', 'hydraulic-fittings'],
    image: MEDIA_ASSETS.valvesManifolds,
  },
  {
    id: 'two-way-manifolds',
    code: 'AE-2VM',
    category: 'Manifolds',
    name: 'Two-Way Manifolds',
    seoTitle: '2 Way Manifold Valve Supplier Pune | Block & Bleed Manifolds – Aster Engineering',
    seoDescription:
      '2-way instrumentation manifold valves for static pressure gauges and transmitters. CNC-machined SS 316 manifolds up to 6,000 PSI from Aster Engineering Pune.',
    imageAlt:
      'SS 316 2-way block and bleed instrumentation manifold valve manufactured in Pune',
    summary:
      'Compact 2-valve block-and-bleed manifolds for isolating, calibrating, and venting pressure gauges and transmitters.',
    pressureRating: 'Up to 6,000 PSI (414 bar)',
    tempRange: '-54 °C to +232 °C (PTFE) / +538 °C (Grafoil)',
    materials: 'SS 316 / 316L, Carbon Steel, Monel',
    sizeRange: '1/2" NPT Process × 1/4" NPT Vent',
    endConnections: 'Pipe-to-Pipe, Direct Mount, Flange-to-Pipe',
    standards: 'IEC 61518 · MSS SP-99',
    applications: [
      'Static pressure transmitter mounting',
      'Pressure gauge isolation and safe drain/bleed',
      'Impulse line shutoff on process vessels',
    ],
    relatedIds: ['three-way-manifolds', 'five-way-manifolds', 'needle-valves'],
    image: MEDIA_ASSETS.valvesManifolds,
  },
  {
    id: 'three-way-manifolds',
    code: 'AE-3VM',
    category: 'Manifolds',
    name: 'Three-Way Manifolds',
    seoTitle: '3 Way Manifold Valve Supplier Pune | DP Transmitter Manifolds – Aster Engineering',
    seoDescription:
      '3-way instrumentation manifold valves with dual isolation and equalizing ports for DP transmitters. 100% hydrotested SS 316 manifolds in Talawade, Pune.',
    imageAlt:
      'Stainless steel 3-way differential pressure manifold valve machined by Aster Engineering Pune',
    summary:
      '3-valve instrumentation manifolds combining two isolation valves and one equalizing valve for differential pressure transmitters.',
    pressureRating: 'Up to 6,000 PSI (414 bar)',
    tempRange: '-54 °C to +232 °C (PTFE) / +538 °C (Grafoil)',
    materials: 'SS 316 / 316L, Carbon Steel, Hastelloy',
    sizeRange: '1/2" NPT · Direct & Remote Mount',
    endConnections: 'Coplanar Flange, Pipe-to-Pipe (1/2" NPT)',
    standards: 'IEC 61518 · MSS SP-99 · 1.5× Hydrotested',
    applications: [
      'Differential pressure (DP) flow & level transmitters',
      'Zero-check and equalization during maintenance',
      'Refinery and chemical plant instrument racks',
    ],
    relatedIds: ['two-way-manifolds', 'five-way-manifolds', 'condensate-pots'],
    image: MEDIA_ASSETS.valvesManifolds,
  },
  {
    id: 'five-way-manifolds',
    code: 'AE-5VM',
    category: 'Manifolds',
    name: 'Five-Way Manifolds',
    seoTitle: '5 Way Manifold Valve Supplier Pune | Direct & Remote Mount – Aster Engineering',
    seoDescription:
      '5-way manifold valves in SS 316/316L, Monel & carbon steel up to 6,000 PSI. Leading manifold valve supplier in Pune for DP transmitters and metering skids.',
    imageAlt:
      'CNC-machined SS 316 5-way instrumentation manifold valve from Aster Engineering Pune',
    summary:
      'Complete 5-valve instrumentation manifolds with dual isolation, dual vent/drain, and central equalizing control in one solid block.',
    pressureRating: 'Up to 6,000 PSI (414 bar)',
    tempRange: '-54 °C to +232 °C (PTFE) / +538 °C (Grafoil)',
    materials: 'SS 316 / 316L, Monel, Carbon Steel',
    sizeRange: '1/2" NPT Process × 1/4" NPT Vent',
    endConnections: 'Direct Transmitter Mount & Remote Pipe Mount',
    standards: 'IEC 61518 · MSS SP-99 · EN 10204 3.1 MTC',
    applications: [
      'Full isolation, calibration, and venting of DP transmitters',
      'Steam and gas custody metering skids',
      'Power generation and petrochemical control loops',
    ],
    relatedIds: ['three-way-manifolds', 'condensate-pots', 'double-compression-tube-fittings'],
    image: MEDIA_ASSETS.hero,
  },
  {
    id: 'double-compression-tube-fittings',
    code: 'AE-DCTF',
    category: 'Fittings & Tubes',
    name: 'Double Compression Tube Fittings',
    seoTitle: 'Double Compression Instrumentation Tube Fittings Pune – Aster Engineering',
    seoDescription:
      'Twin-ferrule double compression instrumentation tube fittings in SS 316, brass & Monel. Leak-proof unions, elbows, tees & bulkhead connectors in Pune.',
    imageAlt:
      'Double compression twin-ferrule SS 316 instrumentation tube fittings by Aster Engineering Pune',
    summary:
      'Twin-ferrule double compression instrumentation tube fittings engineered for vibration-resistant, leak-tight seals without welding or flaring.',
    pressureRating: 'Up to 10,000 PSI (Tube Wall Dependent)',
    tempRange: '-196 °C to +538 °C (Alloy Dependent)',
    materials: 'SS 316 / 316L, SS 304, Brass, Monel 400',
    sizeRange: '1/8" to 1" OD & 3 mm to 25 mm Metric OD',
    endConnections: 'Double-Ferrule Tube × Male/Female NPT, BSPT, BSPP',
    standards: 'ASTM F1387 · Silver-Plated Anti-Galling Nuts',
    applications: [
      'Process analyzer panels and impulse tubing hook-ups',
      'High-vibration oil & gas compressor instrumentation',
      'Precision hydraulic and pneumatic control lines',
    ],
    relatedIds: ['pipe-fittings', 'hydraulic-fittings', 'needle-valves'],
    image: MEDIA_ASSETS.tubeFittings,
  },
  {
    id: 'pipe-fittings',
    code: 'AE-PF',
    category: 'Fittings & Tubes',
    name: 'Pipe Fittings',
    seoTitle: 'High Pressure Instrumentation Pipe Fittings Pune – Aster Engineering',
    seoDescription:
      'CNC-machined hex nipples, elbows, tees, crosses, unions & couplings up to 10,000 PSI. Go/No-Go thread verified pipe fittings supplier in Talawade, Pune.',
    imageAlt:
      'CNC-machined stainless steel NPT and BSP high-pressure pipe fittings in Pune',
    summary:
      'Precision-machined hex nipples, elbows, tees, crosses, unions, bushings, and couplings with clean gauge-verified threads.',
    pressureRating: '3,000 PSI / 6,000 PSI / 10,000 PSI',
    tempRange: '-50 °C to +450 °C',
    materials: 'SS 316 / 316L, SS 304, Brass, Carbon Steel',
    sizeRange: '1/8" to 2" NPT / BSP / BSPT & Tube OD',
    endConnections: 'NPT, BSPT, BSPP, Socket Weld, Double-Ferrule',
    standards: 'ASME B16.11 · ASME B1.20.1 · 100% Thread Gauged',
    applications: [
      'High-pressure hydraulic and pneumatic lines',
      'Process piping and instrumentation hook-ups',
      'Air, gas, and utility distribution headers',
    ],
    relatedIds: ['double-compression-tube-fittings', 'hydraulic-fittings', 'gate-valves'],
    image: MEDIA_ASSETS.tubeFittings,
  },
  {
    id: 'hydraulic-fittings',
    code: 'AE-HF',
    category: 'Fittings & Tubes',
    name: 'Hydraulic Fittings',
    seoTitle: 'Hydraulic Fittings Manufacturer & Supplier Pune – Aster Engineering',
    seoDescription:
      'High-pressure hydraulic fittings, JIC 37° flare adapters, DIN 2353 bite-type connectors, and SAE blocks in SS 316 and carbon steel from Aster Engineering Pune.',
    imageAlt:
      'High-pressure stainless steel and carbon steel hydraulic fittings manufactured in Pune',
    summary:
      'Heavy-duty hydraulic adapters, DIN 2353 single/double bite connectors, JIC 37° flare fittings, and SAE port blocks for fluid power systems.',
    pressureRating: 'Up to 10,000 PSI (689 bar)',
    tempRange: '-40 °C to +250 °C',
    materials: 'SS 316, Carbon Steel (Zinc-Nickel Plated), Brass',
    sizeRange: '1/4" to 2" BSP / NPT / JIC & 6 mm to 38 mm OD',
    endConnections: 'JIC 37°, BSPP (O-Ring Seal), NPT, Metric DIN',
    standards: 'SAE J514 · DIN 2353 / ISO 8434-1',
    applications: [
      'Hydraulic power packs and heavy industrial presses',
      'High-pressure test rigs and actuator manifolds',
      'Mobile hydraulics and machine tool coolant circuits',
    ],
    relatedIds: ['double-compression-tube-fittings', 'pipe-fittings', 'check-valves'],
    image: MEDIA_ASSETS.tubeFittings,
  },
  {
    id: 'siphon-tubes',
    code: 'AE-ST',
    category: 'Fittings & Tubes',
    name: 'Siphon Tubes',
    seoTitle: 'Steam Siphon Tubes U-Type & Pigtail Coil Pune – Aster Engineering',
    seoDescription:
      'Seamless U-type and pigtail coil siphon tubes in SS 316 & carbon steel to protect pressure gauges from live steam up to +538 °C. Supplied by Aster Engineering Pune.',
    imageAlt:
      'Seamless stainless steel U-type and pigtail coil siphon tubes for steam pressure gauges',
    summary:
      'Seamless U-type and pigtail coil siphon tubes engineered to protect pressure gauges and switches from high-temperature steam and media.',
    pressureRating: 'Up to 6,000 PSI (Schedule 40 / 80 / 160)',
    tempRange: 'Up to +538 °C Steam Service',
    materials: 'SS 316 / 316L, SS 304, Carbon Steel A106 Gr. B',
    sizeRange: '1/4" & 1/2" Pipe Size · U-Type & Coil Type',
    endConnections: 'Male/Female NPT, BSP, Socket Weld',
    standards: 'ASME B31.1 · Seamless Cold-Bent Tubing',
    applications: [
      'Steam boiler and turbine pressure gauge protection',
      'Condensate barrier before pressure switches',
      'High-temperature process piping in power & chemical plants',
    ],
    relatedIds: ['condensate-pots', 'pressure-snubbers', 'needle-valves'],
    image: MEDIA_ASSETS.industriesPlant,
  },
  {
    id: 'condensate-pots',
    code: 'AE-CP',
    category: 'Fittings & Tubes',
    name: 'Condensate Pots',
    seoTitle: 'Steam Condensate Pots & Seal Chambers Pune – Aster Engineering',
    seoDescription:
      'Welded and seamless SS 316 and carbon steel condensate pots (steam seal chambers) for DP flow and boiler level instrumentation from Aster Engineering Pune.',
    imageAlt:
      'Stainless steel condensate pots and steam seal chambers for differential pressure instrumentation',
    summary:
      'Precision-fabricated condensate pots and seal chambers maintaining uniform condensate heads in high-temperature steam DP flow and level loops.',
    pressureRating: 'Up to 6,000 PSI · Schedule 40 / 80 / 160 / XXS',
    tempRange: 'Up to +538 °C High-Temperature Steam',
    materials: 'SS 316 / 316L, SS 304, Carbon Steel A106 Gr. B',
    sizeRange: '2" to 4" NB Chamber · 1/2" / 3/4" Ports',
    endConnections: 'NPT, Socket Weld, Butt Weld, Flanged',
    standards: 'ASME Sec. VIII Design · 100% Hydrostatic & Dye Penetrant Tested',
    applications: [
      'Steam differential pressure flow measurement',
      'Boiler drum level transmitter protection',
      'Thermal power and captive cogeneration plants',
    ],
    relatedIds: ['five-way-manifolds', 'siphon-tubes', 'globe-valves'],
    image: MEDIA_ASSETS.industriesPlant,
  },
  {
    id: 'pressure-snubbers',
    code: 'AE-PS',
    category: 'Fittings & Tubes',
    name: 'Pressure Snubbers',
    seoTitle: 'Pressure Snubbers & Gauge Pulsation Dampeners Pune – Aster Engineering',
    seoDescription:
      'Sintered porous disc and piston-type pressure snubbers in SS 316 & brass to protect gauges from pressure spikes and surges. Manufactured in Talawade, Pune.',
    imageAlt:
      'Stainless steel SS 316 sintered and piston pressure snubbers for gauge pulsation protection',
    summary:
      'Sintered SS 316 porous-element and adjustable piston pressure snubbers engineered to dampen hydraulic surges, water hammer, and pump pulsations.',
    pressureRating: 'Up to 10,000 PSI (689 bar)',
    tempRange: '-54 °C to +400 °C',
    materials: 'SS 316 / 316L, Brass, Monel',
    sizeRange: '1/4" & 1/2" Male × Female NPT / BSP',
    endConnections: 'Male × Female NPT, BSP, BSPT',
    standards: 'ASME B40.100 Compatible · 100% Pressure Checked',
    applications: [
      'Reciprocating pump and compressor pressure gauge damping',
      'Hydraulic shock and surge protection on test benches',
      'Extending service life of pressure transmitters and switches',
    ],
    relatedIds: ['needle-valves', 'siphon-tubes', 'two-way-manifolds'],
    image: MEDIA_ASSETS.valvesManifolds,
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

