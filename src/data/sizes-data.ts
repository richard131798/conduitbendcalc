import type { ConduitPageDoc } from '../components/ConduitArticlePage.astro';

export const SIZES_DOCS: ConduitPageDoc[] = [
  {
    slug: '1-2-inch-emt',
    section: 'sizes',
    sectionLabel: 'Sizes',
    title: '1/2-Inch EMT Conduit Bending Specs, Deduct, Fill (2026)',
    description: 'Complete 1/2-inch EMT conduit specs: 5-inch 90° deduct, 2-5/8" gain, 4" NEC bend radius, 0.706" OD, and 9 #12 THHN fill limit.',
    h1: '1/2-Inch EMT Conduit Bending Specs & Deduct',
    badge: 'Trade Size 1/2" (16 mm) · NEC Article 358',
    quickAnswer: '1/2-inch EMT uses a 5-inch hand-bender 90° stub-up deduct, 2-5/8-inch bend gain, and 4-inch NEC minimum bend radius. Its 0.304 sq in internal area legally holds up to 9 #12 THHN or 5 #10 THHN conductors at 40% NEC fill.',
    formulaBlock: '1/2" EMT: Deduct = 5" | Gain = 2-5/8" | Min Stub = 7" | OD = 0.706" | ID = 0.622"',
    copyText: '1/2" EMT Specs (NEC 2026): 90° Deduct = 5", Gain = 2-5/8", Min Bend Radius = 4", OD = 0.706", ID = 0.622", 40% Area = 0.122 sq in (Max 9x #12 THHN, 5x #10 THHN).',
    calcQuery: 'mode=stub90&size=1-2&type=EMT&stub=14',
    calcCtaLabel: 'Calculate 1/2" EMT Bends →',
    introParagraphs: [
      '1/2-inch EMT (metric designator 16) is the most frequently bent branch-circuit raceway in commercial lighting, receptacle drops, and fire-alarm installations. Its light weight (30 pounds per 100 feet) and low wall stiffness allow fast hand bending on aluminum or cast-iron shoes, but thin walls also make 1/2-inch EMT easy to kink if you pull the handle instead of applying foot pressure.',
      'Standard 1/2-inch EMT hand benders from Klein, IDEAL, and Greenlee all specify a 5-inch 90-degree stub-up deduct and a 2-5/8-inch bend gain. Because the bender hook needs roughly 2 inches of straight pipe to grip safely, your minimum practical 90-degree stub height without trimming is 7 inches.',
      'Under NEC Chapter 9 Table 4, 1/2-inch EMT has a 0.706-inch outside diameter, 0.622-inch inside diameter, and 0.304 sq in total internal cross-section. At the 40% NEC fill limit (0.122 sq in), it accommodates 12 #14 THHN, 9 #12 THHN, or 5 #10 THHN copper conductors.'
    ],
    table: {
      caption: '1/2-Inch EMT Worked Bending & NEC Specification Table (2026)',
      headers: ['Parameter', 'Imperial Spec', 'Metric / Decimal', 'Field Application Note'],
      rows: [
        ['90° Stub-Up Deduct', '5"', '127.0 mm', 'Subtract 5" from target stub height (Arrow mark)'],
        ['90° Bend Gain', '2-5/8"', '66.7 mm (2.625")', 'Leg A + Leg B − 2-5/8" for exact cut length'],
        ['Min Practical Stub', '7"', '177.8 mm', 'Deduct (5") + 2" minimum hook engagement'],
        ['NEC Min Bend Radius', '4"', '101.6 mm', 'NEC Chapter 9 Table 2 one-shot minimum'],
        ['Outside / Inside Dia', '0.706" / 0.622"', '17.9 mm / 15.8 mm', 'Wall thickness: 0.042" (1.07 mm)'],
        ['Max THHN Fill (40%)', '9× #12 / 5× #10', '0.122 sq in usable', 'NEC Annex C Table C.1 (3+ conductors)'],
      ],
    },
    stepsHeading: 'Best Practices for Bending 1/2-Inch EMT',
    steps: [
      'Always subtract 5 inches for 90-degree stub-ups and verify plumb 90° with a torpedo level to compensate for 1° of springback.',
      'Use 30-degree offsets (2.0× multiplier, 1/4-inch per inch shrink) for box offsets and wall transitions — 1/2-inch EMT bends cleanly in the air.',
      'For shallow 1/2-inch box offsets into 4-square boxes, use 10-degree bends spaced 3 inches apart instead of forcing steep 30-degree kinks.',
      'Support 1/2-inch EMT within 3 feet of every box or enclosure and at least every 10 feet along straight runs per NEC § 358.30.'
    ],
    takeaways: [
      '5-inch deduct and 2-5/8-inch gain are universal across Klein, IDEAL, and Greenlee 1/2" EMT hand benders.',
      '1/2-inch EMT requires a 3/4-inch EMT bender shoe if you switch to 1/2-inch IMC or Rigid (6-inch deduct).',
      'Never exceed 9 #12 THHN conductors in 1/2-inch EMT; for runs over 75 feet with 270° of bends, cap practical pulls at 6 conductors.',
      'Aluminum 1/2" bender heads weigh less on ladders, while cast-iron heads resist cracking when dropped on concrete slabs.',
      'Support straps must be placed within 36 inches of every outlet box per NEC § 358.30(A).'
    ],
    fieldVerification: {
      necWarning: 'Per NEC § 358.26, total bends in any 1/2-inch EMT run cannot exceed 360° between pull points. Kinked bends violate § 358.24 and must be replaced.',
      whenToWalkAway: 'Skip 1/2-inch EMT on multi-circuit home runs carrying 7+ #12 THHN wires across multiple 90s; upgrade to 3/4-inch EMT before bending to prevent jacket damage and ampacity derating headaches.',
      calibrationCheck: 'Bend a 12-inch test stub (mark at 7 inches) and measure on a flat floor. If it measures 12-1/8 inches, apply heavier heel pressure to keep the pipe seated against the hook.'
    },
    faqs: [
      {
        q: 'What is the take-up deduct for 1/2-inch EMT?',
        a: 'The standard take-up deduct for 1/2-inch EMT is 5 inches on Klein, IDEAL, and Greenlee hand benders. For a 15-inch 90° stub, place your mark at 10 inches on the front arrow.'
      },
      {
        q: 'How many #12 wires can go in 1/2-inch EMT?',
        a: 'NEC Annex C Table C.1 allows up to 9 #12 AWG THHN copper conductors in 1/2-inch EMT at 40% fill, including the equipment grounding conductor if insulated.'
      },
      {
        q: 'What is the minimum bend radius for 1/2-inch EMT?',
        a: 'Under NEC Chapter 9 Table 2, the minimum radius to the centerline of 1/2-inch EMT conduit is 4 inches.'
      }
    ],
    related: [
      { href: '/sizes/3-4-inch-emt/', title: '3/4-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/bends/90-degree-stub/', title: '90-Degree Stub-Up Calculator', tag: 'Calculator' },
      { href: '/charts/nec-conduit-fill-chart/', title: 'NEC Conduit Fill Chart', tag: 'Chart' },
    ],
  },
  {
    slug: '3-4-inch-emt',
    section: 'sizes',
    sectionLabel: 'Sizes',
    title: '3/4-Inch EMT Conduit Bending Specs, Deduct, Fill (2026)',
    description: 'Complete 3/4-inch EMT conduit specs: 6-inch 90° deduct, 3-1/4" gain, 5" NEC bend radius, 0.922" OD, and 16 #12 THHN fill limit.',
    h1: '3/4-Inch EMT Conduit Bending Specs & Deduct',
    badge: 'Trade Size 3/4" (21 mm) · Commercial Standard',
    quickAnswer: '3/4-inch EMT uses a 6-inch hand-bender 90° stub-up deduct, 3-1/4-inch bend gain, and 5-inch NEC minimum bend radius. Its 0.533 sq in internal area holds up to 16 #12 THHN or 10 #10 THHN conductors at 40% NEC fill.',
    formulaBlock: '3/4" EMT: Deduct = 6" | Gain = 3-1/4" | Min Stub = 8" | OD = 0.922" | ID = 0.824"',
    copyText: '3/4" EMT Specs (NEC 2026): 90° Deduct = 6", Gain = 3-1/4", Min Bend Radius = 5", OD = 0.922", ID = 0.824", 40% Area = 0.213 sq in (Max 16x #12 THHN, 10x #10 THHN).',
    calcQuery: 'mode=offset&size=3-4&type=EMT&angle=30&offset=6',
    calcCtaLabel: 'Calculate 3/4" EMT Bends →',
    introParagraphs: [
      '3/4-inch EMT (metric designator 21) is the undisputed workhorse of commercial electrical construction. Many hospital, data-center, and municipal specifications mandate 3/4-inch EMT as the minimum home-run raceway size because it provides 75% more internal cross-sectional area than 1/2-inch EMT while still bending rapidly by hand.',
      'A standard 3/4-inch EMT hand bender (which also doubles as a 1/2-inch IMC/Rigid bender) has an exact 6-inch take-up deduct and 3-1/4-inch 90-degree gain. Subtract 6 inches from any target stub height (minimum practical stub is 8 inches) and align the mark on the front arrow.',
      'With a 0.922-inch outside diameter, 0.824-inch inside diameter, and 0.533 sq in total area, 3/4-inch EMT legally accommodates 22 #14 THHN, 16 #12 THHN, 10 #10 THHN, or 6 #8 THHN conductors under NEC Annex C Table C.1.'
    ],
    table: {
      caption: '3/4-Inch EMT Worked Bending & NEC Specification Table (2026)',
      headers: ['Parameter', 'Imperial Spec', 'Metric / Decimal', 'Field Application Note'],
      rows: [
        ['90° Stub-Up Deduct', '6"', '152.4 mm', 'Subtract 6" from target stub height (Arrow mark)'],
        ['90° Bend Gain', '3-1/4"', '82.6 mm (3.25")', 'Leg A + Leg B − 3-1/4" for pre-cut sticks'],
        ['Min Practical Stub', '8"', '203.2 mm', 'Deduct (6") + 2" minimum hook grip'],
        ['NEC Min Bend Radius', '5"', '127.0 mm', 'NEC Chapter 9 Table 2 minimum centerline radius'],
        ['Outside / Inside Dia', '0.922" / 0.824"', '23.4 mm / 20.9 mm', 'Wall thickness: 0.049" (1.24 mm)'],
        ['Max THHN Fill (40%)', '16× #12 / 10× #10', '0.213 sq in usable', 'NEC Annex C Table C.1 (3+ conductors)'],
      ],
    },
    stepsHeading: 'Jobsite Tips for Bending 3/4-Inch EMT',
    steps: [
      'Use a cast-iron 3/4" bender shoe (Klein or IDEAL) for heavy commercial racks — iron provides cleaner grip and zero shoe flex compared to light aluminum.',
      'Subtract exactly 6 inches for 90° stubs and use the 2.0× multiplier (1/4"/in shrink) for standard 30° offsets.',
      'When bending 3/4" EMT offsets in the air, brace the bender handle firmly against your hip or floor rather than twisting your wrist, which causes dog-legs.',
      'Ream both cut ends of 3/4" EMT with a rotary conduit reamer before coupling to protect THHN insulation during long pulls.'
    ],
    takeaways: [
      'Your 3/4" EMT hand bender doubles as a 1/2" IMC/Rigid bender with the exact same 6-inch deduct.',
      '3/4-inch EMT weighs ~46 lbs per 100 ft and must be supported within 3 feet of every box and every 10 feet along runs (NEC § 358.30).',
      'Always verify 30° offsets have at least 4 inches between marks (2-inch minimum offset) so the 3/4" shoe does not collide with the first bend.',
      'Use 22.5° bends on 3/4" 4-point saddles to keep total saddle degrees at 90° instead of 120°.',
      'For panelboard racks with 8+ parallel 3/4" conduits, stagger offset marks by (center-to-center spacing × tan(θ/2)) for concentric matching bends.'
    ],
    fieldVerification: {
      necWarning: 'NEC § 358.26 limits 3/4-inch EMT runs to 360° total bends between pull points. Remember that a 3/4" shoe is stamped "3/4 EMT / 1/2 RIGID" — never force 3/4" Rigid into it.',
      whenToWalkAway: 'Do not bend 3/4-inch EMT offsets shorter than 1-1/2 inches at 30°; the 3-inch spacing overlaps the curved shoe heel. Drop to a 10° bend (6.0× multiplier = 9 inches spacing) instead.',
      calibrationCheck: 'Check a 16-inch test stub (10-inch mark on Arrow) on concrete; 3/4" EMT exhibits roughly 1.5° of springback, so pull slightly past 90° until the torpedo level bubble centers after release.'
    },
    faqs: [
      {
        q: 'What is the deduct for 3/4-inch EMT?',
        a: 'The deduct (take-up) for 3/4-inch EMT is 6 inches on all standard hand benders (Klein, IDEAL, Greenlee). Subtract 6 inches from your finished stub height.'
      },
      {
        q: 'How many #12 THHN wires fit in 3/4-inch EMT?',
        a: 'NEC Annex C Table C.1 permits up to 16 #12 AWG THHN conductors or 10 #10 AWG THHN conductors in 3/4-inch EMT at 40% maximum fill.'
      },
      {
        q: 'Can I bend 1/2-inch Rigid conduit with a 3/4-inch EMT bender?',
        a: 'Yes. Because 1/2-inch Rigid/IMC has an outer diameter of 0.840 inches (close to 3/4-inch EMT at 0.922 inches), standard 3/4" EMT shoes are explicitly rated for 1/2" Rigid with the same 6-inch deduct.'
      }
    ],
    related: [
      { href: '/sizes/1-inch-emt/', title: '1-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/bends/offset/', title: 'Offset Bend Calculator', tag: 'Calculator' },
      { href: '/charts/emt-stub-deduct-chart/', title: 'EMT Stub Deduct Chart', tag: 'Chart' },
    ],
  },
  {
    slug: '1-inch-emt',
    section: 'sizes',
    sectionLabel: 'Sizes',
    title: '1-Inch EMT Conduit Bending Specs, Deduct, Fill (2026)',
    description: 'Complete 1-inch EMT conduit specs: 8-inch 90° deduct, 4-1/4" gain, 6" NEC bend radius, 1.163" OD, and 26 #12 THHN fill limit.',
    h1: '1-Inch EMT Conduit Bending Specs & Deduct',
    badge: 'Trade Size 1" (27 mm) · Feeder & Home Run',
    quickAnswer: '1-inch EMT uses an 8-inch hand-bender 90° stub-up deduct, 4-1/4-inch bend gain, and 6-inch NEC minimum bend radius. Its 0.864 sq in internal area holds up to 26 #12 THHN, 16 #10 THHN, or 9 #8 THHN conductors at 40% NEC fill.',
    formulaBlock: '1" EMT: Deduct = 8" | Gain = 4-1/4" | Min Stub = 10" | OD = 1.163" | ID = 1.049"',
    copyText: '1" EMT Specs (NEC 2026): 90° Deduct = 8", Gain = 4-1/4", Min Bend Radius = 6", OD = 1.163", ID = 1.049", 40% Area = 0.346 sq in (Max 26x #12 THHN, 16x #10 THHN, 9x #8 THHN).',
    calcQuery: 'mode=stub90&size=1&type=EMT&stub=20',
    calcCtaLabel: 'Calculate 1" EMT Bends →',
    introParagraphs: [
      '1-inch EMT (metric designator 27) is the standard feeder and sub-panel raceway for 60A to 100A commercial branch feeders, HVAC rooftops, and multi-circuit home runs. At 67 pounds per 100 feet with a 0.057-inch steel wall, 1-inch EMT is the largest trade size most electricians comfortably bend by hand on the floor.',
      'Standard 1-inch EMT hand benders carry an 8-inch take-up deduct and a 4-1/4-inch 90-degree bend gain. The same 1-inch EMT shoe also bends 3/4-inch IMC and 3/4-inch Rigid conduit with the exact same 8-inch deduct. Because 1-inch EMT requires substantially more heel pressure than 3/4-inch, always bend on a non-slip floor surface with a 44-inch to 48-inch steel handle.',
      'With 0.864 sq in total internal area (0.346 sq in at 40% NEC fill), 1-inch EMT handles up to 26 #12 THHN, 16 #10 THHN, 9 #8 THHN, or 6 #6 THHN copper conductors per NEC Annex C Table C.1.'
    ],
    table: {
      caption: '1-Inch EMT Worked Bending & NEC Specification Table (2026)',
      headers: ['Parameter', 'Imperial Spec', 'Metric / Decimal', 'Field Application Note'],
      rows: [
        ['90° Stub-Up Deduct', '8"', '203.2 mm', 'Subtract 8" from target stub height (Arrow mark)'],
        ['90° Bend Gain', '4-1/4"', '108.0 mm (4.25")', 'Leg A + Leg B − 4-1/4" for exact cut length'],
        ['Min Practical Stub', '10"', '254.0 mm', 'Deduct (8") + 2" minimum hook engagement'],
        ['NEC Min Bend Radius', '6"', '152.4 mm', 'NEC Chapter 9 Table 2 minimum centerline radius'],
        ['Outside / Inside Dia', '1.163" / 1.049"', '29.5 mm / 26.6 mm', 'Wall thickness: 0.057" (1.45 mm)'],
        ['Max THHN Fill (40%)', '26× #12 / 9× #8', '0.346 sq in usable', 'NEC Annex C Table C.1 (3+ conductors)'],
      ],
    },
    stepsHeading: 'Preventing Kinks & Ripples on 1-Inch EMT',
    steps: [
      'Always bend 1-inch EMT on the floor (never in the air) with full body weight centered directly over the bender foot pedal.',
      'Choose 22.5-degree offsets (2.6× multiplier) over 45-degree offsets whenever ceiling clearance allows — 1-inch EMT resists sharp reverse bends.',
      'Use a magnetic no-dog level on every 1-inch offset and saddle; correcting a dog-leg in 1-inch EMT is far harder than in 1/2-inch.',
      'For repetitive 1-inch 90-degree stubs (more than 15 bends in a day), consider stepping up to a mechanical ratchet bender (Greenlee 1818) to save fatigue.'
    ],
    takeaways: [
      '1-inch EMT uses an 8-inch deduct and 4-1/4-inch gain across Klein, IDEAL, and Greenlee hand benders.',
      'Your 1-inch EMT shoe doubles as a 3/4-inch IMC/Rigid bender with an identical 8-inch deduct.',
      'Minimum practical 90° stub is 10 inches; shorter stubs require bending long and cutting down with a portable bandsaw.',
      '22.5° offsets on 1-inch EMT keep large #6 and #4 THHN feeder pulls smooth and below sidewall pressure limits.',
      'Keep full heel pressure throughout the entire 90° sweep — easing off at 70° causes an immediate kink near the throat.'
    ],
    fieldVerification: {
      necWarning: 'NEC § 358.24 strictly prohibits flattened or rippled 1-inch EMT bends. Inspectors spot ripples on exposed 1-inch feeder racks immediately.',
      whenToWalkAway: 'Skip hand-bending 1-inch EMT when your layout calls for a 45° or 60° offset under 4 inches deep — the wide 1-inch shoe cannot physically clear both marks cleanly. Drop to 22.5° or 30°.',
      calibrationCheck: 'Measure the finished 90° stub height on your first stick; 1-inch EMT springs back 2° to 3° more than 1/2-inch EMT, so confirm with a level after releasing the handle.'
    },
    faqs: [
      {
        q: 'What is the take-up deduct for 1-inch EMT conduit?',
        a: 'Standard 1-inch EMT hand benders have an 8-inch deduct (take-up). For a 24-inch 90° stub, subtract 8 inches and place your mark at 16 inches on the front arrow.'
      },
      {
        q: 'How many #8 THHN wires fit in 1-inch EMT?',
        a: 'Per NEC Annex C Table C.1 (40% fill), 1-inch EMT can hold up to 9 #8 AWG THHN conductors (or 6 #6 AWG THHN conductors).'
      },
      {
        q: 'Can you bend 1-inch EMT with a hand bender?',
        a: 'Yes. 1-inch EMT is routinely hand-bent using a cast-iron 1-inch EMT shoe with a 44-inch to 48-inch handle, provided you apply heavy foot pressure on the floor.'
      }
    ],
    related: [
      { href: '/sizes/1-1-4-inch-emt/', title: '1-1/4-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/bends/rolling-offset/', title: 'Rolling Offset Calculator', tag: 'Calculator' },
      { href: '/charts/emt-stub-deduct-chart/', title: 'EMT Stub Deduct Chart', tag: 'Chart' },
    ],
  },
  {
    slug: '1-1-4-inch-emt',
    section: 'sizes',
    sectionLabel: 'Sizes',
    title: '1-1/4-Inch EMT Conduit Specs, 11-In Deduct, Fill (2026)',
    description: 'Complete 1-1/4-inch EMT conduit specs: 11-inch 90° deduct, 5-3/4" gain, 8" NEC bend radius, 1.510" OD, and 45 #12 THHN fill.',
    h1: '1-1/4-Inch EMT Conduit Bending Specs & Deduct',
    badge: 'Trade Size 1-1/4" (35 mm) · Heavy Feeder',
    quickAnswer: '1-1/4-inch EMT uses an 11-inch hand-bender 90° stub-up deduct, 5-3/4-inch bend gain, and 8-inch NEC minimum bend radius. Its 1.496 sq in internal area holds up to 45 #12 THHN, 16 #8 THHN, or 11 #6 THHN conductors at 40% NEC fill.',
    formulaBlock: '1-1/4" EMT: Deduct = 11" | Gain = 5-3/4" | Min Stub = 13" | OD = 1.510" | ID = 1.380"',
    copyText: '1-1/4" EMT Specs (NEC 2026): 90° Deduct = 11", Gain = 5-3/4", Min Bend Radius = 8", OD = 1.510", ID = 1.380", 40% Area = 0.598 sq in (Max 45x #12, 16x #8, 11x #6 THHN).',
    calcQuery: 'mode=stub90&size=1-1-4&type=EMT&stub=24',
    calcCtaLabel: 'Calculate 1-1/4" EMT Bends →',
    introParagraphs: [
      '1-1/4-inch EMT (metric designator 35) is the largest trade size with a commercially manufactured hand bender, used heavily for 100A to 200A sub-panel feeders, EV charger banks, and main distribution risers. Weighing 101 pounds per 100 feet with a 0.065-inch wall, bending 1-1/4-inch EMT by hand demands strict technique or a mechanical ratchet/electric bender (such as a Greenlee 555 or Chicago bender).',
      'Standard 1-1/4-inch EMT hand benders (which also bend 1-inch IMC and 1-inch Rigid) specify an 11-inch take-up deduct and a 5-3/4-inch bend gain. Because the large shoe radius consumes nearly a foot of conduit on every 90-degree turn, minimum practical stub height is 13 inches.',
      'Under NEC Chapter 9 Table 4, 1-1/4-inch EMT provides 1.496 sq in total internal area (0.598 sq in at 40% fill), accommodating up to 45 #12 THHN, 28 #10 THHN, 16 #8 THHN, 11 #6 THHN, or 6 #4 THHN copper conductors.'
    ],
    table: {
      caption: '1-1/4-Inch EMT Worked Bending & NEC Specification Table (2026)',
      headers: ['Parameter', 'Imperial Spec', 'Metric / Decimal', 'Field Application Note'],
      rows: [
        ['90° Stub-Up Deduct', '11"', '279.4 mm', 'Subtract 11" from target stub height (Arrow mark)'],
        ['90° Bend Gain', '5-3/4"', '146.1 mm (5.75")', 'Leg A + Leg B − 5-3/4" for pre-cut runs'],
        ['Min Practical Stub', '13"', '330.2 mm', 'Deduct (11") + 2" minimum hook engagement'],
        ['NEC Min Bend Radius', '8"', '203.2 mm', 'NEC Chapter 9 Table 2 minimum centerline radius'],
        ['Outside / Inside Dia', '1.510" / 1.380"', '38.4 mm / 35.1 mm', 'Wall thickness: 0.065" (1.65 mm)'],
        ['Max THHN Fill (40%)', '16× #8 / 11× #6', '0.598 sq in usable', 'NEC Annex C Table C.1 (3+ conductors)'],
      ],
    },
    stepsHeading: 'Field Procedure for 1-1/4-Inch EMT Bends',
    steps: [
      'Use a 60-inch rigid steel handle on a 1-1/4" hand bender, or switch to a Chicago/Greenlee 555 mechanical bender for jobs exceeding 5 bends.',
      'Always subtract 11 inches for hand-bender 90° stubs; if using a Greenlee 555 electric bender, check the shoe stamped deduct (typically 12" to 13").',
      'Limit offsets on 1-1/4-inch EMT to 10°, 22.5°, or 30° maximum — steeper 45° bends frequently wrinkle thin-wall 1-1/4" tubing.',
      'Plan pull boxes or LB conduit bodies before exceeding 270° of bends when pulling heavy #4 or #2 AWG copper feeders.'
    ],
    takeaways: [
      '1-1/4-inch EMT hand benders use an 11-inch deduct and 5-3/4-inch gain (also rated for 1-inch IMC/Rigid).',
      'Minimum NEC centerline bend radius is 8 inches per Chapter 9 Table 2.',
      'A single 1-1/4" EMT stick weighs ~10.1 lbs; support within 3 feet of every box and every 10 feet along runs per NEC § 358.30.',
      'Mechanical or electric benders (Greenlee 555 / Triple Nickel) have different deducts than hand benders — always read the shoe chart.',
      'Never attempt 60° offsets or tight 3-point saddles on 1-1/4" EMT by hand; use 22.5° 4-point saddles or factory elbows.'
    ],
    fieldVerification: {
      necWarning: 'NEC § 358.24 forbids kinks or flattening on 1-1/4" feeder raceways, and § 358.26 enforces the 360° bend ceiling between pull boxes.',
      whenToWalkAway: 'Walk away from hand-bending 1-1/4" EMT if you weigh under 170 lbs or are working on slick epoxy floors — use a mechanical Chicago bender or factory 90° elbows to guarantee ripple-free bends.',
      calibrationCheck: 'On mechanical and electric benders, springback on 1-1/4" EMT can reach 3° to 4°. Dial in one scrap 90° test bend before marking finished feeder sticks.'
    },
    faqs: [
      {
        q: 'What is the 90-degree stub-up deduct for 1-1/4-inch EMT?',
        a: 'Standard 1-1/4-inch EMT hand benders use an 11-inch take-up deduct and a 5-3/4-inch bend gain. Mechanical benders may use 12 inches or more — always verify the shoe stamp.'
      },
      {
        q: 'How many #6 THHN wires fit in 1-1/4-inch EMT?',
        a: 'Under NEC Annex C Table C.1 (40% fill), 1-1/4-inch EMT holds up to 11 #6 AWG THHN copper conductors or 6 #4 AWG THHN conductors.'
      },
      {
        q: 'Can a 1-1/4-inch EMT hand bender bend 1-inch Rigid conduit?',
        a: 'Yes. Standard 1-1/4-inch EMT cast-iron hand benders are rated to bend 1-inch IMC and 1-inch Rigid (RMC) using the exact same 11-inch deduct.'
      }
    ],
    related: [
      { href: '/sizes/1-inch-emt/', title: '1-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/charts/emt-stub-deduct-chart/', title: 'Master EMT & Rigid Deduct Chart', tag: 'Chart' },
      { href: '/guides/emt-vs-imc-vs-rigid-take-up/', title: 'EMT vs IMC vs Rigid Take-Up Guide', tag: 'Field Guide' },
    ],
  },
];
