/**
 * NEC NFPA 70 Chapter 9 & Standard Hand Bender (Klein / IDEAL / Greenlee)
 * Conduit Bending Mathematics Engine — 100% deterministic, zero dependencies.
 */

export type ConduitType = 'EMT' | 'IMC' | 'RMC';
export type ConduitSizeId = '1-2' | '3-4' | '1' | '1-1-4';
export type BendMode = 'offset' | 'stub90' | 'saddle3' | 'saddle4' | 'rolling';

export interface ConduitSizeSpec {
  id: ConduitSizeId;
  label: string;
  nominalInches: number;
  emtOdInches: number;
  emtIdInches: number;
  /** Standard hand-bender 90° stub-up deduct / take-up in inches (Klein / IDEAL / Greenlee) */
  deduct: Record<ConduitType, number>;
  /** Standard 90° bend gain in inches */
  gain: Record<ConduitType, number>;
  /** NEC Chapter 9 Table 2 minimum one-shot/standard bend radius in inches */
  minBendRadius: number;
  /** NEC Chapter 9 Table 4 total internal area (sq in) for EMT */
  emtAreaSqIn: number;
  /** Max #12 AWG THHN conductors in EMT at 40% NEC fill */
  max12ThhnEmt: number;
  /** Max #10 AWG THHN conductors in EMT at 40% NEC fill */
  max10ThhnEmt: number;
}

export const CONDUIT_SIZES: Record<ConduitSizeId, ConduitSizeSpec> = {
  '1-2': {
    id: '1-2',
    label: '1/2"',
    nominalInches: 0.5,
    emtOdInches: 0.706,
    emtIdInches: 0.622,
    deduct: { EMT: 5, IMC: 6, RMC: 6 },
    gain: { EMT: 2.625, IMC: 3.0, RMC: 3.0 },
    minBendRadius: 4,
    emtAreaSqIn: 0.304,
    max12ThhnEmt: 9,
    max10ThhnEmt: 5,
  },
  '3-4': {
    id: '3-4',
    label: '3/4"',
    nominalInches: 0.75,
    emtOdInches: 0.922,
    emtIdInches: 0.824,
    deduct: { EMT: 6, IMC: 8, RMC: 8 },
    gain: { EMT: 3.25, IMC: 4.0, RMC: 4.0 },
    minBendRadius: 5,
    emtAreaSqIn: 0.533,
    max12ThhnEmt: 16,
    max10ThhnEmt: 10,
  },
  '1': {
    id: '1',
    label: '1"',
    nominalInches: 1.0,
    emtOdInches: 1.163,
    emtIdInches: 1.049,
    deduct: { EMT: 8, IMC: 11, RMC: 11 },
    gain: { EMT: 4.25, IMC: 5.5, RMC: 5.5 },
    minBendRadius: 6,
    emtAreaSqIn: 0.864,
    max12ThhnEmt: 26,
    max10ThhnEmt: 16,
  },
  '1-1-4': {
    id: '1-1-4',
    label: '1-1/4"',
    nominalInches: 1.25,
    emtOdInches: 1.51,
    emtIdInches: 1.38,
    deduct: { EMT: 11, IMC: 12, RMC: 12 },
    gain: { EMT: 5.75, IMC: 6.25, RMC: 6.25 },
    minBendRadius: 8,
    emtAreaSqIn: 1.496,
    max12ThhnEmt: 45,
    max10ThhnEmt: 28,
  },
};

export interface AngleSpec {
  degrees: number;
  label: string;
  /** Field multiplier (1 / sin(θ)) rounded to standard Klein/Ideal chart */
  multiplier: number;
  /** Exact mathematical csc(θ) */
  exactMultiplier: number;
  /** Standard electrician shrinkage per inch of offset (in inches) */
  shrinkPerInch: number;
  /** Standard tape fraction label for shrinkage per inch */
  shrinkFractionLabel: string;
}

