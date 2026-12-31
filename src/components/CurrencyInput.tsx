import React from 'react';
import { formatNumberVN, parseVNDInput } from '../utils/calculations';

interface CurrencyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
  presets?: number[];
  placeholder?: string;
  labelIcon?: React.ReactNode;
}

export const CurrencyInput: React.FC<CurrencyInputProps> = ({
  id,
  label,
  value,
  onChange,
  hint,
  presets,
  placeholder = '0',
  labelIcon,
}) => {
  const displayValue = formatNumberVN(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseVNDInput(e.target.value));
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

      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-[#DCE3DF] bg-white pl-3.5 pr-10 text-right font-mono text-base font-medium text-[#111D18] tabular-nums transition-colors placeholder:text-[#8A9A92] hover:border-[#B8C4BE] focus:border-[#146C43] focus:outline-none focus:ring-2 focus:ring-[#146C43]/15 dark:border-[#2C4037] dark:bg-[#0F1814] dark:text-[#EFF5F2] dark:placeholder:text-[#5F756A] dark:hover:border-[#3D574B] dark:focus:border-[#22A06B] dark:focus:ring-[#22A06B]/20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-[#52635B] dark:text-[#9CB0A6]"
        >
          đ
        </span>
      </div>

      {presets && presets.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {presets.map((preset) => {
            const active = value === preset;
            const shortLabel = `${(preset / 1000).toLocaleString('vi-VN')}k`;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onChange(preset)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C43] dark:focus-visible:ring-[#22A06B] ${
                  active
                    ? 'bg-[#146C43] text-white dark:bg-[#22A06B] dark:text-[#061A11] dark:font-semibold'
                    : 'bg-[#EFF3F1] text-[#33433C] hover:bg-[#E1E8E4] dark:bg-[#1B2A24] dark:text-[#C5D6CD] dark:hover:bg-[#243830]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
