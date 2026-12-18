import type { ConduitPageDoc } from '../components/ConduitArticlePage.astro';

export const CHARTS_DOCS: ConduitPageDoc[] = [
  {
    slug: 'offset-multiplier-chart',
    section: 'charts',
    sectionLabel: 'Charts',
    title: 'Conduit Offset Multiplier Chart (10° to 60° NEC Specs)',
    description: 'Printable electrician conduit offset multiplier chart with exact cosecant values, field multipliers, and shrinkage per inch from 10° to 60°.',
    h1: 'Conduit Offset Multiplier Chart (10°–60°)',
    badge: 'Reference Chart · Klein / IDEAL / Greenlee',
    quickAnswer: 'Standard conduit offset multipliers are 6.0 for 10°, 2.6 for 22.5°, 2.0 for 30°, 1.4 for 45°, and 1.2 for 60°. Multiply your offset depth by the multiplier to find the center-to-center distance between bends.',
    formulaBlock: 'Multiplier = 1 / sin(θ) | 10°=6.0 · 22.5°=2.6 · 30°=2.0 · 45°=1.4 · 60°=1.2',
    copyText: 'Conduit Offset Multiplier Chart: 10°=6.0 (shrink 1/16"/in), 22.5°=2.6 (shrink 3/16"/in), 30°=2.0 (shrink 1/4"/in), 45°=1.4 (shrink 3/8"/in), 60°=1.2 (shrink 1/2"/in).',
    calcQuery: 'mode=offset&size=3-4&angle=30&offset=6',
    calcCtaLabel: 'Calculate Offset Marks →',
    introParagraphs: [
      'Every electrician relies on the offset multiplier chart to convert a desired elevation shift into the exact distance between two bend marks along a stick of EMT, IMC, or Rigid conduit. Mathematically, the multiplier is the cosecant of the bend angle (1 divided by sin θ), representing the hypotenuse of a right triangle with a vertical leg of 1 inch.',
      'Field charts from Klein Tools, IDEAL, and Greenlee round raw trigonometry to one decimal place (for example, 2.613 becomes 2.6 for 22.5°, and 1.414 becomes 1.4 for 45°). On offsets up to 10 inches, that rounding introduces less than 1/16 inch of variance — well inside normal hand-bending tolerance.',
      'Choosing the right angle balances space constraints against wire-pulling friction. Shallower angles (10° and 22.5°) require longer stretches of straight conduit but allow effortless conductor pulls, while steeper angles (45° and 60°) fit tight mechanical closets at the cost of higher pulling tension and larger shrinkage.'
    ],
    table: {
      caption: 'Master Conduit Offset Multiplier & Shrinkage Chart (2026)',
      headers: ['Bend Angle', 'Field Mult', 'Exact csc(θ)', 'Shrink / Inch', '3" Offset', '6" Offset', '8" Offset'],
      rows: [
        ['10°', '6.0×', '5.759', '1/16" (0.0625")', '18" (457.2 mm)', '36" (914.4 mm)', '48" (1219.2 mm)'],
        ['15°', '3.9×', '3.864', '1/8" (0.1250")', '11-5/8" (11.6")', '23-3/16" (23.2")', '30-15/16" (30.9")'],
        ['22.5°', '2.6×', '2.613', '3/16" (0.1875")', '7-13/16" (7.8")', '15-5/8" (15.6")', '20-13/16" (20.8")'],
        ['30°', '2.0×', '2.000', '1/4" (0.2500")', '6" (152.4 mm)', '12" (304.8 mm)', '16" (406.4 mm)'],
        ['45°', '1.4×', '1.414', '3/8" (0.3750")', '4-1/4" (4.24")', '8-1/2" (8.49")', '11-5/16" (11.31")'],
        ['60°', '1.2×', '1.155', '1/2" (0.5000")', '3-7/16" (3.46")', '6-15/16" (6.93")', '9-1/4" (9.24")'],
      ],
    },
    stepsHeading: 'How to Pick the Best Offset Angle on Site',
    steps: [
      'Use 10° (6.0×) for shallow 1/2-inch to 1-1/2-inch box offsets or slight beam shims where you want zero pulling resistance.',
      'Use 22.5° (2.6×) for 1-inch and 1-1/4-inch EMT runs or whenever your run already contains two 90-degree bends.',
      'Use 30° (2.0×) as your daily commercial workhorse for 1/2-inch and 3/4-inch EMT offsets between 2 inches and 12 inches.',
      'Reserve 45° (1.4×) for tight closets or panel rooms where a 30° offset would collide with an adjacent doorway or stud.',
      'Avoid 60° (1.2×) except for emergency short clearances on 1/2-inch EMT; 60° offsets add 120° to your NEC run total.'
    ],
    takeaways: [
      '30° is the only angle whose exact mathematical cosecant is a clean whole number (2.000) with a clean 1/4-inch per inch shrink.',
      'On offsets larger than 12 inches, use the exact cosecant (2.613 for 22.5° and 1.414 for 45°) to avoid a 1/4-inch cumulative error.',
      'Never exceed 45° offsets on 1-inch or larger conduit unless using a hydraulic shoe with full-radius support.',
      'Always verify your shoe angle notch: 10° and 22.5° marks on aluminum shoes wear faster than cast-iron shoes.',
      'Pair every multiplier lookup with its corresponding shrinkage constant so your offset lands tight to the obstacle edge.'
    ],
    fieldVerification: {
      necWarning: 'Each offset consumes 2× the bend angle under NEC § 358.26 (30° offset = 60°, 45° offset = 90°, 60° offset = 120°). Stay under 360° between pull points.',
      whenToWalkAway: 'Do not bend a 30° offset under 1-1/2 inches on 3/4-inch EMT — the 3-inch mark spacing is narrower than the bender shoe hook. Drop to 10° or 15° instead.',
      calibrationCheck: 'Check your bender degree markings against a digital angle finder on one test bend; a 2° error on a 30° offset shifts height by 3/8 inch over a 12-inch spacing.'
    },
    faqs: [
      {
        q: 'What are the 5 main conduit offset multipliers to memorize?',
        a: 'Memorize 10° = 6.0, 22.5° = 2.6, 30° = 2.0, 45° = 1.4, and 60° = 1.2. These five angles cover 99% of commercial and industrial conduit bending.'
      },
      {
        q: 'Does conduit size change the offset multiplier?',
        a: 'No. The offset multiplier depends strictly on the bend angle trigonometry (1 / sin θ), so 1/2-inch, 3/4-inch, 1-inch, and 1-1/4-inch EMT all share the exact same multipliers.'
      },
      {
        q: 'Why is 30 degrees the most popular conduit offset angle?',
        a: 'A 30-degree offset has an exact 2.0 multiplier and 1/4-inch per inch shrinkage, produces smooth wire pulls, and uses only 60 degrees of your NEC 360-degree bend budget.'
      }
    ],
    related: [
      { href: '/bends/offset/', title: 'Interactive Offset Bend Calculator', tag: 'Calculator' },
      { href: '/charts/shrinkage-chart/', title: 'Conduit Shrinkage Per Inch Chart', tag: 'Chart' },
      { href: '/guides/how-to-bend-30-degree-offset/', title: 'How to Bend a 30° Offset', tag: 'Field Guide' },
    ],
  },
  {
    slug: 'emt-stub-deduct-chart',
    section: 'charts',
    sectionLabel: 'Charts',
    title: 'EMT, IMC & Rigid Stub-Up Deduct Chart (Klein / IDEAL)',
    description: 'Complete 90-degree stub-up deduct, take-up, and bend gain chart for 1/2", 3/4", 1", and 1-1/4" EMT, IMC, and Rigid conduit.',
    h1: 'EMT, IMC & Rigid 90° Stub-Up Deduct Chart',
    badge: 'Take-Up & Gain · Standard Hand Benders',
    quickAnswer: 'Standard hand-bender 90° stub-up deducts are 5 inches for 1/2" EMT, 6 inches for 3/4" EMT, 8 inches for 1" EMT, and 11 inches for 1-1/4" EMT. IMC and Rigid conduit require the next shoe size up (6", 8", 11", and 12").',
    formulaBlock: 'Stub Mark = Target Height − Deduct | EMT: 1/2"=5", 3/4"=6", 1"=8", 1-1/4"=11"',
    copyText: 'EMT 90° Deducts: 1/2"=5" (Gain 2-5/8"), 3/4"=6" (Gain 3-1/4"), 1"=8" (Gain 4-1/4"), 1-1/4"=11" (Gain 5-3/4"). IMC/RMC Deducts: 1/2"=6", 3/4"=8", 1"=11", 1-1/4"=12".',
    calcQuery: 'mode=stub90&size=3-4&type=EMT&stub=18',
    calcCtaLabel: 'Open Stub-Up Calculator →',
    introParagraphs: [
      'Stub-up deduct (also called bender take-up) is the vertical distance consumed by the radius of the bender shoe when forming a 90-degree bend. Subtracting the deduct from your finished stub height places the front arrow at the exact point where the bend must begin so the pipe ends flush at your target measurement.',
      'All major U.S. hand benders — including Klein Tools Benfield iron benders, IDEAL ductile iron benders, and Greenlee Site-Rite shoes — follow the same standardized EMT deduct progression: 5 inches, 6 inches, 8 inches, and 11 inches for 1/2-inch through 1-1/4-inch EMT. However, mechanical ratchet benders (such as Greenlee 555 electric or Chicago benders) have larger bend radii and require checking the manufacturer shoe chart.',
      'When bending IMC or Rigid (RMC) by hand, you place 1/2-inch Rigid inside a 3/4-inch EMT shoe (6-inch deduct), 3/4-inch Rigid inside a 1-inch EMT shoe (8-inch deduct), and 1-inch Rigid inside a 1-1/4-inch EMT shoe (11-inch deduct) because Rigid has a thicker outer wall diameter.'
    ],
    table: {
      caption: 'Hand-Bender 90° Deduct, Gain & Min Stub Table (EMT / IMC / RMC)',
      headers: ['Trade Size', 'EMT Deduct', 'EMT Gain', 'IMC / RMC Deduct', 'IMC / RMC Gain', 'Min EMT Stub'],
      rows: [
        ['1/2" (16 mm)', '5" (127.0 mm)', '2-5/8" (2.63")', '6" (152.4 mm)', '3" (76.2 mm)', '7" (177.8 mm)'],
        ['3/4" (21 mm)', '6" (152.4 mm)', '3-1/4" (3.25")', '8" (203.2 mm)', '4" (101.6 mm)', '8" (203.2 mm)'],
        ['1" (27 mm)', '8" (203.2 mm)', '4-1/4" (4.25")', '11" (279.4 mm)', '5-1/2" (5.50")', '10" (254.0 mm)'],
        ['1-1/4" (35 mm)', '11" (279.4 mm)', '5-3/4" (5.75")', '12" (304.8 mm)', '6-1/4" (6.25")', '13" (330.2 mm)'],
      ],
    },
    stepsHeading: 'Using Deduct vs. Gain Correctly',
    steps: [
      'Use Deduct whenever you are bending a single 90° stub-up from the end of a fresh stick of conduit (Mark = Stub Height − Deduct).',
      'Use the Star Point on your bender shoe when bending a back-to-back 90° so you measure directly from the back of the first bend without adding deduct.',
      'Use Gain (2-5/8" for 1/2" EMT, 3-1/4" for 3/4" EMT) when pre-cutting a stick to exact total length before making a 90° bend: Total Cut Length = Leg A + Leg B − Gain.',
      'Verify the stamped take-up on any unfamiliar or rented mechanical bender shoe before marking expensive 1-1/4-inch Rigid sticks.'
    ],
    takeaways: [
      '1/2" EMT = 5" deduct, 3/4" EMT = 6" deduct, 1" EMT = 8" deduct, 1-1/4" EMT = 11" deduct across Klein, IDEAL, and Greenlee hand benders.',
      'Always step up one EMT shoe size when hand-bending 1/2", 3/4", or 1" IMC and Rigid conduit.',
      'Pre-cutting a stick with Gain (Leg 1 + Leg 2 − Gain) saves cut-off waste on long commercial conduit racks.',
      'Never bend a 1-1/4" EMT 90° stub without a 60-inch handle and firm floor traction; insufficient foot pressure kinks the inside throat.',
      'Check the NEC Chapter 9 Table 2 minimum bend radius (4" to 8") when transitioning to power or hydraulic benders.'
    ],
    fieldVerification: {
      necWarning: 'NEC § 358.24 mandates that bends in EMT shall not injure the conduit or effectively reduce its internal diameter. Kinked 90° stubs must be cut out and re-bent.',
      whenToWalkAway: 'Never use a 3/4-inch EMT hand bender on 3/4-inch Rigid conduit — the pipe OD (1.050 inches) will bind and crush inside the 0.922-inch EMT groove. Use a 1-inch EMT shoe or Rigid hickey/hydraulic bender.',
      calibrationCheck: 'Measure your bender actual take-up once per new shoe by bending a test 15-inch stub on scrap pipe; worn cast-aluminum hooks can drift by 1/8 inch.'
    },
    faqs: [
      {
        q: 'What is the take-up deduct for 1-inch EMT conduit?',
        a: 'Standard 1-inch EMT hand benders have an 8-inch deduct (take-up) and a 4-1/4-inch bend gain. For a 20-inch stub, place your mark at 12 inches on the front arrow.'
      },
      {
        q: 'Are Klein, IDEAL, and Greenlee EMT deducts the same?',
        a: 'Yes. All three manufacturers standardize hand-bender EMT take-up at 5 inches (1/2"), 6 inches (3/4"), 8 inches (1"), and 11 inches (1-1/4").'
      },
      {
        q: 'How do I calculate exact cut length for a 90-degree bend using gain?',
        a: 'Add both finished leg lengths together and subtract the 90-degree gain (3-1/4 inches for 3/4-inch EMT). For a 24-inch × 36-inch L-shape, cut the pipe at 56-3/4 inches.'
      }
    ],
    related: [
      { href: '/bends/90-degree-stub/', title: '90-Degree Stub-Up Calculator', tag: 'Calculator' },
      { href: '/guides/emt-vs-imc-vs-rigid-take-up/', title: 'EMT vs IMC vs Rigid Take-Up Differences', tag: 'Field Guide' },
      { href: '/sizes/1-inch-emt/', title: '1-Inch EMT Specs & Fill Chart', tag: 'Size Spec' },
    ],
  },
  {
    slug: 'shrinkage-chart',
    section: 'charts',
    sectionLabel: 'Charts',
    title: 'Conduit Bending Shrinkage Chart (10° to 60° Fractions)',
    description: 'Exact electrician conduit shrinkage per inch chart in 1/16-inch tape fractions for offsets, 3-point saddles, and 4-point saddles.',
    h1: 'Conduit Bending Shrinkage Chart (10°–60°)',
    badge: 'Shrinkage Constants · Tape Fractions',
    quickAnswer: 'Conduit shrinks by 1/16 inch per inch of offset at 10°, 3/16 inch at 22.5°, 1/4 inch at 30°, 3/8 inch at 45°, and 1/2 inch at 60°. Add total shrinkage to your obstacle mark before bending so the offset clears the edge cleanly.',
    formulaBlock: 'Total Shrink = Offset Height × Shrink/in | Math Exact: Height × tan(θ / 2)',
    copyText: 'Conduit Shrinkage Per Inch: 10°=1/16" (0.0625"), 22.5°=3/16" (0.1875"), 30°=1/4" (0.25"), 45°=3/8" (0.375"), 60°=1/2" (0.50"). Always add shrink to obstacle distance.',
    calcQuery: 'mode=offset&size=3-4&angle=30&offset=6&dist=20',
    calcCtaLabel: 'Auto-Calculate Shrinkage →',
    introParagraphs: [
      'Whenever you bend an offset or saddle into a straight stick of conduit, the horizontal distance covered by the pipe becomes shorter than its original straight length. Electricians call this horizontal loss "shrinkage." Ignoring shrinkage causes your offset to land behind a beam or forces you to trim and re-couple every run.',
      'The exact geometric formula for shrinkage per inch of offset height is tan(θ / 2). At 30 degrees, tan(15°) equals 0.2679 inches per inch — which Klein, IDEAL, and Greenlee standardize to a crisp 1/4 inch (0.25 inches) per inch for rapid tape-measure layout. At 45 degrees, tan(22.5°) equals 0.4142 inches per inch, standardized to 3/8 inch (0.375 inches).',
      'Always add total shrinkage to the distance from your starting box to the obstacle edge to locate your second bend mark (or center mark on a 3-point saddle). Never subtract shrinkage — subtracting doubles the error.'
    ],
    table: {
      caption: 'Total Conduit Shrinkage Table (1" to 12" Offsets in 1/16" Fractions)',
      headers: ['Bend Angle', 'Shrink / Inch', '2" Offset', '4" Offset', '6" Offset', '8" Offset', '12" Offset'],
      rows: [
        ['10°', '1/16" (0.0625")', '1/8"', '1/4"', '3/8"', '1/2"', '3/4"'],
        ['22.5°', '3/16" (0.1875")', '3/8"', '3/4"', '1-1/8"', '1-1/2"', '2-1/4"'],
        ['30°', '1/4" (0.2500")', '1/2"', '1"', '1-1/2"', '2"', '3"'],
        ['45°', '3/8" (0.3750")', '3/4"', '1-1/2"', '2-1/4"', '3"', '4-1/2"'],
        ['60°', '1/2" (0.5000")', '1"', '2"', '3"', '4"', '6"'],
      ],
    },
    stepsHeading: 'How to Apply Shrinkage Without Errors',
    steps: [
      'Measure from the box connector or last coupling straight to the leading edge of the obstacle (for example, 20 inches).',
      'Multiply your offset height by the shrink-per-inch constant for your chosen angle (6 inches × 1/4 inch = 1-1/2 inches at 30°).',
      'ADD the shrinkage to your obstacle distance (20 inches + 1-1/2 inches = 21-1/2 inches) to place Mark 2.',
      'Measure back from Mark 2 by your offset spacing (12 inches for a 6-inch 30° offset) to place Mark 1 at 9-1/2 inches.',
      'Bend Mark 1 first, flip 180°, and bend Mark 2; once bent, Mark 2 pulls back 1-1/2 inches and lands directly at 20 inches.'
    ],
    takeaways: [
      'Shrinkage is ALWAYS added to the obstacle distance when measuring from the starting end of the pipe.',
      'On offsets larger than 10 inches at 45°, exact trig tan(22.5°) = 0.414" adds ~3/8 inch more shrink than the 3/8" field rule.',
      '3-point saddles shrink identically to their outer bend angle: 3/16"/in for 45°/22.5° saddles and 1/4"/in for 60°/30° saddles.',
      'Rolling offsets shrink based on the True Offset diagonal √(Rise² + Roll²), not the vertical Rise alone.',
      'Standard 90-degree stub-ups do NOT use shrinkage — they use bender Deduct (Take-Up) and Gain instead.'
    ],
    fieldVerification: {
      necWarning: 'Miscalculating shrinkage often forces electricians to add extra kick bends to clear obstacles, pushing runs over the NEC § 358.26 360° limit. Compensate accurately on the first bend.',
      whenToWalkAway: 'If an obstacle sits less than 6 inches from a panel connector on 3/4-inch EMT, you cannot fit a compensated 30° offset without hitting the coupling. Install a 10° shallow offset or start the offset from the opposite end.',
      calibrationCheck: 'Measure from the starting end to the top heel of Mark 2 after bending; it should match your original 20-inch obstacle distance within ±1/8 inch.'
    },
    faqs: [
      {
        q: 'Do you add or subtract shrinkage when bending conduit?',
        a: 'Always ADD shrinkage to the distance from the box to the obstacle before placing your second offset mark (or center mark on a 3-point saddle). Bending pulls that mark back into exact alignment.'
      },
      {
        q: 'What is the shrinkage for a 30-degree offset?',
        a: 'A 30-degree offset shrinks 1/4 inch (0.25 inches) for every 1 inch of offset height. A 4-inch offset shrinks 1 inch, and an 8-inch offset shrinks 2 inches.'
      },
      {
        q: 'Does conduit size affect shrinkage per inch?',
        a: 'No. Shrinkage per inch depends purely on the bend angle trigonometry, so 1/2-inch, 3/4-inch, 1-inch, and 1-1/4-inch conduit all use the same shrinkage constants.'
      }
    ],
    related: [
      { href: '/charts/offset-multiplier-chart/', title: 'Offset Multiplier Chart (10°–60°)', tag: 'Chart' },
      { href: '/bends/offset/', title: 'Offset Bend Calculator', tag: 'Calculator' },
      { href: '/bends/3-point-saddle/', title: '3-Point Saddle Calculator', tag: 'Calculator' },
    ],
  },
  {
    slug: 'nec-conduit-fill-chart',
    section: 'charts',
    sectionLabel: 'Charts',
    title: 'NEC Conduit Fill Chart (EMT THHN 40% Rule · 2026)',
    description: 'NEC NFPA 70 Chapter 9 Table 1 and Annex C conduit fill chart for 1/2" to 1-1/4" EMT with max #14, #12, #10, and #8 THHN wire counts.',
    h1: 'NEC Conduit Fill Chart (EMT THHN 40% Rule)',
    badge: 'NEC NFPA 70 · Chapter 9 Table 1 & Annex C',
    quickAnswer: 'Under NEC Chapter 9 Table 1, conduits with 3 or more conductors are limited to 40% maximum fill (53% for 1 wire, 31% for 2 wires). Standard 1/2" EMT holds up to 9 #12 THHN conductors, and 3/4" EMT holds up to 16 #12 THHN conductors.',
    formulaBlock: 'NEC Fill Limit: 1 Wire = 53% · 2 Wires = 31% · 3+ Wires = 40% Internal Area',
    copyText: 'NEC 40% EMT Fill (THHN): 1/2" EMT = 9x #12 or 5x #10 | 3/4" EMT = 16x #12 or 10x #10 | 1" EMT = 26x #12 or 16x #10 | 1-1/4" EMT = 45x #12 or 28x #10.',
    calcQuery: 'mode=offset&size=3-4&type=EMT&angle=30&offset=6',
    calcCtaLabel: 'Open Conduit Bend Calculator →',
    introParagraphs: [
      'Selecting the correct trade size before you start bending EMT prevents failed electrical inspections and jammed wire pulls. NEC NFPA 70 Chapter 9 Table 1 enforces strict maximum cross-sectional fill percentages to allow heat dissipation and prevent insulation abrasion as conductors pass around 90-degree stubs and offsets.',
      'The three NEC fill tiers are 53% for a single conductor, 31% for two conductors (strictly limited to prevent two identical cables from jamming side-by-side inside a bend), and 40% for three or more conductors. Remember that equipment grounding conductors count toward total conduit fill, and runs with more than 3 current-carrying conductors also trigger NEC Table 310.15(C)(1) ampacity derating.',
      'The table below summarizes NEC 2026 Annex C Table C.1 maximum THHN/THWN-2 copper conductor counts for 1/2-inch through 1-1/4-inch EMT alongside exact internal cross-sectional areas from Chapter 9 Table 4.'
    ],
    table: {
      caption: 'NEC Annex C Table C.1 — Max THHN Conductors in EMT (40% Fill)',
      headers: ['EMT Trade Size', 'Total Area (sq in)', '40% Fill Area', 'Max #14 THHN', 'Max #12 THHN', 'Max #10 THHN', 'Max #8 THHN'],
      rows: [
        ['1/2" (16 mm)', '0.304 sq in', '0.122 sq in', '12 wires', '9 wires', '5 wires', '3 wires'],
        ['3/4" (21 mm)', '0.533 sq in', '0.213 sq in', '22 wires', '16 wires', '10 wires', '6 wires'],
        ['1" (27 mm)', '0.864 sq in', '0.346 sq in', '35 wires', '26 wires', '16 wires', '9 wires'],
        ['1-1/4" (35 mm)', '1.496 sq in', '0.598 sq in', '61 wires', '45 wires', '28 wires', '16 wires'],
      ],
    },
    stepsHeading: 'Field Wire-Fill & Derating Checklist',
    steps: [
      'Count every insulated conductor AND equipment grounding conductor entering the raceway — grounds count toward NEC Chapter 9 fill.',
      'If mixing wire gauges (for example, six #12 THHN plus three #10 THHN), sum the individual Chapter 9 Table 5 wire areas (0.0133 sq in for #12, 0.0211 sq in for #10) and stay under the 40% column.',
      'For runs exceeding 24 inches with more than 3 current-carrying conductors, apply NEC 310.15(C)(1) ampacity adjustment (80% for 4–6 wires, 70% for 7–9 wires).',
      'When your run has 270° to 360° of bends, upsize one trade size (e.g., 3/4" instead of 1/2" EMT) even if 40% fill technically passes — it cuts pull force in half.'
    ],
    takeaways: [
      'NEC Chapter 9 Note 4 allows up to 60% fill ONLY on short conduit nipples 24 inches or less in length between boxes.',
      'Never ignore the 31% jam-ratio rule for 2 conductors; two thick cables can wedge flat inside a 90° stub.',
      '3/4-inch EMT (0.533 sq in) offers 75% more internal area than 1/2-inch EMT (0.304 sq in) for minimal extra labor.',
      'Every THHN #12 conductor occupies 0.0133 sq in and every #10 THHN occupies 0.0211 sq in under NEC Table 5.',
      'Combine conduit fill planning with bend-degree budgeting so tight pulls never exceed sidewall bearing pressure limits.'
    ],
    fieldVerification: {
      necWarning: 'Exceeding 40% fill on 3+ conductors violates NEC Chapter 9 Table 1 and triggers immediate inspector red-tags. High fill combined with 360° of bends also strips THHN nylon jackets.',
      whenToWalkAway: 'Never pull 9 #12 THHN wires through a 100-foot 1/2-inch EMT run with three 90° stubs just because Annex C says 9 is legal. Step up to 3/4-inch EMT for pullability and future spare capacity.',
      calibrationCheck: 'Verify whether your conductors are THHN (0.0133 sq in for #12) or thicker XHHW-2 / RHW-2 before relying on THHN Annex C counts.'
    },
    faqs: [
      {
        q: 'How many #12 THHN wires are allowed in 3/4-inch EMT?',
        a: 'Per NEC Annex C Table C.1 (40% fill), 3/4-inch EMT can legally hold up to 16 #12 AWG THHN conductors. Remember to apply NEC 310.15(C)(1) ampacity derating if more than 3 are current-carrying.'
      },
      {
        q: 'How many #12 THHN wires fit in 1/2-inch EMT?',
        a: '1/2-inch EMT holds up to 9 #12 AWG THHN conductors at the NEC 40% maximum fill limit (0.122 sq in usable area).'
      },
      {
        q: 'When does the NEC 60% conduit fill rule apply?',
        a: 'Per NEC Chapter 9 Notes to Tables (Note 4), conduit nipples not exceeding 24 inches in length between boxes or enclosures may be filled up to 60% of their total cross-sectional area.'
      }
    ],
    related: [
      { href: '/sizes/1-2-inch-emt/', title: '1/2-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/sizes/3-4-inch-emt/', title: '3/4-Inch EMT Bending & Fill Specs', tag: 'Size Spec' },
      { href: '/bends/90-degree-stub/', title: '90-Degree Stub-Up Calculator', tag: 'Calculator' },
    ],
  },
];
