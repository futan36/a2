export type RoundingMode = 'none' | '1000' | '5000';

export interface CalculatorState {
  players: number;
  courtFee: number;
  tubePrice: number;
  shuttlesPerTube: number;
  shuttlesUsed: number;
  extraFee: number;
  rounding: RoundingMode;
}

export interface CalculationResult {
  pricePerShuttle: number;
  shuttleCostTotal: number;
  totalCostRaw: number;
  courtFeePerPerson: number;
  shuttleCostPerPerson: number;
  extraFeePerPerson: number;
  perPersonRaw: number;
  perPersonFinal: number;
  roundingDiffTotal: number;
  tubesEquivalent: number;
}
