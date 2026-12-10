export const PRODUCT_CATEGORIES = [
  {
    id: 'fiber',
    number: '01',
    name: 'Fiber',
    divisionTitle: 'Raw, Regenerated & Bast Fibres',
    tagline: 'Raw, Regenerated & Natural Bast Fibres',
    description:
      'Carefully graded virgin, regenerated, and cottonized bast fibres prepared for open-end and ring-spinning mills worldwide.',
    heroImage: '/products/recycled-100-cotton.jpg',
    subFilters: [
      { id: 'all', label: 'All Fibres' },
      { id: 'regenerated', label: 'Regenerated & Recycled' },
      { id: 'bast-cellulosic', label: 'Natural Bast & Bamboo' },
    ],
    products: [
      {
        id: 'recycled-100-cotton',
        name: 'Recycled 100% Cotton',
        subFilter: 'regenerated',
        subtitle: 'Regenerated Break-Comber Cotton Fibre',
        image: '/products/recycled-100-cotton.jpg',
        pills: ['GRS Certified', 'Pre-Consumer', '1%–2% Low Trash'],
        specLine: '100% Ring-Frame Waste · Bales 100 – 120 kg · OE Spinning Ready',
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
        subFilter: 'regenerated',
        subtitle: 'Regenerated Cellulosic Spinning Fibre',
        image: '/products/recycled-100-viscose.jpg',
        pills: ['GRS Certified', '1.2 – 1.5 Denier', 'OEKO-TEX Std 100'],
        specLine: '38 – 44 mm Staple · Soft Lustre · Ring & Rotor Blending',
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
        subFilter: 'bast-cellulosic',
        subtitle: 'Cottonized Natural Bast Fibre',
        image: '/products/hemp-fiber.jpg',
        pills: ['Cottonized Bast', '35 – 40 mm UHML', '38–40 G/Tex'],
        specLine: '100% Degummed Hemp · Short-Staple Compatible · Antimicrobial',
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
        subFilter: 'regenerated',
        subtitle: 'Recycled Polyester Spinning Fibre',
        image: '/products/polyester-break-comber.jpg',
        pills: ['GRS Certified', '1.2 – 1.4 Denier', 'High Tenacity'],
        specLine: '38 – 44 mm Staple · Semi-Dull & Optic White · Low Nep Grade',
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
        subFilter: 'bast-cellulosic',
        subtitle: 'Regenerated Bamboo Cellulosic Fibre',
        image: '/products/bamboo-fiber.jpg',
        pills: ['OCS / FSC Sourced', '1.2 – 1.5 Denier', '11%–13% Regain'],
        specLine: '38 mm Staple · Natural Moisture Absorbency · Towels & Knits',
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
    divisionTitle: 'Ring-Spun, Vortex & Natural Blend Yarns',
    tagline: 'Ring-Spun, Compact, Vortex & Natural Blend Yarns',
    description:
      'Precision-spun greige, cellulosic, and natural bast yarns engineered for weaving, knitting, and sustainable textile production.',
    heroImage: '/products/greige-cotton-yarn.jpg',
    subFilters: [
      { id: 'all', label: 'All Yarns' },
      { id: 'cotton-blends', label: 'Cotton & Polyester' },
      { id: 'cellulosic-bast', label: 'Viscose, Hemp, Linen & Bamboo' },
    ],
    products: [
      {
        id: 'greige-cotton-yarn',
        name: 'Greige Cotton Yarn',
        subFilter: 'cotton-blends',
        subtitle: 'Greige Cotton Yarn · Weaving & Knitting',
        image: '/products/greige-cotton-yarn.jpg',
        pills: ['1/6 – 1/120 NE & 2 Ply', 'CSP 2000–3300', 'RKM 18–25'],
        specLine:
          'Ring Spun, Compact, Siro, OE, MVS & TFO · Polybag or Carton (50–75 kgs)',
        certifications: ['Organic', 'Fairtrade', 'BCI', 'Recycled GRS', 'OCS'],
        summary:
          'Cotton greige yarn by Uma Yarns and Fibres is a superior quality greige yarn manufactured using cotton. Greige yarns are ideal for many purposes like making fabrics and clothes. Cotton greige yarns come in natural colour. It is a coated continuous thread to withstand industrial processes like sewing. Uma Yarns and Fibres is one of the best cottons greige yarn manufacturers in India. These are produced in house at our factories that have state-of-the-art machineries. We have one of the most sophisticated plants in India. For more information on cotton greige yarn, kindly reach out to us.',
        specs: [
          { label: 'Count Range', value: '1/6 - 1/120 NE & 2 PLY' },
          {
            label: 'Blends',
            value:
              '100% COTTON, COTTON/POLYESTER, COTTON/BAMBOO, COTTON/HEMP, COTTON/VISCOSE/COTTON/TENCEL, 100% OPEN END COTTON',
          },
          {
            label: 'Sustainable Cotton',
            value: 'SUSTAINABLE COTTON LIKE ORGANIC, FAIRTRADE, BCI, RECYCLED GRS, OCS',
          },
          {
            label: 'Spinning Process',
            value:
              'RING SPUN, COMPACT, SIRO, OPEN END, MVS & TFO - AVAILABLE IN CARDED & COMBED, COMBED COMPACT',
          },
          { label: 'CSP Range', value: '2000 - 3300' },
          { label: 'RKM Range', value: '18 – 25' },
          {
            label: 'Packing',
            value: 'Packed in either Polybag or Carton box with weight range of 50-75 kgs',
          },
          {
            label: 'Blend Ratios',
            value: 'Varying with different blend ratio as per the customer’s choice',
          },
        ],
        highlights: [
          'CSP range from 2000–3300 and RKM range from 18–25',
          'All greige yarns packed in polybag or carton box (50–75 kgs)',
          'Custom blend ratios supplied as per customer choice',
        ],
      },
      {
        id: 'viscose-yarns',
        name: 'Viscose Yarns',
        subFilter: 'cellulosic-bast',
        subtitle: 'Birla Viscose, Modal, Micro Modal & Tencel Ring-Spun Yarns',
        image: '/products/viscose-yarns.jpg',
        pills: ['Ne 16 to Ne 60', '100% & 50/50 Blends', 'Ring Spun'],
        specLine:
          'Birla Viscose, Modal, Micro Modal & Tencel · High Strength & Anti-Shrinkage',
        certifications: ['Birla Viscose', 'Lenzing Modal', 'Lenzing Tencel'],
        summary:
          'Uma Yarns and Fibres offers an extensive gamut of viscose yarns to its clients. It is manufactured using high quality materials to make sure that these products pass all the quality tests according to the defined industry standards. We can manufacture and supply viscose yarn of various sizes and counts. These yarns have gained a wide appreciation and demand in the market for its features like high strength, anti-shrinkage nature, quality, and our service. Owing to our extensive market experience, we have been able to serve our valued clients a wide range of viscose yarns.',
        specs: [
          {
            label: 'Birla Viscose',
            value:
              'First-generation cellulose fiber used for classic summer clothing with a soft flowing look; blended with polyester for knitwear for natural flow and breathability.',
          },
          {
            label: 'Modal',
            value:
              'Lenzing Modal produced from beech wood; superior softness stays pleasant even after repeated washing. Ideal for lingerie, loungewear, night & day wear of terry cloths.',
          },
          {
            label: 'Micro Modal',
            value:
              'Extra fine Lenzing modal variant making textiles even lighter with a "skin on skin" luxurious feel for lingerie and home wear.',
          },
          {
            label: 'Tencel',
            value:
              'Extracted from aromatic eucalyptus wood; soft as silk, strong as polyester, cool as linen, warm as wool, and absorbent as cotton. Rapid moisture absorption helps prevent bacteria growth.',
          },
          {
            label: 'Birla Viscose Counts',
            value:
              '100% VISCOSE: Ne 20, 24, 30, 34, 40 · 100% VISCOSE WEAVING: Ne 16, 18, 20 · VISCOSE/COTTON 50/50: Ne 24, 30, 34',
          },
          {
            label: 'Modal Counts',
            value:
              '100% MODAL: Ne 20, 24, 30, 34, 40 · MODAL/COTTON 50/50: Ne 24, 30, 34, 40',
          },
          {
            label: 'Micro Modal Counts',
            value:
              '100% MICRO MODAL: Ne 30, 34, 40, 50, 60 · MICRO MODAL/COTTON 50/50: Ne 30, 40, 50',
          },
          {
            label: 'Tencel Counts',
            value:
              '100% TENCEL STD: Ne 20, 24, 30 · 100% TENCEL LF or A100: Ne 20, 24, 30 · TENCEL LF /COTTON 50/50: Ne 20, 24, 30',
          },
        ],
        highlights: [
          'High strength, anti-shrinkage stability, and smooth lustre across counts',
          'Sourced from Birla Viscose and Lenzing (Modal, Micro Modal & Tencel)',
          'Available in 100% pure and 50/50 cotton-blended ring-spun counts',
        ],
      },
      {
        id: 'polyester-yarn',
        name: 'Polyester Yarn',
        subFilter: 'cotton-blends',
        subtitle: 'Greige Polyester Yarn · Weaving & Knitting',
        image: '/products/polyester-yarn.jpg',
        pills: ['1/6 – 1/80 NE & 2 Ply', '100% & PC Blends', 'Ring & Vortex'],
        specLine:
          'Virgin & GRS Recycled Polyester · PC 40:60, 48:52, 65:35, 20:80',
        certifications: ['GRS Recycled Option', 'Organic', 'Fairtrade', 'BCI', 'OCS'],
        summary:
          'Polyester yarn is a type of yarn manufactured by Uma Yarns and Fibres. It is made from synthetic materials as per the industry standards and certifications. We have a wide range of polyester yarns for buyers ranging in sizes, counts and weight. Polyester yarn in used by industries for making fabrics, textiles, clothing, and other materials. Due to its durability and warmth, it is often used as a substitute for wool by knitters and other fiber artists who are allergic to animal fibres. Uma Yarns and Fibres is the major supplier to various mills, factories, and companies for the past four decades. We are popular in the polyester yarn industry for our high-quality yarn that is delivered on time. Our facility has an arrangement to manufacture world class polyester yarn. We can supply them regularly to satisfy your custom needs. For enquiries, contact our representative.',
        specs: [
          { label: 'Count Range', value: '1/6 – 1/80 NE & 2 PLY' },
          {
            label: 'Blends',
            value:
              '100% POLYESTER, 100% RECYCLED POLYESTER WITH GRS CERTIFICATION, PC 40:60, PC 48:52, PC 65:35, PC 20:80',
          },
          {
            label: 'Sustainable Cotton',
            value: 'SUSTAINABLE COTTON LIKE ORGANIC, FAIRTRADE, BCI, RECYCLED GRS, OCS',
          },
          {
            label: 'Spinning Process',
            value:
              'RING SPUN, COMPACT, SIRO, OPEN END, MVS & TFO – AVAILABLE IN CARDED & COMBED, COMBED COMPACT',
          },
        ],
        highlights: [
          'Over four decades of regular mill supply across sizes, counts, and weights',
          'Includes 100% virgin, GRS-certified recycled polyester, and PC blends',
          'Available across Ring Spun, Compact, Siro, Open End, MVS & TFO',
        ],
      },
      {
        id: 'hemp-yarn',
        name: 'Hemp Yarn',
        subFilter: 'cellulosic-bast',
        subtitle: 'Greige Hemp Yarn · Weaving & Knitting · Ring Spun',
        image: '/products/hemp-yarn.jpg',
        pills: ['1/7 – 1/30 NE', '100% & Hemp Blends', 'Ring Spun'],
        specLine:
          'Sourced from Europe & Nepal · 55/45, 20/80, 30/70, Tencel & Recycle Poly',
        certifications: ['Negative Carbon Footprint', 'Organic', 'Fairtrade', 'BCI', 'GRS', 'OCS'],
        summary:
          'Uma Yarns and Fibres offers an exclusive range of Hemp yarn with blends. Hemp is a sustainable product that has negative carbon footprints. It has cotton like features. Hemp yarn with blends is a type of yarn that will be mixed with other natural or synthetic fibres to achieve special qualities for the yarn. We are sourcing the best quality Flax and Hemp Cottonized fibre from Europe and Nepal. The long-staple flax and tow is modified (shorten and refined) into a fibre with the characteristics of cotton, an artificial or synthetic fibre that is suitable to spin on the short staple ring or rotor spinning system. We supply fibres with different quality characteristics, in cooperation with the spinner. Hemp yarn with blends come in hemp cotton blends, hemp linen blends, hemp poly blends etc. We can supply any blend variations as per client requirements. The products are made from superior quality raw materials. Most notable features of hemp yarn with blends are that they have high durability, they are sustainable and comes in variety of blends. We offer hemp yarn with blends at the most competitive market prices. To know more about this product, kindly contact us.',
        specs: [
          { label: 'Count Range', value: '1/7 - 1/30 NE' },
          {
            label: 'Blends',
            value:
              '100% HEMP LONG FIBER YARN RINGSPUN, 55% HEMP 45% ORGANIC COTTON, 55% HEMP 45% COMBED ORGANIC COTTON, 20% HEMP 80% ORGANIC COTTON, 30% HEMP 70% ORGANIC COTTON, 55% HEMP 45% TENCEL, 55% HEMP 45% RECYCLE POLYESTER',
          },
          {
            label: 'Sustainable Cotton',
            value: 'SUSTAINABLE COTTON LIKE ORGANIC, FAIRTRADE, BCI, RECYCLED GRS, OCS',
          },
          { label: 'Spinning Process', value: 'RING SPUN' },
        ],
        highlights: [
          'Sustainable bast fibre with negative carbon footprint and high durability',
          'Cottonized flax/hemp sourced from Europe and Nepal for short-staple spinning',
          'Custom blend ratios with organic cotton, Tencel, or recycled polyester',
        ],
      },
      {
        id: 'linen-yarn',
        name: 'Linen Yarn',
        subFilter: 'cellulosic-bast',
        subtitle: 'Wetspun & Dry/Semi-Wet Bast Linen Yarns',
        image: '/products/linen-yarn.jpg',
        pills: ['NM 8–42 (14.2–70 Lea)', 'NM 3.5–15 (5.8–25 Lea)', 'Bast / Phloem Fibre'],
        specLine:
          '100% Linen & 55% Linen Blends (Cotton, Rayon, Polyester, Acrylic)',
        certifications: ['Bast / Phloem Fibre', 'High Tensile Strength', 'Cotton & Synthetic Blends'],
        summary:
          'Linen fibre is plant fibre collected from the phloem (the "inner bark" or the skin) or bast surrounding the stem of certain, mainly dicotyledonic, plants. They support the conductive cells of the phloem and provide strength to the stem. Most of the technically important bast fibres are obtained from herbs cultivated in agriculture, as for instance flax, hemp, or ramie, but also bast fibres from wild plants, as stinging nettle, and trees such as the Tilia, have been used to some extent. Since the valuable fibres are in the phloem, they must often be separated from the xylem material ("woody core"), and sometimes also from epidermis. The process for this is called retting and can be performed by micro-organisms either on land (nowadays the most important) or in water, or by chemicals (for instance high pH and chelating agents) or by pectinolytic enzymes. In the phloem bast fibres occur in bundles that are glued together by pectin and calcium ions. More intense retting separates the fibre bundles into elementary fibres, that can be several centimetres long. Often bast fibres have higher tensile strength than other kinds and are used in high-quality textiles (sometimes in blends with cotton or synthetic fibres), ropes, yarn, paper, composite materials and burlap. A special property of bast fibres is that they contain a special structure, the fibre node, that represents a weak point. Seed hairs, such as cotton, do not have nodes.',
        specs: [
          {
            label: 'Wetspun Blends',
            value:
              '100% LINEN YARN · LINEN 55% COTTON 45% YARN · LINEN 55% RAYON 45% YARN · LINEN 55% POLYESTER 45% YARN · LINEN 55% ACRYLIC 45% YARN',
          },
          {
            label: 'Wetspun Counts (NM/LEA)',
            value: 'NM 8 TO 42 (14.2 LEA TO 70 LEA)',
          },
          {
            label: 'Dry/Semi-Wet Blends',
            value: '100% LINEN YARN',
          },
          {
            label: 'Dry/Semi-Wet Counts',
            value: 'NM 3.5 TO 15 (5.8 LEA TO 25 LEA)',
          },
        ],
        highlights: [
          'Wetspun counts NM 8 to 42 (14.2 to 70 Lea) in 100% linen and 55/45 blends',
          'Dry/Semi-Wet 100% linen yarn in NM 3.5 to 15 (5.8 to 25 Lea)',
          'High tensile strength bast fibre separated via controlled retting',
        ],
      },
      {
        id: 'bamboo-yarn',
        name: 'Bamboo Yarn',
        subFilter: 'cellulosic-bast',
        subtitle: 'Greige Bamboo Yarn · Weaving & Knitting · Ring Spun',
        image: '/products/bamboo-yarn.jpg',
        pills: ['1/6 – 1/60 NE & 2 Ply', 'Antibacterial & UV', 'Ring Spun'],
        specLine:
          'Tanboocel® Jigao Bamboo Fibre Yarns · 100% & Blended Counts',
        certifications: ['Antibacterial & Antifungal', 'Biodegradable', 'UV & Antistatic'],
        summary:
          'Smooth, soft, and luxurious feel: It has a basic round surface which makes it very smooth and to sit perfectly next to the skin. Bamboo apparel is softer than the softest cotton, and it has a natural sheen like silk or cashmere. Bamboo drapes like silk or satin yet is less expensive and more durable. Bamboo / Organic cotton blends are also extremely soft but heavier in weight.',
        specs: [
          { label: 'Count Range', value: '1/6 – 1/60 NE & 2 PLY' },
          {
            label: 'Blends',
            value:
              '100% BAMBOO, BAMBOO:ORGANIC COTTON, BAMBOO:COTTON, BAMBOO:LINEN, BAMBOO:POLYESTER, BAMBOO:WOOL',
          },
          {
            label: 'Sustainable Cotton',
            value: 'SUSTAINABLE COTTON LIKE ORGANIC, FAIRTRADE, BCI, RECYCLED GRS, OCS',
          },
          {
            label: 'Brand',
            value: 'TANBOOCEL® JIGAO BAMBOO FIBRE YARNS',
          },
          { label: 'Spinning Process', value: 'RING SPUN' },
          {
            label: 'Allergy Reduced',
            value:
              'Bamboo’s organic and naturally smooth fiber properties are non – irritating to the skin, making it ideal for people with skin sensitivities or other allergies and dermatitis.',
          },
          {
            label: 'Good Absorption Ability',
            value:
              'Bamboo fiber absorbs and evaporates sweat very quickly. Its ultimate breathability keeps the wearer comfortable and dry for a very longer period.',
          },
          {
            label: 'Temperature Adaptability',
            value:
              'Fabrics made from bamboo fiber are highly breathable in hot weather and keep the wearer in cold season. Bamboo is naturally cool to the touch, while micro-gaps and micro-holes in the cross-section aid moisture absorption, ventilation, and warmth retention.',
          },
          {
            label: 'Antibacterial',
            value:
              'Naturally antibacterial, antifungal, and anti-static with "bamboo kun" bio-agent retained in bamboo fabrics for a healthier, germ-free, and odour-free feel.',
          },
          {
            label: 'Thermal Regulating & UV Protection',
            value:
              'Warm in winter and cool in summer with excellent wicking and natural protection against harmful UV rays.',
          },
          {
            label: 'Antistatic, Green & Breathable',
            value:
              'High moisture absorption enhances anti-static properties; 100% biodegradable regenerated cellulose from 3–4 year old bamboo with micro-gaps for rapid sweat evaporation.',
          },
        ],
        highlights: [
          'Spun as Tanboocel® Jigao Bamboo Fibre Yarns (1/6 – 1/60 NE & 2 Ply)',
          'Naturally antibacterial, biodegradable, UV-protective, and moisture-wicking',
          'Available in 100% bamboo and blends with organic cotton, cotton, linen, polyester, or wool',
        ],
      },
    ],
  },
  {
    id: 'fabrics',
    number: '03',
    name: 'Fabrics',
    divisionTitle: 'Woven, Greige & Knitted Fabrics',
    tagline: 'Woven Greige, Yarn-Dyed & Circular Knitted Fabrics',
    description:
      'Loomstate industrial greige, stretch twills, and circular knits inspected to 4-point international standards.',
    heroImage: '/products/100-cotton-greige.jpg',
    subFilters: [
      { id: 'all', label: 'All Fabrics' },
      { id: 'woven-greige', label: 'Woven Greige & Stretch' },
      { id: 'knitted', label: 'Circular Knitted Fabrics' },
      { id: 'yarn-dyed-dobby', label: 'Yarn-Dyed & Dobby Weaves' },
    ],
    products: [
      {
        id: '100-cotton-greige',
        name: '100% Cotton Greige',
        subFilter: 'woven-greige',
        subtitle: 'Airjet & Rapier Woven Loomstate Cotton Fabrics',
        image: '/products/100-cotton-greige.jpg',
        pills: ['Airjet & Rapier', '4-Point Inspected', '90 – 340 GSM'],
        specLine: 'Ne 20s – 80s · Width 44" to 118" · Capacity 50,000m/mo',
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
        subFilter: 'woven-greige',
        subtitle: 'Spun & Filament Greige Woven Fabrics',
        image: '/products/100-polyester-greige.jpg',
        pills: ['Spun & Filament', '4-Point Graded', '100 – 280 GSM'],
        specLine: 'Twill & Gabardine · Width 58" to 63" · Uniform Workwear',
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
        subFilter: 'knitted',
        subtitle: 'Single Jersey, Airtex/Pique, Loop Knit & Interlock',
        image: '/products/knitted-fabrics.jpg',
        pills: ['Single Jersey & Pique', '145 – 300 GSM', 'Bio-Washed'],
        specLine: '20s – 40s Combed Cotton & Bamboo Blends · Dia 28/30/32',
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
        subFilter: 'woven-greige',
        subtitle: '100% Linen & Cotton-Linen Loomstate Fabrics',
        image: '/products/linen-grey-fabrics.jpg',
        pills: ['European Flax', '4-Point Inspected', '130 – 240 GSM'],
        specLine: '25 – 60 Lea Plain & Slub · Width 58" to 63" · Cotton-Linen Blends',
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
        subFilter: 'woven-greige',
        subtitle: 'Cotton-Elastane Stretch Poplin, Twill & Sateen',
        image: '/products/lycra-greige-fabrics.jpg',
        pills: ['Cotton-Lycra Stretch', '97% Cotton / 3% Lycra', 'Weft Stretch'],
        specLine: 'Poplin, Twill & Sateen · 140 – 290 GSM · Low Shrinkage',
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
        subFilter: 'woven-greige',
        subtitle: 'High-Tenacity Nylon & Nylon-Cotton Greige',
        image: '/products/nylon-grey-fabric.jpg',
        pills: ['NyCo & 100% Nylon', 'Ripstop & Taffeta', '75 – 220 GSM'],
        specLine: 'Width 58" – 62" · High Tear Strength · DWR Coating Ready',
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
        subFilter: 'yarn-dyed-dobby',
        subtitle: 'Checks, Stripes, Chambrays, Seersucker & Dobby',
        image: '/products/yarn-dyed-fabric.jpg',
        pills: ['Vat & Reactive Dyed', 'Checks & Stripes', 'Sanforized'],
        specLine: 'Ne 30/1 – 80/2 Combed Cotton · 110 – 210 GSM',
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
        subFilter: 'yarn-dyed-dobby',
        subtitle: 'Woven & Knitted Pure Bamboo & Bamboo-Cotton Textiles',
        image: '/products/100-bamboo-fabrics.jpg',
        pills: ['OCS Certified', 'Bio-Softened', '115 – 220 GSM'],
        specLine: 'Poplin, Twill & Sateen · Width 58" – 63" · 4-Point Inspected',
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
    divisionTitle: 'Hospitality & Terry Towel Programs',
    tagline: 'Hospitality, Retail & Kitchen Terry Collections',
    description:
      'High-absorbency terry, waffle, and dobby-border towels crafted in organic cotton, bamboo, and EcoVero blends for hotels, spas, and retail brands.',
    heroImage: '/products/varieties-of-towels.jpg',
    products: [
      {
        id: 'varieties-of-towels',
        name: 'Varieties Of Towels',
        subtitle: 'Bath, Beach, Hand, Face & Kitchen/Tea Towel Programs',
        image: '/products/varieties-of-towels.jpg',
        pills: ['350 – 650 GSM', 'Ring-Spun Pile', 'GOTS & OEKO-TEX'],
        specLine: 'Bath, Beach, Hand & Tea Towels · 12s – 2/40s Pile · Custom Jacquard',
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
    divisionTitle: 'OEM & Export Apparel Manufacturing',
    tagline: 'Export-Compliant Essential Apparel & Workwear',
    description:
      'Vertically integrated cut-and-sew production utilizing our in-house yarn-dyed, linen-blend, and heavy twill fabrics under international social compliance.',
    heroImage: '/products/loungewear-essentials.jpg',
    products: [
      {
        id: 'loungewear-essentials',
        name: 'Boxer Shorts, Pajamas, Kurtas & Aprons',
        subtitle: 'Private-Label Woven & Knit Apparel Manufacturing',
        image: '/products/loungewear-essentials.jpg',
        pills: ['OEM Private Label', 'AQL 2.5 QA', 'GOTS / BCI Options'],
        specLine: 'Combed Poplin, Linen-Cotton & Twill · Custom Trim & Packaging',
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