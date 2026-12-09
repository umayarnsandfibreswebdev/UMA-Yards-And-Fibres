export const PRODUCT_CATEGORIES = [
  {
    id: 'fiber',
    number: '01',
    name: 'Fiber',
    tagline: 'Raw, Regenerated & Natural Bast Fibres',
    description:
      'Carefully graded virgin, regenerated, and bast fibres prepared for open-end and ring-spinning mills across India and international textile hubs.',
    heroImage: '/prod-fibres.png',
    products: [
      {
        id: 'recycled-100-cotton',
        name: 'Recycled 100% Cotton',
        subtitle: 'Regenerated Break-Comber Cotton Fibre',
        image: '/prod-fibres.png',
        certifications: ['GRS Certified', 'Pre-Consumer Cotton'],
        summary:
          '100% Cotton Break Comber—also known as Regenerated or Recycled Cotton Fiber—is produced from ring-frame cotton yarn waste and engineered as a clean, uniform raw material for open-end spinning mills producing coarse-count yarns.',
        specs: [
          { label: 'Composition', value: '100% Regenerated Ring-Frame Cotton' },
          { label: 'Bale Weight', value: '100 – 120 kg Compressed Bales' },
          { label: 'Trash Content', value: 'Low Trash Grade (1% – 2%)' },
          { label: 'Primary End-Use', value: 'Open-End (OE) Spinning, Coarse Yarns, Denim & Home Textiles' },
          { label: 'Quality Assurance', value: 'Staple & Trash Tested per Lot' },
        ],
        highlights: [
          'Consistent staple distribution suited for high-speed rotor spinning',
          'Available in natural raw white and sorted shade lots',
          'Mill-direct bulk dispatch from Coimbatore',
        ],
      },
      {
        id: 'recycled-100-viscose',
        name: 'Recycled 100% Viscose',
        subtitle: 'Regenerated Cellulosic Spinning Fibre',
        image: '/prod-fibres.png',
        certifications: ['GRS Certified', 'OEKO-TEX Standard 100'],
        summary:
          'Cleanly opened regenerated viscose fibre offering soft hand-feel, reliable lustre, and smooth blending performance with cotton or polyester in ring and rotor spinning.',
        specs: [
          { label: 'Composition', value: '100% Regenerated Cellulosic Viscose' },
          { label: 'Denier / Cut Length', value: '1.2 – 1.5 Denier · 38 – 44 mm' },
          { label: 'Packing Format', value: 'Compressed Export Bales' },
          { label: 'Primary End-Use', value: 'Blended Apparel Yarns, Soft Knits & Woven Shirting' },
          { label: 'Quality Assurance', value: 'Moisture & Evenness Checked' },
        ],
        highlights: [
          'Smooth drafting behavior in cotton-viscose intimate blends',
          'Uniform dye uptake across bulk production lots',
          'Custom bale-lot allocation for repeat mill programs',
        ],
      },
      {
        id: 'hemp-fiber',
        name: 'Hemp Fiber',
        subtitle: 'Cottonized Natural Bast Fibre',
        image: '/prod-fibres.png',
        certifications: ['Organic Cultivation', 'OEKO-TEX Standard 100'],
        summary:
          'Degummed and cottonized natural hemp fibre prized for high tensile strength, natural breathability, and antimicrobial durability in sustainable yarn spinning.',
        specs: [
          { label: 'Composition', value: '100% Natural Cottonized Bast Hemp' },
          { label: 'Staple Length (UHML)', value: '35 – 40 mm (Spinning Ready)' },
          { label: 'Bundle Tenacity', value: '38 – 40 G/Tex' },
          { label: 'Primary End-Use', value: 'Cotton-Hemp Blended Yarns, Denim, Canvas & Resortwear' },
          { label: 'Quality Assurance', value: 'Moisture & Tenacity Tested' },
        ],
        highlights: [
          'Cottonized staple length compatible with standard short-staple machinery',
          'High tensile resilience and natural UV resistance',
          'Available for 15% to 55% hemp-cotton blend programs',
        ],
      },
      {
        id: 'polyester-break-comber',
        name: 'Polyester Break Comber',
        subtitle: 'Recycled Polyester Spinning Fibre',
        image: '/prod-fibres.png',
        certifications: ['GRS Certified', 'Global Recycled Standard'],
        summary:
          'Uniform recycled polyester fibre processed for high tenacity and low nep levels, designed for PC blended yarns, sewing threads, and technical textiles.',
        specs: [
          { label: 'Composition', value: '100% Recycled Polyester Fibre' },
          { label: 'Denier / Staple', value: '1.2 – 1.4 Denier · 38 – 44 mm' },
          { label: 'Lustre Options', value: 'Semi-Dull & Optical White' },
          { label: 'Primary End-Use', value: 'Poly-Cotton (PC) Yarns, Hosiery & Workwear Fabrics' },
          { label: 'Quality Assurance', value: 'Crimp & Tenacity Verified' },
        ],
        highlights: [
          'Low spin-finish variation for trouble-free carding',
          'Consistent shrinkage control in heat-set fabrics',
          'Ready container & domestic truckload availability',
        ],
      },
      {
        id: 'bamboo-fiber',
        name: 'Bamboo Fiber',
        subtitle: 'Regenerated Bamboo Cellulosic Fibre',
        image: '/prod-fibres.png',
        certifications: ['OCS / FSC Sourced', 'OEKO-TEX Standard 100'],
        summary:
          'Silky, breathable bamboo fibre delivering natural moisture wicking and a cool drape for luxury innerwear, loungewear, and sustainable towelling.',
        specs: [
          { label: 'Composition', value: '100% Regenerated Bamboo Pulp Fibre' },
          { label: 'Denier / Staple', value: '1.2 – 1.5 Denier · 38 mm' },
          { label: 'Moisture Regain', value: '11% – 13% Natural Absorbency' },
          { label: 'Primary End-Use', value: '100% Bamboo & Bamboo-Cotton Yarns, Towels & Knits' },
          { label: 'Quality Assurance', value: 'Uster & Fibre Fineness Tested' },
        ],
        highlights: [
          'Exceptionally soft hand-feel with natural drape',
          'Clean carding performance in 100% or 70/30 bamboo-cotton blends',
          'Export-packed in moisture-protected bales',
        ],
      },
    ],
  },
  {
    id: 'yarns',
    number: '02',
    name: 'Yarns',
    tagline: 'Ring-Spun, Compact, Vortex & Natural Blend Yarns',
    description:
      'Precision-spun greige and cellulosic yarns tested on Uster standards for weaving, circular knitting, flat knitting, and technical end-uses.',
    heroImage: '/prod-yarns.png',
    products: [
      {
        id: 'greige-cotton-yarn',
        name: 'Greige Cotton Yarn',
        subtitle: 'Carded, Combed, Compact & Open-End Cotton Yarns',
        image: '/prod-yarns.png',
        certifications: ['BCI Cotton', 'GOTS Organic', 'OCS Certified'],
        summary:
          'High-tenacity greige cotton yarns spun from select long-staple Indian and imported cottons, engineered for low hairiness and superior weaving and knitting efficiency.',
        specs: [
          { label: 'Count Range', value: 'Ne 1/6 to Ne 1/120 (Single & Multifold)' },
          { label: 'Spinning Systems', value: 'Combed, Compact, Carded, Slub & Open-End' },
          { label: 'Strength (CSP / RKM)', value: 'CSP 2000 – 3300 · RKM 18 – 25' },
          { label: 'Packaging', value: '1.89 kg Cones · 45.36 kg PP Bags / Cartons' },
          { label: 'Quality Assurance', value: 'Uster Evenness & Classimat Cleared' },
        ],
        highlights: [
          'Available in Warp & Hosiery twist multipliers',
          'Contamination-controlled blowroom & optical yarn clearing',
          'Organic (GOTS/OCS) and BCI traceable lots available',
        ],
      },
      {
        id: 'viscose-yarns',
        name: 'Viscose Yarns',
        subtitle: 'Birla Viscose, Lenzing Ecovero & Micro Modal Yarns',
        image: '/prod-yarns.png',
        certifications: ['Lenzing / Birla Sourced', 'OEKO-TEX Standard 100'],
        summary:
          'Manufactured from premium cellulosic fibres to pass strict industry quality tests, our viscose yarns offer high tensile strength, low shrinkage, and luminous drape across ring and vortex spinning.',
        specs: [
          { label: 'Count Range', value: 'Ne 16/1 to Ne 60/1 (Ring & Vortex / MVS)' },
          { label: 'Fibre Variants', value: 'Birla Viscose, Lenzing Ecovero, Modal & Micro Modal' },
          { label: 'Key Properties', value: 'High Tenacity, Anti-Shrinkage & Smooth Lustre' },
          { label: 'Packaging', value: 'Paper Cones in Export-Grade Cartons / Pallets' },
          { label: 'Quality Assurance', value: 'Uster CV% & Hairiness Verified' },
        ],
        highlights: [
          'Available in 100% viscose as well as cotton-viscose blends',
          'Low pilling and clean stitch definition for fine circular knits',
          'Full mill test reports and shade-lot consistency',
        ],
      },
      {
        id: 'polyester-yarn',
        name: 'Polyester Yarn',
        subtitle: '100% Spun Polyester & Poly-Cotton (PC) Blended Yarns',
        image: '/prod-yarns.png',
        certifications: ['GRS Recycled Option', 'OEKO-TEX Standard 100'],
        summary:
          'Durable 100% spun polyester and intimate poly-cotton blended yarns engineered for uniform strength, colourfastness, and high-loom productivity.',
        specs: [
          { label: 'Count Range', value: 'Ne 10/1 to Ne 60/1 (Single & TFO Doubled)' },
          { label: 'Blend Ratios', value: '100% Poly · PC 65:35, 60:40, 52:48, 80:20' },
          { label: 'Options', value: 'Virgin & GRS Recycled Polyester' },
          { label: 'Primary End-Use', value: 'Suiting, Shirting, Workwear, Fleece & Uniforms' },
          { label: 'Quality Assurance', value: 'Auto-Cone Spliced & Electronic Cleared' },
        ],
        highlights: [
          'Knotless spliced cones for high-speed airjet and rapier looms',
          'Custom blend ratios spun to buyer technical sheets',
          'Consistent batch-to-batch whiteness and dye affinity',
        ],
      },
      {
        id: 'hemp-yarn',
        name: 'Hemp Yarn',
        subtitle: '100% Hemp & Cotton-Hemp Sustainable Yarns',
        image: '/prod-yarns.png',
        certifications: ['Organic Hemp', 'OEKO-TEX Standard 100'],
        summary:
          'Natural bast hemp yarns spun pure or blended with organic cotton for artisanal texture, high durability, and breathable all-season apparel.',
        specs: [
          { label: 'Count Range', value: 'Ne 8/1 to Ne 30/1 (Weaving & Knitting)' },
          { label: 'Blend Options', value: '100% Hemp · 55/45 & 30/70 Hemp-Organic Cotton' },
          { label: 'Character', value: 'Natural Slub Texture, High Wet & Dry Strength' },
          { label: 'Primary End-Use', value: 'Resortwear, Denim, Chino Twills & Home Furnishings' },
          { label: 'Quality Assurance', value: 'Tenacity & Twist Tested' },
        ],
        highlights: [
          'Softened enzyme-friendly fibre prep for comfortable skin contact',
          'Distinctive organic slub aesthetics without weak spots',
          'Available in raw natural ecru and bleach-ready lots',
        ],
      },
      {
        id: 'linen-yarn',
        name: 'Linen Yarn',
        subtitle: '100% Flax Linen & Cotton-Linen Blended Yarns',
        image: '/prod-yarns.png',
        certifications: ['European Flax Sourced', 'OEKO-TEX Standard 100'],
        summary:
          'Crisp, cool-touch linen and cotton-linen yarns spun for fine shirting, summer tailoring, and elevated home textiles.',
        specs: [
          { label: 'Count Range', value: 'Ne 10/1 to Ne 40/1 · 25 Lea to 60 Lea' },
          { label: 'Blend Options', value: '100% Linen · 55/45, 70/30 & 85/15 Cotton-Linen' },
          { label: 'Lustre & Hand', value: 'Natural Flax Sheen with Crisp Breathability' },
          { label: 'Primary End-Use', value: 'Shirting, Kurtas, Trousers, Drapery & Table Linen' },
          { label: 'Quality Assurance', value: 'Evenness & Lea Strength Tested' },
        ],
        highlights: [
          'Balanced twist for clean warp sizing and smooth weft insertion',
          'Natural unbleached melange and bleached white options',
          'Reliable repeat supply for seasonal fashion programs',
        ],
      },
      {
        id: 'bamboo-yarn',
        name: 'Bamboo Yarn',
        subtitle: '100% Bamboo & Bamboo-Cotton Combed Yarns',
        image: '/prod-yarns.png',
        certifications: ['OCS Certified', 'OEKO-TEX Standard 100'],
        summary:
          'Ultra-soft, breathable bamboo yarns with natural thermal regulation and silky drape for premium knitwear, shirting, and luxury bath linens.',
        specs: [
          { label: 'Count Range', value: 'Ne 16/1 to Ne 60/1 (Single & 2-Ply)' },
          { label: 'Blend Options', value: '100% Bamboo · 70/30 & 50/50 Bamboo-Organic Cotton' },
          { label: 'Surface Finish', value: 'Low Hairiness, Silky Lustre' },
          { label: 'Primary End-Use', value: 'Tees, Activewear, Innerwear, Towels & Baby Apparel' },
          { label: 'Quality Assurance', value: 'Uster Evenness & Hairiness Tested' },
        ],
        highlights: [
          'Superior moisture absorption and soft drape',
          'Clean knitting performance on fine-gauge circular machines',
          'Available with GOTS / OCS transaction certificates',
        ],
      },
    ],
  },
  {
    id: 'fabrics',
    number: '03',
    name: 'Fabrics',
    tagline: 'Woven Greige, Yarn-Dyed & Circular Knitted Fabrics',
    description:
      'Loomstate greige, yarn-dyed checks and stripes, stretch twills, and circular knits inspected to 4-point international standards.',
    heroImage: '/prod-fabrics.png',
    products: [
      {
        id: '100-cotton-greige',
        name: '100% Cotton Greige',
        subtitle: 'Airjet & Rapier Woven Loomstate Cotton Fabrics',
        image: '/prod-fabrics.png',
        certifications: ['BCI Cotton', 'GOTS Organic', '4-Point Inspected'],
        summary:
          'Precision-woven 100% cotton greige fabrics in plain, poplin, twill, sateen, and canvas constructions ready for bleaching, dyeing, or rotary/digital printing.',
        specs: [
          { label: 'Weaves', value: 'Plain, Poplin, Twill, Drill, Sateen, Oxford & Canvas' },
          { label: 'Weight & Width', value: '90 – 340 GSM · 44" to 118" Width' },
          { label: 'Monthly Capacity', value: '50,000+ Metres / Month' },
          { label: 'Loom Type', value: 'Shuttleless Airjet & Rapier Looms' },
          { label: 'Inspection', value: '100% 4-Point American Grading Standard' },
        ],
        highlights: [
          'Clean selvedges and uniform reed/pick density',
          'RFD (Ready for Dyeing) and bleached finishes available on request',
          'Custom EPI × PPI construction development for bulk buyers',
        ],
      },
      {
        id: '100-polyester-greige',
        name: '100% Polyester Greige',
        subtitle: 'Spun & Filament Greige Woven Fabrics',
        image: '/prod-fabrics.png',
        certifications: ['GRS Recycled Option', '4-Point Inspected'],
        summary:
          'Dimensionally stable 100% polyester greige fabrics engineered for high tensile strength, crisp pleat retention, and uniform disperse dyeing.',
        specs: [
          { label: 'Weaves', value: 'Plain, Twill, Gabardine, Matt & Taffeta' },
          { label: 'Weight & Width', value: '100 – 280 GSM · 58" to 63" Width' },
          { label: 'Yarn Types', value: 'Spun Polyester & Textured Filament' },
          { label: 'Primary End-Use', value: 'Uniforms, Workwear, Linings, Bags & Sublimation Print' },
          { label: 'Inspection', value: '4-Point Mill Quality Graded' },
        ],
        highlights: [
          'High tear resistance and low thermal shrinkage',
          'Available in virgin and GRS-certified recycled polyester',
          'Bulk roll packing with full metre-by-metre inspection logs',
        ],
      },
      {
        id: 'knitted-fabrics',
        name: 'Knitted Fabrics',
        subtitle: 'Single Jersey, Airtex/Pique, Loop Knit & Interlock',
        image: '/prod-fabrics.png',
        certifications: ['GOTS Organic', 'BCI Cotton', 'OEKO-TEX Standard 100'],
        summary:
          'Circular knitted fabrics produced across organic combed cotton, cotton-polyester, bamboo, hemp blends, and Lenzing/Birla viscose in open-width or tubular form.',
        specs: [
          { label: 'Structures', value: 'Single Jersey, Airtex / Pique, Loop Knit, Rib & Interlock' },
          { label: 'Yarn Counts & GSM', value: '20s – 40s Counts · 145 – 300 GSM' },
          { label: 'Machine Dia', value: 'Dia 28", 30" & 32" (Tubular & Open Width)' },
          { label: 'Finishes', value: 'Bio Wash, Silicone Softener, Enzyme & All-Over Prints' },
          { label: 'Fibre Options', value: 'Organic Cotton, Bamboo, Hemp Blend, Viscose & PC' },
        ],
        highlights: [
          'Compact-finished for minimal residual shrinkage (< 3%)',
          'Available in greige, solid dyed, melange, and rotary printed lots',
          'Ideal for T-shirts, polos, hoodies, loungewear, and kidswear',
        ],
      },
      {
        id: 'linen-grey-fabrics',
        name: 'Linen Grey Fabrics',
        subtitle: '100% Linen & Cotton-Linen Loomstate Fabrics',
        image: '/prod-fabrics.png',
        certifications: ['European Flax Sourced', '4-Point Inspected'],
        summary:
          'Breathable 100% linen and cotton-linen greige fabrics woven with natural slub character for shirting, resortwear, trousers, and drapery.',
        specs: [
          { label: 'Constructions', value: '40 Lea, 25 Lea & 60 Lea Plain / Slub Weaves' },
          { label: 'Blend Options', value: '100% Linen · 85/15, 70/30 & 55/45 Cotton-Linen' },
          { label: 'Width & GSM', value: '58" – 63" Width · 130 – 240 GSM' },
          { label: 'Primary End-Use', value: 'Shirting, Kurtas, Summer Suits & Soft Furnishings' },
          { label: 'Inspection', value: '4-Point Inspected Export Rolls' },
        ],
        highlights: [
          'Natural ecru flax shade with authentic slub texture',
          'Smooth finish ready for piece-dyeing or garment washing',
          'Consistent width control across bulk runs',
        ],
      },
      {
        id: 'lycra-greige-fabrics',
        name: 'Lycra Greige Fabrics',
        subtitle: 'Cotton-Elastane Stretch Poplin, Twill & Sateen',
        image: '/prod-fabrics.png',
        certifications: ['BCI Cotton', '4-Point Inspected'],
        summary:
          'Core-spun cotton-lycra greige fabrics engineered for balanced weft stretch, crisp recovery, and tailored comfort in chinos, shirts, and dresses.',
        specs: [
          { label: 'Composition', value: '97% Cotton / 3% Lycra (or 98% / 2% Stretch)' },
          { label: 'Weaves', value: 'Stretch Poplin, Twill, Gabardine & Sateen' },
          { label: 'Width & GSM', value: '58" – 61" Greige Width · 140 – 290 GSM' },
          { label: 'Recovery', value: '15% – 22% Controlled Weft Stretch & Low Growth' },
          { label: 'Inspection', value: '4-Point Inspected & Heat-Set Ready' },
        ],
        highlights: [
          'Core-spun elastane prevents grin-through after dyeing',
          'Uniform tension across full roll length',
          'Custom count and stretch ratios developed on order',
        ],
      },
      {
        id: 'nylon-grey-fabric',
        name: 'Nylon Grey Fabric',
        subtitle: 'High-Tenacity Nylon & Nylon-Cotton Greige',
        image: '/prod-fabrics.png',
        certifications: ['OEKO-TEX Standard 100', '4-Point Inspected'],
        summary:
          'Lightweight, abrasion-resistant nylon and nylon-cotton greige fabrics designed for outerwear, activewear, technical shells, and utility gear.',
        specs: [
          { label: 'Composition', value: '100% Nylon & Nylon-Cotton (NyCo) Blends' },
          { label: 'Weaves', value: 'Taffeta, Ripstop, Plain & Twill' },
          { label: 'Weight & Width', value: '75 – 220 GSM · 58" – 62" Width' },
          { label: 'Primary End-Use', value: 'Windbreakers, Activewear, Luggage & Technical Workwear' },
          { label: 'Inspection', value: '4-Point Mill Graded' },
        ],
        highlights: [
          'High tensile and tear strength at low fabric weight',
          'Smooth surface ideal for water-repellent (DWR) or PU coating',
          'Consistent filament denier and weave density',
        ],
      },
      {
        id: 'yarn-dyed-fabric',
        name: 'Yarn Dyed Fabric',
        subtitle: 'Checks, Stripes, Chambrays, Seersucker & Dobby',
        image: '/prod-fabrics.png',
        certifications: ['AZO-Free Vat/Reactive Dyes', 'BCI / GOTS'],
        summary:
          'Crisp yarn-dyed shirtings and bottomweights woven from reactive- and vat-dyed combed cotton and linen blends for lasting colour vibrancy.',
        specs: [
          { label: 'Patterns', value: 'Gingham, Madras Checks, Multi-Stripes, Chambray & Dobby' },
          { label: 'Yarn Counts', value: 'Ne 30/1 to Ne 80/2 Combed & Compact Cotton' },
          { label: 'Weight & Width', value: '110 – 210 GSM · 58" Finished Width' },
          { label: 'Finishing', value: 'Mercerized, Sanforized & Soft Peach / Easy-Care' },
          { label: 'Colourfastness', value: 'ISO 105 Wash & Rubbing Fastness Tested' },
        ],
        highlights: [
          'Custom CAD check/stripe handloom & deskloom strike-offs in 7–10 days',
          'Pre-shrunk sanforized finishing (< 2% shrinkage)',
          'Low minimums for seasonal capsule collections alongside bulk lots',
        ],
      },
      {
        id: '100-bamboo-fabrics',
        name: '100% Bamboo Fabrics',
        subtitle: 'Woven & Knitted Pure Bamboo & Bamboo-Cotton Textiles',
        image: '/prod-fabrics.png',
        certifications: ['OCS Certified', 'OEKO-TEX Standard 100'],
        summary:
          'Luxuriously soft 100% bamboo woven and knitted fabrics offering natural breathability, silky fluid drape, and cool comfort.',
        specs: [
          { label: 'Constructions', value: 'Poplin, Twill, Sateen, Muslin & Single Jersey' },
          { label: 'Composition', value: '100% Bamboo & 70/30 Bamboo-Organic Cotton' },
          { label: 'Weight & Width', value: '115 – 220 GSM · 58" – 63" Width' },
          { label: 'Primary End-Use', value: 'Resort Shirts, Sleepwear, Baby Swaddles & Bedding' },
          { label: 'Inspection', value: '4-Point Inspected & Bio-Softened' },
        ],
        highlights: [
          'Silky cashmere-like hand-feel with natural moisture management',
          'Available in greige, optic white, and custom reactive shades',
          'Certified eco-conscious supply chain from fibre to roll',
        ],
      },
    ],
  },
  {
    id: 'towels',
    number: '04',
    name: 'Towels',
    tagline: 'Hospitality, Retail & Kitchen Terry Collections',
    description:
      'High-absorbency terry, waffle, and dobby-border towels crafted in organic cotton, bamboo, and EcoVero blends for hotels, spas, and retail brands.',
    heroImage: '/prod-towels.png',
    products: [
      {
        id: 'varieties-of-towels',
        name: 'Varieties Of Towels',
        subtitle: 'Bath, Beach, Hand, Face & Kitchen/Tea Towel Programs',
        image: '/prod-towels.png',
        certifications: ['GOTS Organic', 'OEKO-TEX Standard 100', 'Fair-Trade Option'],
        summary:
          'Complete terry and flat-weave towelling collections woven with ring-spun zero-twist, combed cotton, bamboo, and EcoVero yarns for plush absorbency and commercial wash durability.',
        specs: [
          { label: 'Product Range', value: 'Bath Towels, Bath Sheets, Beach, Hand, Face & Tea Towels' },
          { label: 'GSM Range', value: '350 GSM to 650 GSM (Lightweight to Plush Spa)' },
          { label: 'Standard Sizes', value: '30×30 cm, 40×60 cm, 50×90 cm, 70×140 cm, 80×160 cm' },
          { label: 'Yarn Counts', value: '12s, 14s, 16s Single & 2/20s, 2/40s Ring-Spun Pile' },
          { label: 'Fibre Options', value: '100% Organic Cotton, Bamboo-Cotton & EcoVero' },
        ],
        highlights: [
          'Custom jacquard logos, dobby borders, and woven brand labels',
          'Vat-dyed hospitality whites & colours tested for industrial laundering',
          'Retail-ready belly-band, ribbon, or export carton packaging',
        ],
      },
    ],
  },
  {
    id: 'garments',
    number: '05',
    name: 'Garments',
    tagline: 'Export-Compliant Essential Apparel & Workwear',
    description:
      'Vertically integrated cut-and-sew production utilizing our in-house yarn-dyed, linen-blend, and heavy twill fabrics under international social compliance.',
    heroImage: '/prod-garments.png',
    products: [
      {
        id: 'loungewear-essentials',
        name: 'Boxer Shorts, Pajamas, Kurtas & Aprons',
        subtitle: 'Private-Label Woven & Knit Apparel Manufacturing',
        image: '/prod-garments.png',
        certifications: ['Social Compliance Audited', 'GOTS / BCI Options'],
        summary:
          'Export-grade stitched garments crafted directly from our Coimbatore woven and knitted fabrics, offering private-label OEM manufacturing with full size-set grading and needle-detected packing.',
        specs: [
          { label: 'Core Styles', value: 'Yarn-Dyed Boxer Shorts, Lounge Pajamas, Kurtas & Utility Aprons' },
          { label: 'Fabric Bases', value: 'Combed Poplin, Yarn-Dyed Checks, Linen-Cotton & Heavy Twill' },
          { label: 'Customization', value: 'Custom Woven Labels, Embossed Elastic, Embroidery & Packaging' },
          { label: 'Compliance', value: 'International Social & Factory Compliance Standards' },
          { label: 'Quality Control', value: 'Inline AQL 2.5 Inspection & Metal Detection' },
        ],
        highlights: [
          'Vertical fabric-to-garment pricing with unified shade control',
          'Tech-pack development, pre-production samples & size-set approvals',
          'Flexible MOQs for boutique brands and full-container retail programs',
        ],
      },
    ],
  },
];