import type { ConduitPageDoc } from '../components/ConduitArticlePage.astro';

export const BENDS_DOCS: ConduitPageDoc[] = [
  {
    slug: 'offset',
    section: 'bends',
    sectionLabel: 'Bends',
    title: 'Conduit Offset Bend Calculator and Multiplier Chart',
    description: 'Calculate EMT, IMC, and Rigid conduit offset spacing, shrinkage, and 1/16-inch tape marks for 10°, 22.5°, 30°, 45°, and 60° bends.',
    h1: 'Conduit Offset Bend Calculator & Multipliers',
    badge: 'Offset Layout · EMT / IMC / RMC',
    quickAnswer: 'To bend a conduit offset, multiply the obstacle depth by the angle multiplier (2.0 for 30°, 2.6 for 22.5°, 1.4 for 45°) to find the exact distance between bends, then add shrinkage (1/4 inch per inch at 30°) to your obstacle mark so the offset lands flush.',
    formulaBlock: 'Distance Between Bends = Offset Height × Multiplier | Shrink = Offset Height × Shrink/in',
    copyText: 'Conduit Offset Formula: Distance = Offset × Multiplier (10°=6.0, 22.5°=2.6, 30°=2.0, 45°=1.4, 60°=1.2). Shrink/in: 10°=1/16", 22.5°=3/16", 30°=1/4", 45°=3/8", 60°=1/2".',
    calcQuery: 'mode=offset&size=3-4&type=EMT&angle=30&offset=6',
    calcCtaLabel: 'Open Offset Calculator →',
    introParagraphs: [
      'An offset bend shifts a conduit run from one elevation or wall plane to a parallel plane, such as entering a panelboard knockout, clearing a structural steel beam, or stepping off a concrete wall onto strut trapeze hangers. Because two equal-and-opposite bends consume extra pipe length along the diagonal travel hypotenuse, an uncompensated offset always lands short of the obstacle.',
      'Field electricians standardize on 30-degree offsets for 80% of commercial 1/2-inch and 3/4-inch EMT work because the 2.0 multiplier and 1/4-inch per inch shrinkage allow instant mental math and easy wire pulling. Use 10-degree or 22.5-degree offsets for shallow box kicks under 2 inches or when running 1-inch and 1-1/4-inch EMT in tight ceilings where steep bends drag conductors.',
      'Always measure from the leading edge of the obstacle back to the starting coupling, add the total shrinkage first, place Mark 2 on that compensated distance, and then measure back toward the box by the travel spacing to place Mark 1. Keeping both marks aligned to the bender front arrow guarantees consistent center-of-bend geometry on Klein, IDEAL, and Greenlee shoes.'
    ],
    table: {
      caption: 'Worked Offset Bend Multipliers & Shrinkage (1" to 12" Offsets)',
      headers: ['Angle', 'Multiplier', 'Shrink / Inch', '4" Offset Spacing', '6" Offset Spacing', '6" Shrinkage'],
      rows: [
        ['10°', '6.0× (5.759)', '1/16" (0.0625")', '24" (609.6 mm)', '36" (914.4 mm)', '3/8" (0.38")'],
        ['22.5°', '2.6× (2.613)', '3/16" (0.1875")', '10-3/8" (10.40")', '15-5/8" (15.60")', '1-1/8" (1.13")'],
        ['30°', '2.0× (2.000)', '1/4" (0.2500")', '8" (203.2 mm)', '12" (304.8 mm)', '1-1/2" (1.50")'],
        ['45°', '1.4× (1.414)', '3/8" (0.3750")', '5-5/8" (5.60")', '8-3/8" (8.40")', '2-1/4" (2.25")'],
        ['60°', '1.2× (1.155)', '1/2" (0.5000")', '4-3/4" (4.80")', '7-3/16" (7.20")', '3" (76.2 mm)'],
      ],
    },
    stepsHeading: 'Step-by-Step Offset Bending Sequence',
    steps: [
      'Measure the exact vertical or horizontal offset depth (for example, 6 inches) and the distance from the box connector to the obstacle edge (for example, 20 inches).',
      'Select your bend angle (30° is the commercial default). Multiply 6 inches by 2.0 to get 12 inches between bends, and multiply 6 inches by 1/4 inch to get 1-1/2 inches of shrinkage.',
      'Add shrinkage to the obstacle distance (20 inches + 1-1/2 inches = 21-1/2 inches) and wrap Mark 2 completely around the conduit with a pencil.',
      'Measure back 12 inches toward the starting end (21-1/2 inches minus 12 inches = 9-1/2 inches) and wrap Mark 1 around the pipe.',
      'Align Mark 1 on the bender front arrow, bend to 30° with steady foot pressure, rotate the conduit exactly 180° in the shoe (check with a no-dog level), slide Mark 2 to the arrow, and bend the second 30° angle.'
    ],
    takeaways: [
      '30° offsets use a 2.0× multiplier and 1/4-inch per inch shrink, making them the fastest error-free layout on 1/2" and 3/4" EMT.',
      'Every offset consumes 2× the bend angle toward your NEC 360° pull-point budget (a 30° offset uses 60° total).',
      'Never use 45° or 60° offsets on 1-inch or 1-1/4-inch EMT unless obstacle clearance forces it, because steep angles spike cable pulling tension by 35% to 50%.',
      'Wrap pencil marks 360° around the conduit circumference so the alignment mark remains visible after rotating the pipe 180°.',
      'Clamp a magnetic no-dog level on the trailing end before starting Mark 1 to eliminate twisted dog-leg offsets.'
    ],
    fieldVerification: {
      necWarning: 'Per NEC NFPA 70 § 358.26 (EMT), § 342.26 (IMC), and § 344.26 (RMC), total bends between pull points cannot exceed 360°. Two 30° offsets plus three 90° stubs equals 390° and fails inspection.',
      whenToWalkAway: 'Skip hand-bent offsets on 1-1/4-inch IMC/Rigid or offsets under 1 inch on 1-inch EMT where the bender shoe physically overlaps Mark 1 and Mark 2. Switch to a mechanical bender or shallow 10° bend.',
      calibrationCheck: 'Test-bend one scrap stick of 3/4-inch EMT at 30° with a 6-inch offset and verify the finished rise on a flat floor. Different shoe wear can shift actual springback by 1° to 2°.'
    },
    faqs: [
      {
        q: 'What is the multiplier for a 30-degree conduit offset?',
        a: 'The multiplier for a 30-degree offset is exactly 2.0 (1 / sin 30° = 2.000). Multiply your desired offset height by 2 to get the center-to-center distance between your two bend marks.'
      },
      {
        q: 'How much does conduit shrink on a 30-degree offset?',
        a: 'A 30-degree offset shrinks 1/4 inch (0.25 inches) for every 1 inch of offset height. A 6-inch offset at 30 degrees shrinks by 1-1/2 inches total.'
      },
      {
        q: 'Why do electricians use the front arrow for both offset marks?',
        a: 'Using the same reference point (the front arrow) on both bends keeps the centerline offset geometry symmetrical and ensures the distance between marks equals the true travel hypotenuse.'
      }
    ],
    related: [
      { href: '/charts/offset-multiplier-chart/', title: 'Offset Multiplier Chart (10°–60°)', tag: 'Chart' },
      { href: '/bends/rolling-offset/', title: 'Rolling Offset Calculator (Rise + Roll)', tag: 'Bend Mode' },
      { href: '/guides/avoid-dog-leg-bends/', title: 'How to Prevent Dog-Leg Offsets', tag: 'Field Guide' },
    ],
  },
  {
    slug: '90-degree-stub',
    section: 'bends',
    sectionLabel: 'Bends',
    title: '90-Degree Conduit Stub-Up Calculator & Deduct Chart',
    description: 'Calculate exact 90-degree stub-up bend marks using EMT, IMC, and Rigid bender take-up deducts (5", 6", 8", 11") and 90° gain values.',
    h1: '90-Degree Conduit Stub-Up Calculator & Deducts',
    badge: '90° Stub-Up · Klein / IDEAL / Greenlee',
    quickAnswer: 'To bend an exact 90-degree stub-up, subtract your bender take-up deduct from the desired finished stub height (5 inches for 1/2" EMT, 6 inches for 3/4" EMT, 8 inches for 1" EMT, 11 inches for 1-1/4" EMT) and place that mark on the front arrow.',
    formulaBlock: 'Stub Mark (Arrow) = Desired Stub Height − Bender Take-Up Deduct',
    copyText: '90-Degree Stub Formula: Mark = Stub Height - Deduct. EMT Deducts: 1/2"=5", 3/4"=6", 1"=8", 1-1/4"=11". IMC/Rigid Deducts: 1/2"=6", 3/4"=8", 1"=11", 1-1/4"=12".',
    calcQuery: 'mode=stub90&size=3-4&type=EMT&stub=18',
    calcCtaLabel: 'Open 90° Stub Calculator →',
    introParagraphs: [
      'A 90-degree stub-up turns a horizontal conduit run vertically into a panelboard, junction box, or floor slab penetration. Because the curved radius of the bender shoe automatically adds vertical height past your pencil mark, bending directly on your finished height leaves every stub 5 to 11 inches too tall.',
      'Every standard American hand bender from Klein Tools, IDEAL Industries, and Greenlee casts the take-up deduct directly onto the side of the shoe: 5 inches for 1/2-inch EMT, 6 inches for 3/4-inch EMT, 8 inches for 1-inch EMT, and 11 inches for 1-1/4-inch EMT. When bending IMC or Rigid (RMC) on hand benders, you step up one shoe size, which increases deduct to 6 inches for 1/2-inch Rigid and 8 inches for 3/4-inch Rigid.',
      'For back-to-back 90-degree bends or pre-cut sticks where overall length matters, also account for 90-degree gain (the pipe saved by curving around a corner instead of meeting at a square 90-degree apex). Standard 90-degree gain is 2-5/8 inches on 1/2-inch EMT and 3-1/4 inches on 3/4-inch EMT.'
    ],
    table: {
      caption: 'Standard 90° Stub-Up Deduct, Gain & Minimum Stub Height (2026)',
      headers: ['Trade Size', 'EMT Deduct', 'IMC/RMC Deduct', 'EMT 90° Gain', '18" Stub Mark (EMT)', 'NEC Min Radius'],
      rows: [
        ['1/2" (16 mm)', '5" (127.0 mm)', '6" (152.4 mm)', '2-5/8" (2.63")', '13" (330.2 mm)', '4" (101.6 mm)'],
        ['3/4" (21 mm)', '6" (152.4 mm)', '8" (203.2 mm)', '3-1/4" (3.25")', '12" (304.8 mm)', '5" (127.0 mm)'],
        ['1" (27 mm)', '8" (203.2 mm)', '11" (279.4 mm)', '4-1/4" (4.25")', '10" (254.0 mm)', '6" (152.4 mm)'],
        ['1-1/4" (35 mm)', '11" (279.4 mm)', '12" (304.8 mm)', '5-3/4" (5.75")', '7" (177.8 mm)', '8" (203.2 mm)'],
      ],
    },
    stepsHeading: 'How to Bend a Plumb 90° Stub-Up',
    steps: [
      'Measure the finished stub height from the flat floor or wall plane to the end of the conduit (for example, 18 inches on 3/4-inch EMT).',
      'Subtract the bender take-up deduct printed on your shoe (18 inches minus 6 inches = 12 inches) and mark the conduit cleanly at 12 inches.',
      'Slide the conduit into the bender with the 12-inch mark aligned on the front Arrow (pointing toward the stub end).',
      'Stand on the foot pedal with heavy downward heel pressure rather than pulling hard on the handle; handle-only pulling ripples and kinks thin-wall EMT.',
      'Verify plumb 90° with a torpedo level held vertically against the stub leg, allowing 1° to 2° of overbend for steel springback.'
    ],
    takeaways: [
      'Never guess deduct values across conduit types: 3/4-inch EMT uses a 6-inch deduct, whereas 3/4-inch IMC/Rigid uses an 8-inch deduct.',
      'Your minimum practical stub height is always Deduct + 2 inches (7 inches for 1/2" EMT, 8 inches for 3/4" EMT) so the hook can grip the pipe.',
      'For back-to-back 90s, measure from the back of the first 90° to the second wall and align that exact mark on the bender Star Point.',
      'Check NEC Chapter 9 Table 2 minimum bend radius (4" for 1/2", 5" for 3/4", 6" for 1", 8" for 1-1/4") when using mechanical or hydraulic benders.',
      'Heavy foot pressure on the bender pedal prevents flattened outer walls that violate NEC § 358.24 internal diameter rules.'
    ],
    fieldVerification: {
      necWarning: 'NEC § 358.24 forbids kinks or bends that materially reduce the internal diameter of EMT. A single 90° stub uses 25% of your 360° total bend allowance between pull boxes.',
      whenToWalkAway: 'Do not attempt a hand-bent 90° stub shorter than Deduct + 2 inches (for example, a 6-inch stub on 3/4-inch EMT). Cut a longer stub first, bend it, and trim the excess tail with a bandsaw.',
      calibrationCheck: 'Measure the finished height of your first 90° stub against a flat concrete slab with a tape measure. If it reads 18-1/4 inches instead of 18 inches, adjust your shoe deduct by +1/4 inch.'
    },
    faqs: [
      {
        q: 'What is the deduct for 3/4-inch EMT 90-degree stub-up?',
        a: 'The standard hand-bender deduct for 3/4-inch EMT is 6 inches on Klein, IDEAL, and Greenlee benders. Subtract 6 inches from your target stub height and place the mark on the front arrow.'
      },
      {
        q: 'What is the difference between deduct and gain on a 90-degree bend?',
        a: 'Deduct (take-up) tells you where to place your mark from the stub end (6 inches on 3/4" EMT). Gain tells you how much shorter the curved pipe is compared to two straight legs meeting at a sharp corner (3-1/4 inches on 3/4" EMT).'
      },
      {
        q: 'Why does my 90-degree stub end up 1/4 inch too long?',
        a: 'Under-bending by even 2 degrees or allowing the conduit to slip backward in the hook during the bend adds 1/4 to 1/2 inch to the finished stub height. Keep full body weight on the foot pedal.'
      }
    ],
    related: [
      { href: '/charts/emt-stub-deduct-chart/', title: 'EMT, IMC & Rigid Stub Deduct Chart', tag: 'Chart' },
      { href: '/sizes/3-4-inch-emt/', title: '3/4-Inch EMT Complete Bending Specs', tag: 'Size Spec' },
      { href: '/guides/emt-vs-imc-vs-rigid-take-up/', title: 'EMT vs IMC vs Rigid Take-Up Guide', tag: 'Field Guide' },
    ],
  },
  {
    slug: '3-point-saddle',
    section: 'bends',
    sectionLabel: 'Bends',
    title: '3-Point Saddle Conduit Calculator & 45°/60° Formula',
    description: 'Compute exact 3-point saddle center mark, shrinkage, and outer 22.5° or 30° bend marks to cross round pipes and small obstacles cleanly.',
    h1: '3-Point Saddle Conduit Bend Calculator',
    badge: '3-Point Saddle · 45° / 22.5° & 60° / 30°',
    quickAnswer: 'For a standard 45°/22.5° 3-point saddle, add 3/16 inch of shrinkage per inch of obstacle height to your center distance, mark the outer bends at 2.5× the obstacle height on each side of center, and bend the 45° center mark FIRST on the rim notch.',
    formulaBlock: 'Center Mark = Dist + (H × 3/16") | Outer Marks = Center ± (H × 2.5) [45°/22.5° Set]',
    copyText: '3-Point Saddle (45° Center / 22.5° Outer): Shrink = 3/16" per inch of height. Outer mark spacing = 2.5 × Height from center. Bend 45° center on Rim Notch FIRST, then flip 180° for 22.5° outer marks on Arrow.',
    calcQuery: 'mode=saddle3&size=3-4&type=EMT&angle=45&offset=3&dist=24',
    calcCtaLabel: 'Open 3-Point Saddle Calculator →',
    introParagraphs: [
      'A 3-point saddle jumps a conduit run cleanly over a round obstacle such as a 2-inch plumbing drain, fire sprinkler branch line, or single structural pipe without adding couplings or pull boxes. It combines one central bend (45° or 60°) with two symmetrical half-angle return bends (22.5° or 30°) that bring the conduit back onto its original wall plane.',
      'The 45-degree center with 22.5-degree outer bend set is the universal commercial standard because it uses only 90 total degrees of your NEC 360-degree bend budget and pulls conductors smoothly. Switch to the 60-degree center / 30-degree outer set (120 total degrees) only when tight adjacent obstacles force a shorter footprint.',
      'The number-one jobsite mistake on 3-point saddles is forgetting shrinkage or bending the outer marks first. Because the saddle pulls the trailing pipe toward the center, always add 3/16 inch per inch of obstacle height to your center mark (or 1/4 inch per inch for a 60° saddle), and ALWAYS bend the center mark first on the bender rim notch.'
    ],
    table: {
      caption: '3-Point Saddle Spacing & Shrinkage Reference (45°/22.5° Standard)',
      headers: ['Obstacle Height', 'Shrinkage (3/16"/in)', 'Outer Mark Spacing (2.5×)', 'Total Footprint', '60°/30° Spacing (2.0×)', 'Total Degrees'],
      rows: [
        ['1" (25.4 mm)', '3/16" (0.19")', '2-1/2" (2.50")', '5" (127.0 mm)', '2" (50.8 mm)', '90° (45°/22.5°)'],
        ['2" (50.8 mm)', '3/8" (0.38")', '5" (127.0 mm)', '10" (254.0 mm)', '4" (101.6 mm)', '90° (45°/22.5°)'],
        ['3" (76.2 mm)', '9/16" (0.56")', '7-1/2" (7.50")', '15" (381.0 mm)', '6" (152.4 mm)', '90° (45°/22.5°)'],
        ['4" (101.6 mm)', '3/4" (0.75")', '10" (254.0 mm)', '20" (508.0 mm)', '8" (203.2 mm)', '90° (45°/22.5°)'],
        ['6" (152.4 mm)', '1-1/8" (1.13")', '15" (381.0 mm)', '30" (762.0 mm)', '12" (304.8 mm)', '90° (45°/22.5°)'],
      ],
    },
    stepsHeading: '3-Point Saddle Layout & Bending Order',
    steps: [
      'Measure the distance from your starting coupling to the exact centerline of the round pipe obstacle, plus the obstacle diameter (height).',
      'Multiply obstacle height by 3/16 inch (for 45° center) and add that shrinkage to your center distance. Wrap Mark 2 (Center) around the pipe.',
      'Multiply obstacle height by 2.5 and measure both left and right from Mark 2 to place Mark 1 and Mark 3.',
      'Place Mark 2 on the bender Center Rim Notch (the small V-notch or teardrop on the side of the shoe) and bend to 45°.',
      'Rotate the conduit 180° in the exact same plane, align Mark 1 on the front Arrow (pointing toward the center bend), and bend to 22.5°. Flip ends and repeat on Mark 3.'
    ],
    takeaways: [
      'Always bend the 45° Center Mark FIRST on the Rim Notch; bending outer marks first makes it impossible to seat the center cleanly.',
      'A 45°/22.5° 3-point saddle consumes 90° total (45° + 22.5° + 22.5°), identical to one 90° stub-up under NEC § 358.26.',
      'If the obstacle is wider than 4 inches (such as a rectangular HVAC duct or steel I-beam), switch to a 4-point saddle instead.',
      'Check plane alignment by sighting down the conduit before bending Mark 3 so both legs sit flat against the deck or wall.',
      'Verify whether your bender uses the Rim Notch or a Star/Teardrop mark for center-of-45° bends before marking finished sticks.'
    ],
    fieldVerification: {
      necWarning: 'A 45°/22.5° saddle adds 90° and a 60°/30° saddle adds 120° to your NEC 360° bend total. Account for this before adding offsets downstream.',
      whenToWalkAway: 'Never use a 3-point saddle over square beams, wide bus ducts, or grouped pipes wider than 4 inches — the pointed peak wastes ceiling clearance and looks amateur. Use a 4-point saddle.',
      calibrationCheck: 'On 1/2" and 3/4" EMT, the 2.5× field factor produces a slightly generous clearance (~1/8" extra) over a 3" pipe. Test on a scrap piece if passing tight to a finished drywall soffit.'
    },
    faqs: [
      {
        q: 'Why do you use 2.5 instead of 2.6 for a 3-point saddle?',
        a: 'Klein and IDEAL field charts specify 2.5× obstacle height for 45°/22.5° 3-point saddles because the center 45° radius naturally spans part of the width, giving a tighter, cleaner fit over round pipes than raw 2.613×.'
      },
      {
        q: 'Which bend do you make first on a 3-point saddle?',
        a: 'Always make the center 45° (or 60°) bend first using the bender Rim Notch, then flip the pipe 180° and make the two outer 22.5° (or 30°) return bends on the front arrow.'
      },
      {
        q: 'How many total degrees is a 3-point saddle for NEC 360-degree rules?',
        a: 'A 45° center with two 22.5° outer bends totals 90 degrees. A 60° center with two 30° outer bends totals 120 degrees.'
      }
    ],
    related: [
      { href: '/guides/how-to-bend-3-point-saddle/', title: 'How to Bend a 3-Point Saddle Step-by-Step', tag: 'Field Guide' },
      { href: '/bends/4-point-saddle/', title: '4-Point Saddle Calculator (Wide Obstacles)', tag: 'Bend Mode' },
      { href: '/charts/shrinkage-chart/', title: 'Complete Conduit Shrinkage Chart', tag: 'Chart' },
    ],
  },
  {
    slug: '4-point-saddle',
    section: 'bends',
    sectionLabel: 'Bends',
    title: '4-Point Saddle Conduit Calculator for Wide Obstacles',
    description: 'Calculate all 4 tape-measure bend marks, shrinkage, and spacing for 4-point saddles over square beams, ducts, and wide cable trays.',
    h1: '4-Point Saddle Conduit Bend Calculator',
    badge: '4-Point Saddle · Back-to-Back Offsets',
    quickAnswer: 'A 4-point saddle is two equal-and-opposite offsets separated by the obstacle width. Add shrinkage to the obstacle lead edge for Mark 2, step back by (Height × Multiplier) for Mark 1, add the obstacle width for Mark 3, and add (Height × Multiplier) for Mark 4.',
    formulaBlock: 'M2 = Dist + Shrink | M1 = M2 − (H × Mult) | M3 = M2 + Width | M4 = M3 + (H × Mult)',
    copyText: '4-Point Saddle Formula: M2 = Dist + Shrink; M1 = M2 - (H*Mult); M3 = M2 + Obstacle Width; M4 = M3 + (H*Mult). Total Degrees = 4 × Bend Angle.',
    calcQuery: 'mode=saddle4&size=3-4&type=EMT&angle=30&offset=4&width=8&dist=24',
    calcCtaLabel: 'Open 4-Point Saddle Calculator →',
    introParagraphs: [
      'When your conduit run encounters a rectangular steel I-beam, HVAC supply trunk, structural column, or multi-pipe rack wider than 4 inches, a 3-point saddle creates an oversized pyramid peak. A 4-point saddle solves this cleanly by forming two matched offsets facing each other with a flat bridge section across the top of the obstacle.',
      'Most commercial electricians bend 4-point saddles at 22.5 degrees (90 total degrees) or 30 degrees (120 total degrees). Choose 22.5 degrees whenever the run already contains two 90-degree stubs so your total stays strictly under the NEC 360-degree pull-point maximum. Use 30 degrees when space on either side of the duct is limited and you need a shorter ramp.',
      'Unlike a 3-point saddle, a 4-point saddle uses the front arrow on all four marks. Because you make four bends on one stick of EMT, even a 2-degree twist between Mark 2 and Mark 3 will lift the far leg off the wall. Clamping a magnetic no-dog level to the conduit end eliminates plane twist completely.'
    ],
    table: {
      caption: 'Worked 4-Point Saddle Examples (4" Obstacle Height, 8" Width)',
      headers: ['Bend Angle', 'Multiplier', 'Shrinkage', 'Spacing (M1–M2)', 'Flat Span (M2–M3)', 'Total Degrees'],
      rows: [
        ['22.5°', '2.6×', '3/4" (0.75")', '10-3/8" (10.40")', '8" (203.2 mm)', '90° (NEC Friendly)'],
        ['30°', '2.0×', '1" (25.4 mm)', '8" (203.2 mm)', '8" (203.2 mm)', '120° (Standard)'],
        ['45°', '1.4×', '1-1/2" (1.50")', '5-5/8" (5.60")', '8" (203.2 mm)', '180° (Heavy Pull)'],
      ],
    },
    stepsHeading: '4-Point Saddle Bending Sequence',
    steps: [
      'Measure the obstacle height (for example, 4 inches), obstacle width (for example, 8 inches), and distance from the box to the leading edge (for example, 24 inches).',
      'Calculate shrinkage (4 inches × 1/4 inch = 1 inch at 30°) and bend spacing (4 inches × 2.0 = 8 inches).',
      'Mark all four positions on the pipe: M2 = 25" (24" + 1" shrink), M1 = 17" (25" − 8"), M3 = 33" (25" + 8" width), and M4 = 41" (33" + 8").',
      'Bend M1 to 30° on the front arrow, rotate 180°, and bend M2 to 30° to complete the rising offset.',
      'Slide the bender to M3 in the same orientation as M2 and bend 30° downward, then rotate 180° and bend M4 to 30° to return flat.'
    ],
    takeaways: [
      'Add 1 inch of extra clearance to the obstacle width (M2 to M3) when crossing insulated HVAC ducts or fire-wrapped beams.',
      'A 45° 4-point saddle eats 180° (half your entire NEC 360° allowance) in a single obstacle crossing — use 22.5° or 30° whenever space allows.',
      'All four bends align on the front Arrow of Klein, IDEAL, and Greenlee shoes; no Rim Notch lookup is required.',
      'Verify both outer legs lie flat on a concrete floor before installing straps; a slight dog-leg can be corrected gently in the shoe.',
      'For 1-inch and 1-1/4-inch EMT, 22.5° 4-point saddles reduce wire-pulling friction dramatically compared to 30° or 45°.'
    ],
    fieldVerification: {
      necWarning: 'Four 45° bends equal 180° in one saddle. Under NEC § 358.26, combining one 45° 4-point saddle with two 90° stubs hits exactly 360° with zero margin for a box offset.',
      whenToWalkAway: 'Skip a 4-point saddle when crossing obstacles deeper than 12 inches in tight ceilings where the two ramp legs cannot clear adjacent framing. Install two LB conduit bodies or a pull box instead.',
      calibrationCheck: 'Measure the actual flat span between the inside heels of M2 and M3 after bending. If your obstacle is a tight 8-inch steel beam, add 1/2 inch to each side of M2–M3 so the bend radius clears the beam corners.'
    },
    faqs: [
      {
        q: 'When should I use a 4-point saddle instead of a 3-point saddle?',
        a: 'Use a 4-point saddle whenever the obstacle is wider than 4 inches or has a flat top (such as an HVAC duct, I-beam, or grouped pipes). Use a 3-point saddle for single round pipes under 4 inches.'
      },
      {
        q: 'How many total degrees are in a 30-degree 4-point saddle?',
        a: 'A 30-degree 4-point saddle has four 30-degree bends, totaling 120 degrees toward the NEC 360-degree maximum between pull points.'
      },
      {
        q: 'Do I add shrinkage twice on a 4-point saddle?',
        a: 'No. Only add single-offset shrinkage to the leading edge (Mark 2) so the saddle starts right at the obstacle. The second offset shrinks the trailing tail after the obstacle, which you simply cut to length.'
      }
    ],
    related: [
      { href: '/bends/3-point-saddle/', title: '3-Point Saddle Calculator (Round Pipes)', tag: 'Bend Mode' },
      { href: '/bends/offset/', title: 'Standard Offset Bend Calculator', tag: 'Bend Mode' },
      { href: '/charts/shrinkage-chart/', title: 'Conduit Shrinkage Per Inch Chart', tag: 'Chart' },
    ],
  },
  {
    slug: 'rolling-offset',
    section: 'bends',
    sectionLabel: 'Bends',
    title: 'Rolling Offset Conduit Calculator (Rise + Roll Formula)',
    description: 'Solve 3D rolling offsets using True Offset = √(Rise² + Roll²) with instant 1/16-inch tape marks, shrinkage, and bend spacing.',
    h1: 'Rolling Offset Conduit Bend Calculator',
    badge: '3D Rolling Offset · Pythagorean Math',
    quickAnswer: 'To calculate a rolling offset that shifts both vertically (Rise) and horizontally (Roll), compute True Offset = √(Rise² + Roll²), then multiply True Offset by your angle multiplier (2.0 for 30°, 2.6 for 22.5°) to get the exact spacing between bends.',
    formulaBlock: 'True Offset = √(Rise² + Roll²) | Bend Spacing = True Offset × Multiplier',
    copyText: 'Rolling Offset Formula: True Offset = sqrt(Rise^2 + Roll^2). Distance Between Bends = True Offset * Multiplier. Shrinkage = True Offset * Shrink/in. Bend as a flat offset, then roll in place.',
    calcQuery: 'mode=rolling&size=1&type=EMT&angle=30&rise=4&roll=6',
    calcCtaLabel: 'Open Rolling Offset Calculator →',
    introParagraphs: [
      'A rolling offset moves a conduit simultaneously in two planes — for example, rising 4 inches over a beam while shifting 6 inches horizontally to line up with a rack of parallel EMT runs. Instead of bending two separate offsets (which wastes 120° of your NEC 360° limit and looks cluttered), a single rolling offset achieves both shifts in just two bends.',
      'The math relies on the Pythagorean theorem: square the vertical Rise, square the horizontal Roll, add them together, and take the square root to obtain the True Offset diagonal. Once you have the True Offset (for example, √(4² + 6²) = 7.21 inches, or 7-3/16 inches), you bend it identically to a standard flat offset on the floor.',
      'After bending both marks to your chosen angle (30° is standard), simply rotate the finished conduit around its longitudinal axis in the air until the pipe aligns simultaneously with both the vertical elevation and the horizontal centerline.'
    ],
    table: {
      caption: 'Common Rolling Offset Worked Examples (30° Bend, 2.0× Multiplier)',
      headers: ['Rise (in)', 'Roll (in)', 'True Offset', '30° Spacing (2.0×)', '30° Shrinkage (1/4"/in)', 'Total Degrees'],
      rows: [
        ['3" (76.2 mm)', '4" (101.6 mm)', '5" (5.00")', '10" (254.0 mm)', '1-1/4" (1.25")', '60°'],
        ['4" (101.6 mm)', '6" (152.4 mm)', '7-3/16" (7.21")', '14-7/16" (14.42")', '1-13/16" (1.80")', '60°'],
        ['6" (152.4 mm)', '6" (152.4 mm)', '8-1/2" (8.49")', '17" (16.97")', '2-1/8" (2.12")', '60°'],
        ['6" (152.4 mm)', '8" (203.2 mm)', '10" (10.00")', '20" (508.0 mm)', '2-1/2" (2.50")', '60°'],
        ['8" (203.2 mm)', '10" (254.0 mm)', '12-13/16" (12.81")', '25-5/8" (25.61")', '3-3/16" (3.20")', '60°'],
      ],
    },
    stepsHeading: 'How to Lay Out & Bend a Rolling Offset',
    steps: [
      'Measure the vertical Rise (height change) and horizontal Roll (side-to-side shift) between your starting axis and target axis.',
      'Calculate True Offset = √(Rise² + Roll²). For a 4-inch rise and 6-inch roll, True Offset equals 7.21 inches (7-3/16 inches on your tape).',
      'Multiply True Offset by your angle multiplier (7.21 × 2.0 = 14.42 inches, or 14-7/16 inches at 30°) and calculate shrinkage (7.21 × 0.25 = 1-13/16 inches).',
      'Add shrinkage to the obstacle distance for Mark 2, subtract 14-7/16 inches for Mark 1, and bend a completely flat 30° offset on the floor.',
      'Lift the pipe into position and roll it axially until both the Rise and Roll centerlines land squarely on the strut supports.'
    ],
    takeaways: [
      'A rolling offset uses only 2 bends (60° at 30°), saving 60° of your NEC 360° allowance compared to bending separate vertical and horizontal offsets.',
      'Remember the 3-4-5 and 6-8-10 Pythagorean triangles for instant mental checks without pulling out a phone.',
      'When bending a parallel rack of rolling offsets, every pipe shares the same True Offset angle, but you must stagger Mark 1 along the rack so the bends stay concentric.',
      'Never try to twist or dog-leg the pipe while bending — bend a dead-flat offset first, then roll the whole stick in the air.',
      'Use 22.5° bends on large 1-inch or 1-1/4-inch rolling offsets when True Offset exceeds 10 inches to keep wire pulls smooth.'
    ],
    fieldVerification: {
      necWarning: 'Under NEC § 358.26, a rolling offset counts as 2× the bend angle (60° for 30° bends). Verify total degrees before entering panels or pull boxes.',
      whenToWalkAway: 'If your True Offset exceeds 18 inches in a congested ceiling grid, a single rolling offset will consume over 36 inches of travel length. Break the elevation change with a 90° stub and kick instead.',
      calibrationCheck: 'Measure from the starting wall and ceiling plane to the rolled leg with a tape measure before cutting the trailing end; rolling shifts the visual perspective.'
    },
    faqs: [
      {
        q: 'How do you calculate a rolling offset without a scientific calculator?',
        a: 'Square the Rise, square the Roll, add them, and take the square root to get the True Offset. Alternatively, use the ConduitBendCalc Rolling Offset mode above to get exact 1/16-inch tape marks immediately.'
      },
      {
        q: 'Does a rolling offset need a special bender or dog-leg?',
        a: 'No. You bend a rolling offset completely flat on the floor just like a standard 2-bend offset, then roll the finished conduit in the air to hit both the vertical rise and horizontal shift.'
      },
      {
        q: 'How do you calculate shrinkage on a rolling offset?',
        a: 'Multiply the True Offset (not the Rise or Roll alone) by the angle shrinkage factor — 1/4 inch per inch for 30 degrees or 3/16 inch per inch for 22.5 degrees.'
      }
    ],
    related: [
      { href: '/guides/how-to-calculate-rolling-offset/', title: 'Rolling Offset Step-by-Step Field Guide', tag: 'Field Guide' },
      { href: '/bends/offset/', title: 'Standard Offset Bend Calculator', tag: 'Bend Mode' },
      { href: '/charts/offset-multiplier-chart/', title: 'Offset Multiplier & Shrinkage Chart', tag: 'Chart' },
    ],
  },
];
