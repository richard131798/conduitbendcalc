import type { ConduitPageDoc } from '../components/ConduitArticlePage.astro';

export const GUIDES_DOCS: ConduitPageDoc[] = [
  {
    slug: 'how-to-bend-30-degree-offset',
    section: 'guides',
    sectionLabel: 'Guides',
    title: 'How to Bend a 30-Degree Conduit Offset (Step-by-Step)',
    description: 'Master the 30-degree conduit offset with the 2.0 multiplier, 1/4-inch per inch shrinkage rule, and zero dog-leg alignment tips.',
    h1: 'How to Bend a 30-Degree Conduit Offset',
    badge: 'Field Guide · 2.0× Multiplier · 1/4"/in Shrink',
    quickAnswer: 'To bend a 30-degree offset, multiply the offset height by 2.0 for bend spacing and by 1/4 inch for shrinkage. Add shrinkage to your obstacle distance for Mark 2, step back by the spacing for Mark 1, bend Mark 1 to 30° on the arrow, flip 180°, and bend Mark 2.',
    formulaBlock: '30° Offset: Spacing = Height × 2.0 | Shrink = Height × 1/4" | Total = 60°',
    copyText: '30-Degree Offset Field Guide: Spacing = Offset × 2.0. Shrinkage = Offset × 1/4". Mark 2 = Obstacle Dist + Shrink. Mark 1 = Mark 2 - Spacing. Bend both on Arrow with 180° flip.',
    calcQuery: 'mode=offset&size=3-4&type=EMT&angle=30&offset=6&dist=20',
    calcCtaLabel: 'Calculate Your 30° Offset →',
    introParagraphs: [
      'The 30-degree offset is the single most common bend every apprentice and journeyman electrician makes on commercial jobsites. Because sin(30°) equals exactly 0.5, its reciprocal multiplier is an exact whole number (2.0) and its shrinkage is a clean 1/4 inch per inch of rise.',
      'For example, suppose you need a 6-inch offset on 3/4-inch EMT to climb over a structural ledger located 20 inches from your panelboard connector. Multiply 6 inches × 2.0 = 12 inches between bends. Multiply 6 inches × 1/4 inch = 1-1/2 inches of shrinkage. Add 1-1/2 inches to 20 inches to put Mark 2 at 21-1/2 inches, then measure back 12 inches to put Mark 1 at 9-1/2 inches.',
      'Execution matters just as much as math: wrap both pencil marks completely around the pipe, bend Mark 1 first while keeping the bender plumb, and clamp a magnetic no-dog level to the trailing end before rotating 180 degrees for Mark 2.'
    ],
    table: {
      caption: 'Quick 30-Degree Offset Cheat Sheet (1" to 10" Offsets)',
      headers: ['Offset Depth', 'Bend Spacing (2.0×)', 'Shrinkage (1/4"/in)', 'Metric Spacing', 'Min Obstacle Dist'],
      rows: [
        ['2" (50.8 mm)', '4" (4.00")', '1/2" (0.50")', '101.6 mm', '6"'],
        ['3" (76.2 mm)', '6" (6.00")', '3/4" (0.75")', '152.4 mm', '8"'],
        ['4" (101.6 mm)', '8" (8.00")', '1" (1.00")', '203.2 mm', '10"'],
        ['6" (152.4 mm)', '12" (12.00")', '1-1/2" (1.50")', '304.8 mm', '14"'],
        ['8" (203.2 mm)', '16" (16.00")', '2" (2.00")', '406.4 mm', '18"'],
        ['10" (254.0 mm)', '20" (20.00")', '2-1/2" (2.50")', '508.0 mm', '22"'],
      ],
    },
    stepsHeading: '5-Step Jobsite Bending Procedure',
    steps: [
      'Measure the exact offset rise (e.g., 6 inches) and the straight distance from the box connector to the obstacle edge (e.g., 20 inches).',
      'Calculate spacing (6" × 2 = 12") and shrinkage (6" × 1/4" = 1-1/2"). Place Mark 2 at 21-1/2" and Mark 1 at 9-1/2", wrapping both lines 360° around the EMT.',
      'Clamp a magnetic no-dog level onto the starting end of the pipe (at 0 inches) with the bubble centered level.',
      'Align Mark 1 on the bender front Arrow and bend until the pipe aligns parallel with the 30° sightline (or 30° on a digital angle gauge).',
      'Slide the pipe forward to Mark 2, rotate exactly 180° until the no-dog bubble centers again, align Mark 2 on the front Arrow, and bend the second 30° return.'
    ],
    takeaways: [
      'Always bend Mark 1 (closest to the starting end) first, then push the pipe through the shoe to Mark 2 so you never fight an already-bent leg.',
      'Sight down the conduit handle on Klein and IDEAL benders: when the handle is perpendicular to the floor on a 30° bend, verify with a level because floor slopes lie.',
      'Never eyeball 30° on parallel conduit racks — a 1-degree error shifts a 6-inch offset by 1/4 inch.',
      'A 30° offset uses 60° of your NEC 360° pull-point allowance.',
      'If your finished offset is 1/4 inch too shallow, place Mark 1 back in the shoe and add 1° to both bends equally.'
    ],
    fieldVerification: {
      necWarning: 'Each 30° offset counts as 60° toward the NEC § 358.26 360° maximum between pull points. Six 30° offsets equals 360° with zero room for a 90° stub.',
      whenToWalkAway: 'Never bend a 30° offset smaller than 1-1/2 inches on 3/4-inch EMT (3-inch spacing) or smaller than 2-1/2 inches on 1-inch EMT (5-inch spacing). Drop to 10° or 22.5° so the shoe clears.',
      calibrationCheck: 'Lay the finished offset flat on a concrete floor and measure from the floor to the bottom of the raised leg; it should match your 6-inch target within ±1/16 inch.'
    },
    faqs: [
      {
        q: 'Which mark do I bend first on a 30-degree offset?',
        a: 'Bend Mark 1 (the mark closer to the starting end) first on the front arrow, then slide the pipe forward, rotate 180 degrees, and bend Mark 2 on the front arrow.'
      },
      {
        q: 'How do I know I hit an exact 30-degree bend?',
        a: 'Align the conduit edge with the 30° raised degree line on the bender shoe, or zero a digital magnetic angle finder on the floor/pipe before pulling to 30.0°.'
      },
      {
        q: 'Why did my 30-degree offset come out 1/4 inch too tall?',
        a: 'Over-bending by just 1.5° to 2° on both bends adds 1/4 inch to 3/8 inch of height on a 12-inch spacing. Check springback on one test bend first.'
      }
    ],
    related: [
      { href: '/bends/offset/', title: 'Interactive Offset Bend Calculator', tag: 'Calculator' },
      { href: '/guides/avoid-dog-leg-bends/', title: 'How to Avoid Dog-Leg Offsets', tag: 'Field Guide' },
      { href: '/charts/offset-multiplier-chart/', title: 'Offset Multiplier Chart', tag: 'Chart' },
    ],
  },
  {
    slug: 'how-to-bend-3-point-saddle',
    section: 'guides',
    sectionLabel: 'Guides',
    title: 'How to Bend a 3-Point Saddle (45° Rim Notch Method)',
    description: 'Step-by-step guide to bending a dead-flat 3-point saddle over round pipes using the 2.5× rule, 3/16-inch shrink, and Rim Notch.',
    h1: 'How to Bend a 3-Point Saddle Over Round Pipes',
    badge: 'Field Guide · 45° Center / 22.5° Outer',
    quickAnswer: 'Add 3/16 inch per inch of pipe height to your obstacle center distance, place outer marks at 2.5× height on both sides, bend the 45° center mark FIRST on the bender Rim Notch, then flip 180° and bend both 22.5° outer marks on the front Arrow.',
    formulaBlock: 'Center = Dist + (H × 3/16") | Outer = Center ± (H × 2.5) | Bend Center 45° FIRST',
    copyText: '3-Point Saddle Steps: 1) Shrink = H * 3/16". 2) Center Mark = Dist + Shrink. 3) Outer Marks = Center ± (H * 2.5). 4) Bend 45° Center on Rim Notch FIRST. 5) Flip 180°, bend both 22.5° outer marks on Arrow.',
    calcQuery: 'mode=saddle3&size=3-4&type=EMT&angle=45&offset=3&dist=24',
    calcCtaLabel: 'Calculate 3-Point Saddle Marks →',
    introParagraphs: [
      'Crossing a single 2-inch or 3-inch sprinkler or plumbing pipe cleanly is a hallmark of a skilled commercial electrician. Unlike a 4-point saddle that uses four equal bends, a 3-point saddle uses a sharp 45-degree center peak paired with two 22.5-degree outer return bends, keeping the entire jump compact and using only 90 total degrees.',
      'For a 3-inch obstacle centered 24 inches from your starting coupling, multiply 3 inches × 3/16 inch = 9/16 inch shrinkage. Place your Center Mark (M2) at 24-9/16 inches. Then multiply 3 inches × 2.5 = 7-1/2 inches and measure both left and right from M2 to place M1 at 17-1/16 inches and M3 at 32-1/16 inches.',
      'The single biggest secret to a professional 3-point saddle is using the bender Rim Notch (not the front arrow) on the 45-degree center bend, and sighting carefully down the pipe before pulling the third bend so both flat legs touch the wall simultaneously.'
    ],
    table: {
      caption: '3-Point Saddle Field Dimensions (45° Center / 22.5° Outer)',
      headers: ['Pipe Height (H)', 'Shrink (3/16"/in)', 'Outer Spacing (2.5×)', 'Total Saddle Width', 'NEC Degrees Used'],
      rows: [
        ['1-1/2" (38.1 mm)', '5/16" (0.28")', '3-3/4" (3.75")', '7-1/2" (190.5 mm)', '90°'],
        ['2" (50.8 mm)', '3/8" (0.38")', '5" (5.00")', '10" (254.0 mm)', '90°'],
        ['3" (76.2 mm)', '9/16" (0.56")', '7-1/2" (7.50")', '15" (381.0 mm)', '90°'],
        ['4" (101.6 mm)', '3/4" (0.75")', '10" (10.00")', '20" (508.0 mm)', '90°'],
        ['5" (127.0 mm)', '15/16" (0.94")', '12-1/2" (12.50")', '25" (635.0 mm)', '90°'],
      ],
    },
    stepsHeading: '5-Step 3-Point Saddle Bending Method',
    steps: [
      'Measure to the exact centerline of the round pipe obstacle and measure its total clearance height (including any pipe insulation).',
      'Calculate shrinkage (H × 3/16") and add it to your center distance for Mark 2, then step ±(H × 2.5) to place Mark 1 and Mark 3.',
      'Seat Mark 2 directly on the bender Center Rim Notch (the V-notch on the side of the shoe) and bend to an exact 45°.',
      'Slide the conduit out, flip it 180° in-plane, align Mark 1 on the front Arrow (pointing toward the 45° peak), and bend to 22.5°.',
      'Turn the conduit around end-for-end, align Mark 3 on the front Arrow (pointing toward the peak), sight down the pipe to eliminate twist, and bend the final 22.5°.'
    ],
    takeaways: [
      'Never use the front Arrow for the center 45° bend — using the Arrow shifts the peak off-center by 2 to 3 inches.',
      'Always point the bender hook TOWARD the center 45° bend when making both 22.5° outer return bends.',
      'Keep a straight 4-foot level handy: lay the finished saddle across the level to confirm both legs sit flush on the same line.',
      'If the saddle rocks side-to-side on a flat floor, one outer 22.5° bend is slightly dog-legged — tweak it gently in the shoe.',
      'Switch to a 4-point saddle immediately if the obstacle exceeds 4 inches wide or has square corners.'
    ],
    fieldVerification: {
      necWarning: 'A 45°/22.5° 3-point saddle consumes 90° of your NEC § 358.26 360° limit; a tighter 60°/30° saddle consumes 120°.',
      whenToWalkAway: 'Do not bend a 3-point saddle on 1-1/4-inch EMT by hand — the 45° center bend on a 1-1/4" shoe frequently flattens the throat. Use a 22.5° 4-point saddle or mechanical bender.',
      calibrationCheck: 'Verify your specific bender brand: Klein and IDEAL use the Rim Notch for center-of-45°, while some older Greenlee shoes mark a teardrop/star symbol.'
    },
    faqs: [
      {
        q: 'Why must I bend the 45-degree center mark first on a 3-point saddle?',
        a: 'Bending the center 45° first keeps the straight conduit unobstructed in the shoe and guarantees symmetrical outer legs. If you bend an outer 22.5° first, the hook collides with the angled pipe.'
      },
      {
        q: 'Which way should the bender hook face on the two 22.5° outer bends?',
        a: 'Always point the bender hook (front arrow) toward the center 45° peak on both outer 22.5° bends so the return geometry stays identical on both sides.'
      },
      {
        q: 'What if I need a sharper 60-degree 3-point saddle?',
        a: 'For a 60° center / 30° outer saddle, use 1/4 inch per inch of shrinkage and space the outer marks at 2.0× obstacle height on each side of center (120° total).'
      }
    ],
    related: [
      { href: '/bends/3-point-saddle/', title: '3-Point Saddle Interactive Calculator', tag: 'Calculator' },
      { href: '/bends/4-point-saddle/', title: '4-Point Saddle Calculator', tag: 'Calculator' },
      { href: '/guides/avoid-dog-leg-bends/', title: 'How to Eliminate Dog-Leg Bends', tag: 'Field Guide' },
    ],
  },
  {
    slug: 'how-to-calculate-rolling-offset',
    section: 'guides',
    sectionLabel: 'Guides',
    title: 'How to Calculate a Rolling Offset (Pythagorean Guide)',
    description: 'Learn the exact rolling offset formula √(Rise² + Roll²) to shift conduit vertically and horizontally in one clean 2-bend offset.',
    h1: 'How to Calculate & Bend a Rolling Offset',
    badge: 'Field Guide · 3D Geometry · Rise + Roll',
    quickAnswer: 'To calculate a rolling offset, find the diagonal True Offset = √(Rise² + Roll²), multiply True Offset by your angle multiplier (2.0 for 30°), and calculate shrinkage from True Offset. Bend it completely flat on the floor, then roll the conduit in the air.',
    formulaBlock: 'True Offset = √(Rise² + Roll²) | Spacing = True Offset × Mult | Shrink = True Offset × Shrink/in',
    copyText: 'Rolling Offset Method: 1) True Offset = sqrt(Rise^2 + Roll^2). 2) Spacing = True Offset * Mult (2.0 for 30°). 3) Shrink = True Offset * Shrink/in. 4) Bend flat, then roll axially into position.',
    calcQuery: 'mode=rolling&size=3-4&type=EMT&angle=30&rise=4&roll=6',
    calcCtaLabel: 'Open Rolling Offset Calculator →',
    introParagraphs: [
      'Mechanical rooms rarely run conduit strictly up-and-down or left-and-right. When a conduit leaves a wall-mounted disconnect and must simultaneously rise 4 inches to clear a beam and roll 6 inches horizontally onto a ceiling strut trapeze, novices often bend two separate offsets back-to-back — wasting 120 degrees of NEC bend budget and creating an ugly zigzag.',
      'A rolling offset solves both axes in a single 2-bend offset (60 degrees at 30°). Imagine a right triangle viewed end-on down the conduit: the vertical leg is the Rise (4 inches), the horizontal leg is the Roll (6 inches), and the hypotenuse is the True Offset = √(4² + 6²) = √52 = 7.21 inches (7-3/16 inches).',
      'Once you know the True Offset is 7-3/16 inches, forget the 3D angle entirely during bending. Lay out and bend a dead-flat 7-3/16-inch offset at 30° (14-7/16 inches between marks, 1-13/16 inches shrink), then lift the pipe into the ceiling and rotate it around its axis until it seats squarely on both supports.'
    ],
    table: {
      caption: 'Common Jobsite Rolling Offset Reference Table (30° & 22.5°)',
      headers: ['Rise × Roll', 'True Offset', '30° Spacing (2.0×)', '30° Shrink', '22.5° Spacing (2.6×)', '22.5° Shrink'],
      rows: [
        ['3" × 4"', '5" (5.00")', '10" (254.0 mm)', '1-1/4"', '13" (330.2 mm)', '15/16"'],
        ['4" × 4"', '5-5/8" (5.66")', '11-5/16" (287.4 mm)', '1-7/16"', '14-11/16" (373.4 mm)', '1-1/16"'],
        ['4" × 6"', '7-3/16" (7.21")', '14-7/16" (366.3 mm)', '1-13/16"', '18-3/4" (476.3 mm)', '1-3/8"'],
        ['5" × 12"', '13" (13.00")', '26" (660.4 mm)', '3-1/4"', '33-13/16" (858.5 mm)', '2-7/16"'],
        ['6" × 8"', '10" (10.00")', '20" (508.0 mm)', '2-1/2"', '26" (660.4 mm)', '1-7/8"'],
      ],
    },
    stepsHeading: 'Step-by-Step Rolling Offset Execution',
    steps: [
      'Measure the vertical Rise (height change) and horizontal Roll (lateral shift) carefully from centerline to centerline.',
      'Compute True Offset = √(Rise² + Roll²). Use our Rolling Offset Calculator for instant 1/16-inch fractions.',
      'Multiply True Offset by your angle multiplier (2.0 for 30° or 2.6 for 22.5°) to get Mark-to-Mark spacing, and multiply True Offset by shrink/inch for shrinkage.',
      'Clamp a no-dog level to the pipe and bend a completely flat, zero-twist offset on the floor.',
      'Carry the pipe to the rack, roll it axially until both the Rise and Roll align with your laser or strut marks, and strap it down.'
    ],
    takeaways: [
      'A rolling offset is NOT a dog-leg — both bends must lie in one exact flat plane before you roll the entire stick in the air.',
      'Use True Offset (not Rise + Roll) for both spacing AND shrinkage calculations.',
      'Memorize 3-4-5, 5-12-13, and 6-8-10 Pythagorean triples to verify calculator outputs in seconds on the ladder.',
      'Saves 60° of NEC 360° bend allowance compared to bending separate vertical and horizontal 30° offsets.',
      'When rolling an offset into a wall-mounted panel, confirm the connector enters perpendicular to the enclosure knockout.'
    ],
    fieldVerification: {
      necWarning: 'Under NEC § 358.26, a 30° rolling offset uses 60° total. Never combine a rolling offset with three 90° stubs (330°) plus another 45° offset (90°) without adding a pull box.',
      whenToWalkAway: 'If the Rise + Roll True Offset exceeds 16 inches in a crowded ceiling corridor, a 30° rolling offset requires over 32 inches of diagonal sweep. Use a 90° stub with a kicked leg instead.',
      calibrationCheck: 'Dry-fit the rolled conduit against both target centerlines before trimming the coupling tail — rolling shifts how the diagonal clears adjacent plumbing pipes.'
    },
    faqs: [
      {
        q: 'Can you bend a rolling offset with a standard hand bender?',
        a: 'Yes. Because a rolling offset is physically identical to a flat 2-bend offset until you rotate it in place, any standard Klein, IDEAL, or Greenlee hand bender works perfectly.'
      },
      {
        q: 'What is the True Offset for a 4-inch rise and 6-inch roll?',
        a: '√(4² + 6²) = √(16 + 36) = √52 = 7.21 inches, which rounds to 7-3/16 inches on a 1/16-inch tape measure. At 30 degrees, space your marks 14-7/16 inches apart.'
      },
      {
        q: 'Why does my rolling offset miss the horizontal centerline?',
        a: 'If the pipe has a slight dog-leg twist between Bend 1 and Bend 2, rolling it aligns one axis while throwing the other off. Always bend dead-flat with a no-dog level.'
      }
    ],
    related: [
      { href: '/bends/rolling-offset/', title: 'Rolling Offset Interactive Calculator', tag: 'Calculator' },
      { href: '/bends/offset/', title: 'Standard Offset Calculator', tag: 'Calculator' },
      { href: '/guides/avoid-dog-leg-bends/', title: 'Preventing Dog-Leg Bends', tag: 'Field Guide' },
    ],
  },
  {
    slug: 'emt-vs-imc-vs-rigid-take-up',
    section: 'guides',
    sectionLabel: 'Guides',
    title: 'EMT vs IMC vs Rigid (RMC) Conduit Take-Up Deduct Guide',
    description: 'Compare EMT, IMC, and Rigid (RMC) wall thickness, bender shoe sizing, 90° take-up deducts (5" to 12"), and NEC bending rules.',
    h1: 'EMT vs. IMC vs. Rigid Conduit Take-Up & Bending',
    badge: 'Conduit Comparison · NEC Articles 358 / 342 / 344',
    quickAnswer: 'EMT has thinner walls and uses standard 5", 6", 8", and 11" hand-bender deducts. IMC and Rigid (RMC) have thicker outer diameters, requiring you to step up one EMT shoe size (6" deduct for 1/2" Rigid, 8" for 3/4" Rigid, 11" for 1" Rigid).',
    formulaBlock: 'Hand Bender Pairing: 1/2" IMC/RMC → 3/4" EMT Shoe (6") | 3/4" IMC/RMC → 1" EMT Shoe (8")',
    copyText: 'EMT vs IMC/RMC Deducts: 1/2" EMT=5" vs IMC/RMC=6" | 3/4" EMT=6" vs IMC/RMC=8" | 1" EMT=8" vs IMC/RMC=11" | 1-1/4" EMT=11" vs IMC/RMC=12".',
    calcQuery: 'mode=stub90&size=3-4&type=RMC&stub=18',
    calcCtaLabel: 'Compare EMT / IMC / RMC →',
    introParagraphs: [
      'Switching from commercial EMT (Electrical Metallic Tubing, NEC Article 358) to industrial IMC (Intermediate Metal Conduit, Article 342) or RMC (Rigid Metal Conduit, Article 344) without adjusting your bender deduct is a fast way to ruin expensive threaded steel pipe. While EMT is thin-wall unthreaded tubing, both IMC and Rigid share thicker threaded pipe outer diameters (IPS standard).',
      'Because 1/2-inch Rigid has an outside diameter of 0.840 inches (compared to 0.706 inches for 1/2-inch EMT), it will not fit inside a 1/2-inch EMT shoe. Instead, electricians bend 1/2-inch IMC/Rigid inside a 3/4-inch EMT hand bender (6-inch deduct), 3/4-inch IMC/Rigid inside a 1-inch EMT hand bender (8-inch deduct), and 1-inch IMC/Rigid inside a 1-1/4-inch EMT hand bender (11-inch deduct).',
      'Offset multipliers (2.0 for 30°, 2.6 for 22.5°) and shrinkage constants (1/4 inch per inch at 30°) remain identical across EMT, IMC, and Rigid because trigonometry depends only on bend angle, not wall thickness. However, Rigid exhibits slightly less springback than thin-wall EMT and requires significantly higher bending torque.'
    ],
    table: {
      caption: 'EMT vs. IMC vs. Rigid (RMC) Bending & Dimension Comparison (2026)',
      headers: ['Trade Size', 'EMT OD / Deduct', 'IMC/RMC OD / Deduct', 'Hand Bender Shoe', 'NEC Article'],
      rows: [
        ['1/2" (16 mm)', '0.706" / 5" Deduct', '0.840" / 6" Deduct', '3/4" EMT Shoe for IMC/RMC', '358 / 342 / 344'],
        ['3/4" (21 mm)', '0.922" / 6" Deduct', '1.050" / 8" Deduct', '1" EMT Shoe for IMC/RMC', '358 / 342 / 344'],
        ['1" (27 mm)', '1.163" / 8" Deduct', '1.315" / 11" Deduct', '1-1/4" EMT Shoe for IMC/RMC', '358 / 342 / 344'],
        ['1-1/4" (35 mm)', '1.510" / 11" Deduct', '1.660" / 12" Deduct', 'Mechanical / Hydraulic Only', '358 / 342 / 344'],
      ],
    },
    stepsHeading: 'Rules When Transitioning to IMC or Rigid',
    steps: [
      'Always read the dual rating stamped on cast-iron bender heads (e.g., "3/4 EMT — 1/2 RIGID/IMC") before inserting pipe.',
      'Never use an aluminum EMT hand bender on IMC or Rigid conduit; aluminum shoes crack under Rigid torque — use ductile or cast iron only.',
      'Protect factory pipe threads with a thread protector or scrap coupling before leaning the conduit end on concrete during a 90° bend.',
      'For 1-inch and 1-1/4-inch Rigid conduit, use a Chicago mechanical bender or hydraulic One-Shot bender rather than hand bending.'
    ],
    takeaways: [
      'Stepping up one EMT shoe size for IMC/Rigid automatically changes your 90° deduct (5"→6", 6"→8", 8"→11").',
      'Offset multipliers and shrinkage per inch are 100% identical across EMT, IMC, and RMC.',
      'IMC is roughly 30% lighter than Rigid (RMC) while keeping the exact same 0.840" to 1.660" outer thread diameters.',
      'NEC § 342.26 (IMC), § 344.26 (RMC), and § 358.26 (EMT) all enforce the exact same 360° maximum bend rule between pull points.',
      'Check NEC Chapter 9 Table 2 minimum radius before bending Rigid on segmented hickeys.'
    ],
    fieldVerification: {
      necWarning: 'All three metallic raceways (EMT, IMC, RMC) enforce 360° max total bends between pull points and forbid kinks that reduce internal diameter.',
      whenToWalkAway: 'Never attempt to hand-bend 1-1/4-inch Rigid or IMC conduit — its 1.660-inch heavy steel wall requires a hydraulic or electric bender (Greenlee 555 / 881) with a dedicated Rigid shoe.',
      calibrationCheck: 'When switching to a mechanical Chicago or Greenlee 555 bender for Rigid, verify the specific Rigid shoe take-up chart (often 12" to 14" on 1-1/4") instead of hand-bender deducts.'
    },
    faqs: [
      {
        q: 'Why is the deduct larger for Rigid conduit than EMT of the same size?',
        a: 'Rigid (RMC) and IMC have thicker walls and larger outer diameters than EMT, so you bend them in the next larger EMT shoe size — which has a larger radius and larger take-up deduct (e.g., 8 inches for 3/4" Rigid vs 6 inches for 3/4" EMT).'
      },
      {
        q: 'Do offset multipliers change between EMT and Rigid conduit?',
        a: 'No. Offset multipliers (2.0 for 30°, 2.6 for 22.5°) and shrinkage per inch (1/4" at 30°) depend solely on bend angle trigonometry and are identical for EMT, IMC, and Rigid.'
      },
      {
        q: 'Can I bend IMC with an aluminum EMT hand bender?',
        a: 'No. Aluminum shoes are designed for light thin-wall EMT and can fracture under the force required for steel IMC or Rigid. Always use a cast-iron or ductile-iron bender head.'
      }
    ],
    related: [
      { href: '/charts/emt-stub-deduct-chart/', title: 'EMT, IMC & Rigid Deduct Chart', tag: 'Chart' },
      { href: '/bends/90-degree-stub/', title: '90-Degree Stub-Up Calculator', tag: 'Calculator' },
      { href: '/sizes/1-inch-emt/', title: '1-Inch EMT & 3/4" Rigid Specs', tag: 'Size Spec' },
    ],
  },
  {
    slug: 'avoid-dog-leg-bends',
    section: 'guides',
    sectionLabel: 'Guides',
    title: 'How to Avoid and Fix Dog-Leg Conduit Bends (No-Dog)',
    description: 'Eliminate twisted dog-leg offsets and crooked saddles on EMT conduit using 360° marks, no-dog levels, and floor-sighting checks.',
    h1: 'How to Avoid & Fix Dog-Leg Conduit Bends',
    badge: 'Field Craftsmanship · Plane Alignment',
    quickAnswer: 'A dog-leg occurs when the second bend of an offset or saddle is rotated slightly off 180° from the first bend, twisting the conduit out of plane. Prevent it by clamping a magnetic no-dog level to the pipe end and wrapping 360° pencil marks around the conduit.',
    formulaBlock: 'Plane Error = Rotation Drift ≠ 180° | Tolerance: ≤ 1° Axial Twist for Flat Wall Runs',
    copyText: 'Preventing Dog-Leg Bends: 1) Wrap pencil marks 360° around pipe. 2) Clamp magnetic no-dog level at pipe end. 3) Keep bubble centered on BOTH Bend 1 and Bend 2 (180° flip). 4) Sight down the straight leg before strapping.',
    calcQuery: 'mode=offset&size=3-4&type=EMT&angle=30&offset=6',
    calcCtaLabel: 'Open Offset Workbench →',
    introParagraphs: [
      'Nothing ruins an exposed commercial electrical room faster than a "dog-leg" — an offset or saddle where the two bends do not share the exact same geometric plane, causing the finished conduit to kick sideways off the wall or rock back and forth on the floor. Even a tiny 3-degree axial twist during a 180-degree flip turns a 10-foot stick of 3/4-inch EMT crooked by over 2 inches at the far coupling.',
      'Dog-legs happen for three predictable reasons: bending in the air without bracing the handle, failing to align the conduit factory weld seam or a 360-degree pencil mark, or rotating the pipe slightly less or more than 180 degrees between Bend 1 and Bend 2.',
      'Professional wiremen prevent dog-legs in 10 seconds by clamping a compact anti-dog-leg level (such as a Klein or IDEAL magnetic no-dog level) to the starting end of the pipe before pulling Bend 1, then flipping the pipe 180° until the bubble sits dead-center again for Bend 2.'
    ],
    table: {
      caption: 'Dog-Leg Twist Severity vs. Lateral Runout Over 10-Foot EMT Stick',
      headers: ['Axial Twist Error', 'Runout at 3 ft', 'Runout at 6 ft', 'Runout at 10 ft', 'Field Fix Action'],
      rows: [
        ['1° Twist', '1/8" (3.2 mm)', '1/4" (6.4 mm)', '3/8" (9.5 mm)', 'Acceptable on concealed ceiling runs'],
        ['2° Twist', '1/4" (6.4 mm)', '1/2" (12.7 mm)', '3/4" (19.1 mm)', 'Tweak gently in bender shoe'],
        ['4° Twist', '1/2" (12.7 mm)', '1" (25.4 mm)', '1-5/8" (41.3 mm)', 'Must correct before strapping'],
        ['6°+ Twist', '3/4" (19.1 mm)', '1-1/2" (38.1 mm)', '2-1/2" (63.5 mm)', 'Re-bend or correct on flat floor'],
      ],
    },
    stepsHeading: '4-Step Zero-Dog-Leg Protocol (Plus Quick Field Fix)',
    steps: [
      'Wrap Mark 1 and Mark 2 completely 360° around the EMT so you never twist the pipe trying to see a tiny tick mark.',
      'Clamp a magnetic no-dog level onto the straight tail of the conduit and zero the bubble horizontally before pulling Bend 1.',
      'After Bend 1, slide the pipe to Mark 2, rotate 180° until the no-dog bubble centers perfectly again, and pull Bend 2 while holding the bender plumb.',
      'Sight down the conduit from the starting end like a rifle barrel: both legs should line up dead-center with zero sideways drift.',
      'To fix a mild dog-leg on site: lay the offset flat on concrete so the bent section touches the floor, identify which leg lifts up, place the bender shoe right on the second bend, and apply gentle downward pressure toward the floor.'
    ],
    takeaways: [
      'A $25 magnetic no-dog level pays for itself on the very first commercial conduit rack by eliminating wasted sticks of 3/4" and 1" EMT.',
      'Never use the factory weld seam alone as an alignment guide on cheap EMT — seams can spiral slightly along a 10-foot stick.',
      'When bending offsets on the floor (shoe down), keep the previously bent leg resting flat against a straight wall or chalk line to lock the plane.',
      'Dog-legs are most visible on 4-point saddles because four consecutive bends compound even a 1.5° twist.',
      'If a severe dog-leg causes kinking during correction, cut the bend out immediately to stay compliant with NEC § 358.24.'
    ],
    fieldVerification: {
      necWarning: 'Forced strapping of a badly dog-legged conduit puts torsional stress on set-screw couplings and box connectors, violating NEC § 110.12 neat-and-workmanlike installation standards.',
      whenToWalkAway: 'Never try to hammer or over-twist a severely dog-legged 1-inch or 1-1/4-inch EMT offset back into shape — it will ovalize the pipe wall. Cut a fresh stick and clamp a no-dog level.',
      calibrationCheck: 'Test every finished offset and saddle on a flat concrete slab: if either end rocks more than 1/8 inch off the slab, correct the twist before carrying it up the ladder.'
    },
    faqs: [
      {
        q: 'What is a dog-leg in conduit bending?',
        a: 'A dog-leg is an unwanted sideways twist in an offset or saddle caused when the second bend is not rotated exactly 180 degrees in the same plane as the first bend.'
      },
      {
        q: 'How do you fix a dog-leg in EMT conduit without scrapping the pipe?',
        a: 'Lay the offset flat on a level floor, see which leg lifts off the ground, place the bender shoe directly over the bend nearest the lifted leg, and gently tweak it downward until both legs lie flat.'
      },
      {
        q: 'Does a no-dog level work on aluminum conduit?',
        a: 'A magnetic no-dog level will not stick to non-magnetic aluminum conduit, so use a thumb-screw clamp-on no-dog level that grips any EMT, IMC, Rigid, or aluminum pipe.'
      }
    ],
    related: [
      { href: '/bends/offset/', title: 'Offset Bend Calculator', tag: 'Calculator' },
      { href: '/guides/how-to-bend-30-degree-offset/', title: 'How to Bend a 30° Offset', tag: 'Field Guide' },
      { href: '/bends/4-point-saddle/', title: '4-Point Saddle Calculator', tag: 'Calculator' },
    ],
  },
];
