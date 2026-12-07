export const PROCESS_STAGES = [
  {
    id: 'fibre-blowroom',
    step: '01',
    phase: 'Blowroom & Fibre Grading',
    nav: 'Fibre Opening',
    title: 'Raw Bale Selection & Fibre Opening',
    subtitle: 'Long-staple cotton, Lenzing bamboo, modal, and natural hemp blends.',
    telemetry: [
      { label: 'Staple Length', value: '29 – 34 mm' },
      { label: 'Trash Removal', value: '99.4% Clean' },
    ],
    specs: []
  },
  {
    id: 'ring-spinning',
    step: '02',
    phase: 'Carding, Combing & Ring-Spinning',
    nav: 'Ring Spinning',
    title: 'Precision Drafting & Compact Yarn Twist',
    subtitle: 'Engineered across Ne 1/6 to Ne 1/120 in single and multi-ply counts.',
    telemetry: [
      { label: 'Count Range', value: 'Ne 1/6 – 1/120' },
      { label: 'Mill Climate', value: '65% RH · 22°C' },
    ],
    specs: [],
  },
  {
    id: 'weaving-loom',
    step: '03',
    phase: 'Warping, Sizing & Weaving',
    nav: 'Weaving',
    title: 'High-Speed Air-Jet & Rapier Loom Interlacing',
    subtitle: '50,000+ metres monthly output in greige, twill, percale, and yarn-dyed weaves.',
    telemetry: [
      { label: 'Loom Output', value: '50,000+ m / mo' },
      { label: 'Fabric Width', value: '44" – 120" Wide' },
    ],
    specs: [],
  },
  {
    id: 'qa-export',
    step: '04',
    phase: '4-Point Inspection & Export Dispatch',
    nav: 'QA & Export',
    title: 'Optical QA Grading & Container Packing',
    subtitle: 'Full lot traceability from Coimbatore spinning floor to global ports.',
    telemetry: [
      { label: 'Inspection Std', value: 'ASTM 4-Point QA' },
      { label: 'Export Share', value: '80% Global FCL/LCL' },
    ],
    specs: [],
  },
];