export const BEND_ANGLES: Record<number, AngleSpec> = {
  10: {
    degrees: 10,
    label: '10°',
    multiplier: 6.0,
    exactMultiplier: 5.759,
    shrinkPerInch: 1 / 16,
    shrinkFractionLabel: '1/16"',
  },
  22.5: {
    degrees: 22.5,
    label: '22.5°',
    multiplier: 2.6,
    exactMultiplier: 2.613,
    shrinkPerInch: 3 / 16,
    shrinkFractionLabel: '3/16"',
  },
  30: {
    degrees: 30,
    label: '30°',
    multiplier: 2.0,
    exactMultiplier: 2.0,
    shrinkPerInch: 1 / 4,
    shrinkFractionLabel: '1/4"',
  },
  45: {
    degrees: 45,
    label: '45°',
    multiplier: 1.4,
    exactMultiplier: 1.414,
    shrinkPerInch: 3 / 8,
    shrinkFractionLabel: '3/8"',
  },
  60: {
    degrees: 60,
    label: '60°',
    multiplier: 1.2,
    exactMultiplier: 1.155,
    shrinkPerInch: 1 / 2,
    shrinkFractionLabel: '1/2"',
  },
};

export interface FormattedMeasure {
  inches: number;
  decimal: string;
  fraction: string;
  mm: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Formats decimal inches to nearest 1/16" tape-measure fraction (e.g. 12-3/8")
 */
export function formatTapeFraction(rawInches: number): FormattedMeasure {
  const safe = Number.isFinite(rawInches) ? rawInches : 0;
  const neg = safe < 0;
  const abs = Math.abs(safe);
  const sixteenths = Math.round(abs * 16);
  const whole = Math.floor(sixteenths / 16);
  const rem = sixteenths % 16;

  let fracStr = '';
  if (rem === 0) {
    fracStr = `${whole}"`;
  } else {
    const d = gcd(rem, 16);
    const num = rem / d;
    const den = 16 / d;
    fracStr = whole > 0 ? `${whole}-${num}/${den}"` : `${num}/${den}"`;
  }

  return {
    inches: Number(safe.toFixed(4)),
    decimal: `${safe.toFixed(2)}"`,
    fraction: `${neg ? '-' : ''}${fracStr}`,
    mm: `${(safe * 25.4).toFixed(1)} mm`,
  };
}

export interface BendMark {
  id: string;
  label: string;
  angleDeg: number;
  measure: FormattedMeasure;
  benderPoint: string;
}

export interface BendCalculationInput {
  mode: BendMode;
  conduitType?: ConduitType;
  size?: ConduitSizeId;
  angle?: number;
  offsetHeight?: number;
  stubHeight?: number;
  obstacleDist?: number;
  obstacleWidth?: number;
  rise?: number;
  roll?: number;
  priorDegrees?: number;
}

export interface BendCalculationResult {
  mode: BendMode;
  conduitType: ConduitType;
  size: ConduitSizeSpec;
  angleUsed: number;
  multiplier: number;
  distanceBetweenBends: FormattedMeasure;
  shrinkage: FormattedMeasure;
  deduct: FormattedMeasure;
  gain: FormattedMeasure;
  trueOffset?: FormattedMeasure;
  marks: BendMark[];
  totalBendDegrees: number;
  cumulativeDegrees: number;
  necCompliant: boolean;
  necNote: string;
  formulaSummary: string;
  fieldTip: string;
}

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, v));
}

