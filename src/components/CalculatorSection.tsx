import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, RotateCcw } from 'lucide-react';
import type { CalculationResult, CalculatorState, RoundingMode } from '../types/session';
import {
  buildShareMessage,
  formatShuttleCount,
  formatVND,
} from '../utils/calculations';
import { CurrencyInput } from './CurrencyInput';
import { NumberStepper } from './NumberStepper';
import {
  FlatShuttleIcon,
  MoneyAndShuttleIcon,
  MoneyIcon,
  PlayersAndMoneyIcon,
  PlayersIcon,
  TubeAndShuttleIcon,
  TubeIcon,
  WalletIcon,
} from './BadmintonIcons';

interface CalculatorSectionProps {
  form: CalculatorState;
  calc: CalculationResult;
  onChange: (patch: Partial<CalculatorState>) => void;
  onReset: () => void;
}

const ROUNDING_OPTIONS: { value: RoundingMode; label: string }[] = [
  { value: 'none', label: 'Chính xác' },
  { value: '1000', label: '1.000đ' },
  { value: '5000', label: '5.000đ' },
];

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  form,
  calc,
  onChange,
  onReset,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(form.extraFee > 0);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = buildShareMessage(form, calc);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const courtSharePct =
    calc.totalCostRaw > 0 ? Math.round((form.courtFee / calc.totalCostRaw) * 100) : 0;
  const shuttleSharePct =
    calc.totalCostRaw > 0
      ? Math.round((calc.shuttleCostTotal / calc.totalCostRaw) * 100)
      : 0;
  const extraSharePct =
    calc.totalCostRaw > 0 ? Math.max(0, 100 - courtSharePct - shuttleSharePct) : 0;

  return (
    <section id="may-tinh" className="scroll-mt-20">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-[#111D18] sm:text-2xl dark:text-[#EFF5F2]">
            <img
              src="/assets/smash-light.png"
              alt=""
              aria-hidden="true"
              className="h-10 w-auto shrink-0 object-contain dark:hidden"
            />
            <img
              src="/assets/smash-dark.png"
              alt=""
              aria-hidden="true"
              className="hidden h-10 w-auto shrink-0 object-contain dark:block"
            />
            Bảng tính chi phí
          </h1>
          <p className="mt-1 text-sm text-[#52635B] dark:text-[#9CB0A6]">
            Mọi thay đổi đều được tự động chia đều và cập nhật ngay lập tức.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE3DF] bg-white px-3.5 py-2 text-xs font-medium text-[#33433C] transition-colors hover:bg-[#EFF3F1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C43] dark:border-[#2C4037] dark:bg-[#14201B] dark:text-[#C5D6CD] dark:hover:bg-[#1B2A24] dark:focus-visible:ring-[#22A06B]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Đặt lại mặc định
        </button>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Input Form Surface */}
        <div className="flex flex-col justify-between rounded-xl border border-[#DCE3DF] bg-white p-5 sm:p-7 lg:col-span-7 dark:border-[#24352E] dark:bg-[#14201B]">
          <div className="space-y-6">
            {/* Players & Court fee */}
            <div>
              <h2 className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#111D18] dark:text-[#EFF5F2]">
                <PlayersAndMoneyIcon className="h-7 w-10 shrink-0" />
                Người chơi và tiền sân
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <NumberStepper
                  id="players-count"
                  label="Số người chơi"
                  labelIcon={<PlayersIcon className="h-5 w-5 shrink-0" />}
                  value={form.players}
                  onChange={(players) => onChange({ players })}
                  min={1}
                  max={40}
                  step={1}
                  hint="Người"
                />

                <CurrencyInput
                  id="court-fee"
                  label="Số tiền sân"
                  labelIcon={<MoneyIcon className="h-5 w-6 shrink-0" />}
                  value={form.courtFee}
                  onChange={(courtFee) => onChange({ courtFee })}
                  presets={[150000, 200000, 250000, 300000]}
                  placeholder="200.000"
                />
              </div>
            </div>

            <hr className="border-[#EFF3F1] dark:border-[#22322B]" />

            {/* Shuttlecock section */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-[#111D18] dark:text-[#EFF5F2]">
                  <MoneyAndShuttleIcon className="h-7 w-9 shrink-0" />
                  Tiền cầu lông
                </h2>
                <span className="text-xs text-[#52635B] dark:text-[#9CB0A6]">
                  Giá lẻ:{' '}
                  <strong className="font-mono font-semibold text-[#111D18] tabular-nums dark:text-[#EFF5F2]">
                    {formatVND(calc.pricePerShuttle)}/trái
                  </strong>
                </span>
              </div>

              <CurrencyInput
                id="tube-price"
                label="Tiền ống cầu đã mua"
                value={form.tubePrice}
                onChange={(tubePrice) => onChange({ tubePrice })}
                presets={[180000, 220000, 240000, 280000]}
                placeholder="240.000"
              />

              <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2">
                <NumberStepper
                  id="shuttles-used"
                  label="Số cầu đã đánh"
                  labelIcon={<FlatShuttleIcon className="h-5 w-5 shrink-0" />}
                  value={form.shuttlesUsed}
                  onChange={(shuttlesUsed) => onChange({ shuttlesUsed })}
                  min={0}
                  max={120}
                  step={1}
                />

                <NumberStepper
                  id="shuttles-per-tube"
                  label="Số trái / ống"
                  labelIcon={<TubeAndShuttleIcon className="h-5 w-5 shrink-0" />}
                  value={form.shuttlesPerTube}
                  onChange={(shuttlesPerTube) => onChange({ shuttlesPerTube })}
                  min={1}
                  max={24}
                  step={1}
                  hint="Thường 12"
                />
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-[#F6F8F7] px-3 py-2 text-xs leading-relaxed text-[#52635B] dark:bg-[#0F1814] dark:text-[#9CB0A6]">
                <TubeIcon className="h-6 w-6 shrink-0" />
                <p>
                  1 ống cầu thường có 12 trái. Buổi này dùng{' '}
                  <span className="font-mono font-medium text-[#111D18] tabular-nums dark:text-[#EFF5F2]">
                    {formatShuttleCount(form.shuttlesUsed)}/{form.shuttlesPerTube}
                  </span>{' '}
                  ống ({calc.tubesEquivalent.toFixed(2)} ống).
                </p>
              </div>
            </div>

            <hr className="border-[#EFF3F1] dark:border-[#22322B]" />

            {/* Rounding & Optional Extra Fee */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#111D18] dark:text-[#EFF5F2]">
                  Làm tròn tiền mỗi người
                </span>
                <div
                  role="group"
                  aria-label="Chế độ làm tròn tiền mỗi người"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#EFF3F1] p-1 dark:bg-[#0F1814]"
                >
                  {ROUNDING_OPTIONS.map((option) => {
                    const active = form.rounding === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange({ rounding: option.value })}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C43] dark:focus-visible:ring-[#22A06B] ${
                          active
                            ? 'bg-white text-[#111D18] shadow-sm dark:bg-[#22352D] dark:text-[#EFF5F2]'
                            : 'text-[#52635B] hover:text-[#111D18] dark:text-[#9CB0A6] dark:hover:text-[#EFF5F2]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#146C43] hover:text-[#0F5535] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline dark:text-[#4ADE80] dark:hover:text-[#6EE7B7]"
                >
                  {showAdvanced ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                  {showAdvanced
                    ? 'Ẩn chi phí khác'
                    : 'Thêm chi phí khác (nước uống, gửi xe...)'}
                </button>

                {showAdvanced && (
                  <div className="mt-3 w-full sm:max-w-xs">
                    <CurrencyInput
                      id="extra-fee"
                      label="Chi phí khác"
                      value={form.extraFee}
                      onChange={(extraFee) => onChange({ extraFee })}
                      presets={[20000, 40000, 60000]}
                      placeholder="0"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Result Summary */}
        <div className="flex flex-col justify-between rounded-xl border border-[#146C43]/25 bg-[#10291E] p-5 text-[#F2F7F4] sm:p-7 lg:col-span-5 dark:border-[#22A06B]/30 dark:bg-[#0E291D]">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#A8C4B6]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#DCEAE3]">
                <WalletIcon className="h-6 w-6 shrink-0" />
                Kết quả chia đều
              </span>
              <span className="font-mono tabular-nums">{form.players} người chơi</span>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-[#BBD3C6]">Mỗi người cần đóng</p>
              <p className="mt-1 font-mono text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white tabular-nums">
                {formatVND(calc.perPersonFinal)}
              </p>
              {form.rounding !== 'none' && Math.abs(calc.roundingDiffTotal) >= 1 && (
                <p className="mt-1.5 text-xs text-[#A8C4B6]">
                  Chưa làm tròn:{' '}
                  <span className="font-mono text-[#E2EFE8] tabular-nums">
                    {formatVND(calc.perPersonRaw)}
                  </span>{' '}
                  · Dư quỹ{' '}
                  <span className="font-mono text-[#E2EFE8] tabular-nums">
                    {formatVND(calc.roundingDiffTotal)}
                  </span>
                </p>
              )}
            </div>

            {/* Proportion Bar */}
            {calc.totalCostRaw > 0 && (
              <div className="mt-6">
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-[#4ADE80] transition-all duration-200"
                    style={{ width: `${courtSharePct}%` }}
                  />
                  <div
                    className="h-full bg-[#FBBF24] transition-all duration-200"
                    style={{ width: `${shuttleSharePct}%` }}
                  />
                  {extraSharePct > 0 && (
                    <div
                      className="h-full bg-[#94A3B8] transition-all duration-200"
                      style={{ width: `${extraSharePct}%` }}
                    />
                  )}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#BBD3C6]">
                  <span>Tiền sân {courtSharePct}%</span>
                  <span aria-hidden="true">·</span>
                  <span>Tiền cầu {shuttleSharePct}%</span>
                  {extraSharePct > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Khác {extraSharePct}%</span>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Breakdown rows */}
            <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 text-sm">
              <div className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 text-[#C8DCD2]">Tiền sân / người</dt>
                  <dd className="font-mono font-medium text-white tabular-nums whitespace-nowrap">
                    {formatVND(calc.courtFeePerPerson)}
                  </dd>
                </div>
                <p className="mt-0.5 text-right font-mono text-[11px] text-[#96B6A6] tabular-nums">
                  Tổng {formatVND(form.courtFee)}
                </p>
              </div>

              <div className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 text-[#C8DCD2]">Tiền cầu / người</dt>
                  <dd className="font-mono font-medium text-white tabular-nums whitespace-nowrap">
                    {formatVND(calc.shuttleCostPerPerson)}
                  </dd>
                </div>
                <p className="mt-0.5 text-right font-mono text-[11px] text-[#96B6A6] tabular-nums">
                  {formatShuttleCount(form.shuttlesUsed)} trái ×{' '}
                  {formatVND(calc.pricePerShuttle)} = {formatVND(calc.shuttleCostTotal)}
                </p>
              </div>

              {form.extraFee > 0 && (
                <div className="py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="shrink-0 text-[#C8DCD2]">Chi phí khác / người</dt>
                    <dd className="font-mono font-medium text-white tabular-nums whitespace-nowrap">
                      {formatVND(calc.extraFeePerPerson)}
                    </dd>
                  </div>
                  <p className="mt-0.5 text-right font-mono text-[11px] text-[#96B6A6] tabular-nums">
                    Tổng {formatVND(form.extraFee)}
                  </p>
                </div>
              )}

              <div className="flex items-baseline justify-between gap-4 pt-3.5">
                <dt className="font-medium text-white">Tổng chi phí buổi đánh</dt>
                <dd className="font-mono text-base font-semibold text-white tabular-nums whitespace-nowrap">
                  {formatVND(calc.totalCostRaw)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#22A06B] px-5 text-sm font-semibold text-[#061A11] transition-colors hover:bg-[#2EBA7E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Đã sao chép tin nhắn' : 'Chép kết quả gửi nhóm'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
