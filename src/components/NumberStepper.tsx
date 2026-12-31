import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface NumberStepperProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
  labelIcon?: React.ReactNode;
}

export const NumberStepper: React.FC<NumberStepperProps> = ({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  unit,
  hint,
  labelIcon,
}) => {
  const clamp = (next: number) => {
    const rounded = Math.round(next * 10) / 10;
    return Math.min(max, Math.max(min, rounded));
  };

  const handleDecrement = () => {
    onChange(clamp(value - step));
  };

  const handleIncrement = () => {
    onChange(clamp(value + step));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(',', '.');
    if (raw === '') {
      onChange(min);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      onChange(clamp(parsed));
    }
  };

  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
        <label
          htmlFor={id}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111D18] whitespace-nowrap dark:text-[#EFF5F2]"
        >
          {labelIcon}
          {label}
        </label>
        {hint && (
          <span className="text-xs text-[#52635B] whitespace-nowrap dark:text-[#9CB0A6]">
            {hint}
          </span>
        )}
      </div>

      <div className="flex h-12 items-stretch overflow-hidden rounded-lg border border-[#DCE3DF] bg-white transition-colors hover:border-[#B8C4BE] focus-within:border-[#146C43] focus-within:ring-2 focus-within:ring-[#146C43]/15 dark:border-[#2C4037] dark:bg-[#0F1814] dark:hover:border-[#3D574B] dark:focus-within:border-[#22A06B] dark:focus-within:ring-[#22A06B]/20">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label={`Giảm ${label.toLowerCase()}`}
          className="flex w-10 shrink-0 items-center justify-center border-r border-[#EFF3F1] text-[#33433C] transition-colors hover:bg-[#EFF3F1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:bg-[#E9F3EE] focus-visible:outline-none sm:w-11 dark:border-[#203029] dark:text-[#C5D6CD] dark:hover:bg-[#1B2A24] dark:focus-visible:bg-[#22362D]"
        >
          <Minus className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-1.5">
          <input
            id={id}
            type="number"
            inputMode={step < 1 ? 'decimal' : 'numeric'}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleInputChange}
            className="h-full w-full min-w-[3.25rem] bg-transparent text-center font-mono text-base font-semibold text-[#111D18] tabular-nums focus:outline-none dark:text-[#EFF5F2]"
          />
          {unit && (
            <span className="pointer-events-none shrink-0 text-xs text-[#52635B] dark:text-[#9CB0A6]">
              {unit}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          aria-label={`Tăng ${label.toLowerCase()}`}
          className="flex w-10 shrink-0 items-center justify-center border-l border-[#EFF3F1] text-[#33433C] transition-colors hover:bg-[#EFF3F1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:bg-[#E9F3EE] focus-visible:outline-none sm:w-11 dark:border-[#203029] dark:text-[#C5D6CD] dark:hover:bg-[#1B2A24] dark:focus-visible:bg-[#22362D]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