export function calculateConduitBend(input: BendCalculationInput): BendCalculationResult {
  const conduitType: ConduitType = input.conduitType && ['EMT', 'IMC', 'RMC'].includes(input.conduitType)
    ? input.conduitType
    : 'EMT';
  const sizeKey: ConduitSizeId = input.size && CONDUIT_SIZES[input.size] ? input.size : '3-4';
  const size = CONDUIT_SIZES[sizeKey];
  const deductVal = size.deduct[conduitType];
  const gainVal = size.gain[conduitType];
  const priorDegrees = clamp(Number(input.priorDegrees ?? 0), 0, 360);

  if (input.mode === 'stub90') {
    const stubHeight = clamp(Number(input.stubHeight ?? 18), deductVal + 2, 120);
    const mark1Val = stubHeight - deductVal;
    const totalBendDegrees = 90;
    const cumulativeDegrees = priorDegrees + totalBendDegrees;
    return {
      mode: 'stub90',
      conduitType,
      size,
      angleUsed: 90,
      multiplier: 1,
      distanceBetweenBends: formatTapeFraction(0),
      shrinkage: formatTapeFraction(0),
      deduct: formatTapeFraction(deductVal),
      gain: formatTapeFraction(gainVal),
      marks: [
        {
          id: 'M1',
          label: '90° Stub Mark (Arrow)',
          angleDeg: 90,
          measure: formatTapeFraction(mark1Val),
          benderPoint: 'Front Arrow (Hook)',
        },
      ],
      totalBendDegrees,
      cumulativeDegrees,
      necCompliant: cumulativeDegrees <= 360,
      necNote:
        cumulativeDegrees <= 360
          ? `NEC Compliant (${cumulativeDegrees}° / 360° max between pull points per NEC 358.26)`
          : `EXCEEDS NEC 360° LIMIT (${cumulativeDegrees}°) — Add a pull box or conduit body`,
      formulaSummary: `Mark = Stub Height (${stubHeight}") − ${size.label} ${conduitType} Deduct (${deductVal}") = ${formatTapeFraction(mark1Val).fraction}`,
      fieldTip: `Align the front Arrow on your ${size.label} bender shoe with Mark 1 (${formatTapeFraction(mark1Val).fraction}) and keep heavy foot pressure on the heel to avoid kinking.`,
    };
  }

  if (input.mode === 'saddle3') {
    const centerAngle = Number(input.angle) === 60 ? 60 : 45;
    const outerAngle = centerAngle / 2;
    const obstacleHeight = clamp(Number(input.obstacleHeight ?? input.offsetHeight ?? 3), 0.5, 12);
    const centerDist = clamp(Number(input.obstacleDist ?? 24), 8, 110);
    // Standard electrician field multipliers for 3-point saddles
    const shrinkPerInch = centerAngle === 60 ? 0.25 : 3 / 16;
    const spacingMult = centerAngle === 60 ? 2.0 : 2.5;
    const shrinkVal = obstacleHeight * shrinkPerInch;
    const outerSpacing = obstacleHeight * spacingMult;
    const centerMark = centerDist + shrinkVal;
    const mark1 = Math.max(2, centerMark - outerSpacing);
    const mark3 = centerMark + outerSpacing;
    const totalBendDegrees = centerAngle + outerAngle * 2;
    const cumulativeDegrees = priorDegrees + totalBendDegrees;

    return {
      mode: 'saddle3',
      conduitType,
      size,
      angleUsed: centerAngle,
      multiplier: spacingMult,
      distanceBetweenBends: formatTapeFraction(outerSpacing),
      shrinkage: formatTapeFraction(shrinkVal),
      deduct: formatTapeFraction(deductVal),
      gain: formatTapeFraction(gainVal),
      marks: [
        {
          id: 'M1',
          label: `Outer Bend 1 (${outerAngle}°)`,
          angleDeg: outerAngle,
          measure: formatTapeFraction(mark1),
          benderPoint: 'Front Arrow (Bender Rotated 180°)',
        },
        {
          id: 'M2',
          label: `Center Bend (${centerAngle}°)`,
          angleDeg: centerAngle,
          measure: formatTapeFraction(centerMark),
          benderPoint: 'Center Rim Notch (Bend First)',
        },
        {
          id: 'M3',
          label: `Outer Bend 2 (${outerAngle}°)`,
          angleDeg: outerAngle,
          measure: formatTapeFraction(mark3),
          benderPoint: 'Front Arrow (Bender Rotated 180°)',
        },
      ],
      totalBendDegrees,
      cumulativeDegrees,
      necCompliant: cumulativeDegrees <= 360,
      necNote:
        cumulativeDegrees <= 360
          ? `NEC Compliant (${cumulativeDegrees}° / 360° max per NEC 358.26)`
          : `EXCEEDS NEC 360° LIMIT (${cumulativeDegrees}°) — Split run with pull box`,
      formulaSummary: `Center Mark = ${centerDist}" + Shrink (${formatTapeFraction(shrinkVal).fraction}) = ${formatTapeFraction(centerMark).fraction} · Outer Marks = ±${formatTapeFraction(outerSpacing).fraction} (${spacingMult}×)`,
      fieldTip: `Always bend the ${centerAngle}° Center Mark FIRST on the bender's Rim Notch, then flip the conduit 180° and bend both ${outerAngle}° outer marks on the Arrow.`,
    };
  }

  if (input.mode === 'saddle4') {
    const rawAngle = Number(input.angle ?? 30);
    const angleSpec = BEND_ANGLES[rawAngle] || BEND_ANGLES[30];
    const obstacleHeight = clamp(Number(input.offsetHeight ?? 4), 0.5, 18);
    const obstacleWidth = clamp(Number(input.obstacleWidth ?? 8), 2, 48);
    const obstacleDist = clamp(Number(input.obstacleDist ?? 24), 8, 100);
    const distBetween = obstacleHeight * angleSpec.multiplier;
    const shrinkVal = obstacleHeight * angleSpec.shrinkPerInch;
    const mark2 = obstacleDist + shrinkVal;
    const mark1 = Math.max(2, mark2 - distBetween);
    const mark3 = mark2 + obstacleWidth;
    const mark4 = mark3 + distBetween;
    const totalBendDegrees = angleSpec.degrees * 4;
    const cumulativeDegrees = priorDegrees + totalBendDegrees;

    return {
      mode: 'saddle4',
      conduitType,
      size,
      angleUsed: angleSpec.degrees,
      multiplier: angleSpec.multiplier,
      distanceBetweenBends: formatTapeFraction(distBetween),
      shrinkage: formatTapeFraction(shrinkVal),
      deduct: formatTapeFraction(deductVal),
      gain: formatTapeFraction(gainVal),
      marks: [
        {
          id: 'M1',
          label: `Start Rise (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark1),
          benderPoint: 'Front Arrow',
        },
        {
          id: 'M2',
          label: `Obstacle Lead Edge (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark2),
          benderPoint: 'Front Arrow (180° Flip)',
        },
        {
          id: 'M3',
          label: `Obstacle Trail Edge (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark3),
          benderPoint: 'Front Arrow (Same Plane)',
        },
        {
          id: 'M4',
          label: `Return Flat (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark4),
          benderPoint: 'Front Arrow (180° Flip)',
        },
      ],
      totalBendDegrees,
      cumulativeDegrees,
      necCompliant: cumulativeDegrees <= 360,
      necNote:
        cumulativeDegrees <= 360
          ? `NEC Compliant (${cumulativeDegrees}° / 360° max — ${360 - cumulativeDegrees}° remaining in run)`
          : `EXCEEDS NEC 360° LIMIT (${cumulativeDegrees}°) — Use 22.5° or add pull box`,
      formulaSummary: `Two back-to-back ${angleSpec.label} offsets (${formatTapeFraction(distBetween).fraction} spacing) separated by ${obstacleWidth}" obstacle width (+${formatTapeFraction(shrinkVal).fraction} shrink)`,
      fieldTip: `Keep all four ${angleSpec.label} bends strictly in one plane using a no-dog level clamped to the conduit end so the saddle sits flat on the wall.`,
    };
  }

  if (input.mode === 'rolling') {
    const rawAngle = Number(input.angle ?? 30);
    const angleSpec = BEND_ANGLES[rawAngle] || BEND_ANGLES[30];
    const rise = clamp(Number(input.rise ?? 4), 0.5, 36);
    const roll = clamp(Number(input.roll ?? 6), 0.5, 36);
    const obstacleDist = clamp(Number(input.obstacleDist ?? 18), 4, 110);
    const trueOffsetVal = Math.hypot(rise, roll);
    const distBetween = trueOffsetVal * angleSpec.multiplier;
    const shrinkVal = trueOffsetVal * angleSpec.shrinkPerInch;
    const mark2 = obstacleDist + shrinkVal;
    const mark1 = Math.max(2, mark2 - distBetween);
    const totalBendDegrees = angleSpec.degrees * 2;
    const cumulativeDegrees = priorDegrees + totalBendDegrees;

    return {
      mode: 'rolling',
      conduitType,
      size,
      angleUsed: angleSpec.degrees,
      multiplier: angleSpec.multiplier,
      distanceBetweenBends: formatTapeFraction(distBetween),
      shrinkage: formatTapeFraction(shrinkVal),
      deduct: formatTapeFraction(deductVal),
      gain: formatTapeFraction(gainVal),
      trueOffset: formatTapeFraction(trueOffsetVal),
      marks: [
        {
          id: 'M1',
          label: `First Bend (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark1),
          benderPoint: 'Front Arrow',
        },
        {
          id: 'M2',
          label: `Second Bend (${angleSpec.label})`,
          angleDeg: angleSpec.degrees,
          measure: formatTapeFraction(mark2),
          benderPoint: 'Front Arrow (180° Flip)',
        },
      ],
      totalBendDegrees,
      cumulativeDegrees,
      necCompliant: cumulativeDegrees <= 360,
      necNote:
        cumulativeDegrees <= 360
          ? `NEC Compliant (${cumulativeDegrees}° / 360° max per NEC 358.26)`
          : `EXCEEDS NEC 360° LIMIT (${cumulativeDegrees}°) — Add pull box`,
      formulaSummary: `True Offset = √(${rise}² + ${roll}²) = ${formatTapeFraction(trueOffsetVal).fraction} × ${angleSpec.multiplier} = ${formatTapeFraction(distBetween).fraction} between bends`,
      fieldTip: `Bend the rolling offset exactly like a standard ${formatTapeFraction(trueOffsetVal).fraction} offset, then roll the conduit in the air until it aligns with both the ${rise}" rise and ${roll}" horizontal roll.`,
    };
  }

  // Default: standard offset bend
  const rawAngle = Number(input.angle ?? 30);
  const angleSpec = BEND_ANGLES[rawAngle] || BEND_ANGLES[30];
  const offsetHeight = clamp(Number(input.offsetHeight ?? 6), 0.5, 36);
  const obstacleDist = clamp(Number(input.obstacleDist ?? 20), 4, 110);
  const distBetween = offsetHeight * angleSpec.multiplier;
  const shrinkVal = offsetHeight * angleSpec.shrinkPerInch;
  const mark2 = obstacleDist + shrinkVal;
  const mark1 = Math.max(2, mark2 - distBetween);
  const totalBendDegrees = angleSpec.degrees * 2;
  const cumulativeDegrees = priorDegrees + totalBendDegrees;

  return {
    mode: 'offset',
    conduitType,
    size,
    angleUsed: angleSpec.degrees,
    multiplier: angleSpec.multiplier,
    distanceBetweenBends: formatTapeFraction(distBetween),
    shrinkage: formatTapeFraction(shrinkVal),
    deduct: formatTapeFraction(deductVal),
    gain: formatTapeFraction(gainVal),
    marks: [
      {
        id: 'M1',
        label: `First Bend (${angleSpec.label})`,
        angleDeg: angleSpec.degrees,
        measure: formatTapeFraction(mark1),
        benderPoint: 'Front Arrow',
      },
      {
        id: 'M2',
        label: `Second Bend (${angleSpec.label})`,
        angleDeg: angleSpec.degrees,
        measure: formatTapeFraction(mark2),
        benderPoint: 'Front Arrow (180° Flip)',
      },
    ],
    totalBendDegrees,
    cumulativeDegrees,
    necCompliant: cumulativeDegrees <= 360,
    necNote:
      cumulativeDegrees <= 360
        ? `NEC Compliant (${cumulativeDegrees}° / 360° max between pull points)`
        : `EXCEEDS NEC 360° LIMIT (${cumulativeDegrees}°) — Add pull box`,
    formulaSummary: `Distance = ${offsetHeight}" × ${angleSpec.multiplier} = ${formatTapeFraction(distBetween).fraction} · Shrink = ${offsetHeight}" × ${angleSpec.shrinkFractionLabel} = ${formatTapeFraction(shrinkVal).fraction}`,
    fieldTip: `Mark M1 (${formatTapeFraction(mark1).fraction}) and M2 (${formatTapeFraction(mark2).fraction}) all the way around the ${size.label} ${conduitType} pipe, bend M1 to ${angleSpec.label}, then rotate 180° in-plane for M2.`,
  };
}
