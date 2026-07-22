/**
 * Scuba Diving NDL & Nitrox Physics Calculations
 */

export interface NdlResult {
  depthMeters: number;
  pressureBar: number;
  pressureAtm: number;
  airNdlMinutes: number;
  ean32NdlMinutes: number;
  ean36NdlMinutes: number;
  safetyStopRequired: boolean;
  maxOperatingDepthBar14: number; // MOD at PpO2 = 1.4
  maxOperatingDepthBar16: number; // MOD at PpO2 = 1.6
  warningMessage?: string;
}

// Standard PADI/Bühlmann Air NDL table lookup (Meters -> NDL minutes)
const AIR_NDL_TABLE: [number, number][] = [
  [10, 219],
  [12, 147],
  [14, 98],
  [16, 72],
  [18, 56],
  [20, 45],
  [22, 37],
  [24, 29],
  [27, 21],
  [30, 20],
  [33, 14],
  [36, 12],
  [40, 9],
  [45, 6],
  [50, 4]
];

export function getAirNdlMinutes(depthMeters: number): number {
  if (depthMeters <= 10) return 219;
  if (depthMeters > 50) return 0;

  for (let i = 0; i < AIR_NDL_TABLE.length - 1; i++) {
    const [d1, ndl1] = AIR_NDL_TABLE[i];
    const [d2, ndl2] = AIR_NDL_TABLE[i + 1];

    if (depthMeters >= d1 && depthMeters <= d2) {
      // Linear interpolation or conservative lower estimate
      const ratio = (depthMeters - d1) / (d2 - d1);
      return Math.round(ndl1 - ratio * (ndl1 - ndl2));
    }
  }
  return 0;
}

/**
 * Calculate Equivalent Air Depth (EAD) for Nitrox mixtures
 * EAD = [((1 - Fraction O2) * (Depth + 10)) / 0.79] - 10
 */
export function calculateEAD(depthMeters: number, o2Fraction: number): number {
  if (o2Fraction <= 0.21) return depthMeters;
  const ead = (((1 - o2Fraction) * (depthMeters + 10)) / 0.79) - 10;
  return Math.max(0, Math.round(ead * 10) / 10);
}

/**
 * Calculate Maximum Operating Depth (MOD) in meters for a given O2 %
 */
export function calculateMOD(o2Fraction: number, maxPpO2: number = 1.4): number {
  if (o2Fraction <= 0) return 0;
  const mod = 10 * (maxPpO2 / o2Fraction - 1);
  return Math.max(0, Math.round(mod * 10) / 10);
}

/**
 * Calculate Surface Air Consumption (SAC) rate in Bar/min or Liters/min
 */
export function calculateSAC(
  startPressureBar: number,
  endPressureBar: number,
  bottomTimeMin: number,
  avgDepthMeters: number,
  tankVolumeLiters: number = 12
): { sacBarPerMin: number; sacLitersPerMin: number } {
  if (bottomTimeMin <= 0 || avgDepthMeters < 0) return { sacBarPerMin: 0, sacLitersPerMin: 0 };

  const ambientPressureBar = 1 + avgDepthMeters / 10;
  const barUsed = Math.max(0, startPressureBar - endPressureBar);

  const sacBarPerMin = barUsed / (bottomTimeMin * ambientPressureBar);
  const sacLitersPerMin = sacBarPerMin * tankVolumeLiters;

  return {
    sacBarPerMin: Math.round(sacBarPerMin * 100) / 100,
    sacLitersPerMin: Math.round(sacLitersPerMin * 10) / 10
  };
}

/**
 * Comprehensive NDL summary for a target depth
 */
export function calculateNdlSummary(depthMeters: number, currentGasO2: number = 0.21): NdlResult {
  const pressureBar = 1 + depthMeters / 10;
  const airNdl = getAirNdlMinutes(depthMeters);

  // EAD for EAN32 and EAN36
  const ead32 = calculateEAD(depthMeters, 0.32);
  const ean32Ndl = getAirNdlMinutes(ead32);

  const ead36 = calculateEAD(depthMeters, 0.36);
  const ean36Ndl = getAirNdlMinutes(ead36);

  const mod14 = calculateMOD(currentGasO2, 1.4);
  const mod16 = calculateMOD(currentGasO2, 1.6);

  let warningMessage: string | undefined;

  if (depthMeters > 40) {
    warningMessage = 'Depth exceeds 40m recreational limit! Technical diving certification required.';
  } else if (depthMeters > mod14) {
    warningMessage = `Depth exceeds Maximum Operating Depth (${mod14}m) for ${Math.round(currentGasO2 * 100)}% O2 at 1.4 PpO2! Risk of Oxygen Toxicity.`;
  } else if (depthMeters >= 30) {
    warningMessage = 'Deep dive! Increased nitrogen narcosis risk and faster gas consumption.';
  }

  return {
    depthMeters,
    pressureBar: Math.round(pressureBar * 100) / 100,
    pressureAtm: Math.round(pressureBar * 100) / 100,
    airNdlMinutes: airNdl,
    ean32NdlMinutes: ean32Ndl,
    ean36NdlMinutes: ean36Ndl,
    safetyStopRequired: depthMeters >= 10,
    maxOperatingDepthBar14: mod14,
    maxOperatingDepthBar16: mod16,
    warningMessage
  };
}
