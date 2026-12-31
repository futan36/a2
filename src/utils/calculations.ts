import type { CalculationResult, CalculatorState, RoundingMode } from '../types/session';

export const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  players: 4,
  courtFee: 200000,
  tubePrice: 240000,
  shuttlesPerTube: 12,
  shuttlesUsed: 4,
  extraFee: 0,
  rounding: '1000',
};

export function formatVND(amount: number): string {
  if (!Number.isFinite(amount)) return '0 đ';
  const rounded = Math.round(amount);
  return `${rounded.toLocaleString('vi-VN')} đ`;
}

export function formatNumberVN(amount: number): string {
  if (!Number.isFinite(amount) || amount === 0) return '';
  return Math.round(amount).toLocaleString('vi-VN');
}

export function parseVNDInput(raw: string): number {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return 0;
  const parsed = Number.parseInt(digits, 10);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(parsed, 1_000_000_000);
}

export function applyRounding(value: number, mode: RoundingMode): number {
  if (value <= 0) return 0;
  if (mode === '1000') return Math.ceil(value / 1000) * 1000;
  if (mode === '5000') return Math.ceil(value / 5000) * 5000;
  return Math.round(value);
}

export function calculateSession(form: CalculatorState): CalculationResult {
  const players = Math.max(1, Math.floor(Number.isFinite(form.players) ? form.players : 1));
  const shuttlesPerTube = Math.max(
    1,
    Math.floor(Number.isFinite(form.shuttlesPerTube) ? form.shuttlesPerTube : 12)
  );
  const shuttlesUsed = Math.max(0, Number.isFinite(form.shuttlesUsed) ? form.shuttlesUsed : 0);
  const courtFee = Math.max(0, Number.isFinite(form.courtFee) ? form.courtFee : 0);
  const tubePrice = Math.max(0, Number.isFinite(form.tubePrice) ? form.tubePrice : 0);
  const extraFee = Math.max(0, Number.isFinite(form.extraFee) ? form.extraFee : 0);

  const pricePerShuttle = tubePrice / shuttlesPerTube;
  const shuttleCostTotal = pricePerShuttle * shuttlesUsed;
  const totalCostRaw = courtFee + shuttleCostTotal + extraFee;

  const courtFeePerPerson = courtFee / players;
  const shuttleCostPerPerson = shuttleCostTotal / players;
  const extraFeePerPerson = extraFee / players;
  const perPersonRaw = totalCostRaw / players;
  const perPersonFinal = applyRounding(perPersonRaw, form.rounding);
  const roundingDiffTotal = perPersonFinal * players - totalCostRaw;
  const tubesEquivalent = shuttlesUsed / shuttlesPerTube;

  return {
    pricePerShuttle,
    shuttleCostTotal,
    totalCostRaw,
    courtFeePerPerson,
    shuttleCostPerPerson,
    extraFeePerPerson,
    perPersonRaw,
    perPersonFinal,
    roundingDiffTotal,
    tubesEquivalent,
  };
}

export function formatShuttleCount(count: number): string {
  if (Number.isInteger(count)) return String(count);
  return count.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
}

export function buildShareMessage(
  form: CalculatorState,
  calc: CalculationResult
): string {
  const lines: string[] = [
    'Chia tiền cầu lông',
    `• Số người chơi: ${form.players} người`,
    `• Tiền sân: ${formatVND(form.courtFee)} (${formatVND(calc.courtFeePerPerson)}/người)`,
    `• Tiền cầu: ${formatShuttleCount(form.shuttlesUsed)} trái × ${formatVND(calc.pricePerShuttle)}/trái = ${formatVND(calc.shuttleCostTotal)} (${formatVND(calc.shuttleCostPerPerson)}/người)`,
    `  (Giá ống cầu: ${formatVND(form.tubePrice)} / ${form.shuttlesPerTube} trái)`,
  ];

  if (form.extraFee > 0) {
    lines.push(
      `• Chi phí khác: ${formatVND(form.extraFee)} (${formatVND(calc.extraFeePerPerson)}/người)`
    );
  }

  lines.push(`• Tổng chi phí: ${formatVND(calc.totalCostRaw)}`);
  lines.push(`=> Mỗi người đóng: ${formatVND(calc.perPersonFinal)}`);

  if (form.rounding !== 'none' && Math.abs(calc.roundingDiffTotal) >= 1) {
    lines.push(
      `   (Đã làm tròn lên ${form.rounding === '1000' ? '1.000đ' : '5.000đ'}, dư ${formatVND(calc.roundingDiffTotal)})`
    );
  }

  return lines.join('\n');
}
