import React from 'react';
import type { CalculationResult, CalculatorState } from '../types/session';
import { calculateSession, formatShuttleCount, formatVND } from '../utils/calculations';
import { CourtIcon, FormulaIcon } from './BadmintonIcons';

interface ComparisonSectionProps {
  form: CalculatorState;
  calc: CalculationResult;
  onSelectPlayers: (players: number) => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  form,
  calc,
  onSelectPlayers,
}) => {
  const start = Math.max(1, form.players - 2);
  const playerCounts = Array.from({ length: 5 }, (_, idx) => start + idx);

  return (
    <section id="so-sanh" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Quick player comparison */}
        <div className="lg:col-span-7">
          <div className="mb-4">
            <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#111D18] sm:text-xl dark:text-[#EFF5F2]">
              <CourtIcon className="h-6 w-6 shrink-0" />
              So sánh nhanh theo số người
            </h2>
            <p className="mt-1 text-sm text-[#52635B] dark:text-[#9CB0A6]">
              Chọn một dòng để áp dụng nhanh số người chơi vào bảng tính.
            </p>
          </div>

          {/* Mobile stacked list: all details immediately visible without horizontal scrolling */}
          <div className="divide-y divide-[#DCE3DF] overflow-hidden rounded-xl border border-[#DCE3DF] bg-white sm:hidden dark:divide-[#24352E] dark:border-[#24352E] dark:bg-[#14201B]">
            {playerCounts.map((count) => {
              const row = calculateSession({ ...form, players: count });
              const active = count === form.players;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => onSelectPlayers(count)}
                  className={`flex w-full flex-col gap-2 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#146C43] dark:focus-visible:ring-[#22A06B] ${
                    active
                      ? 'bg-[#E9F3EE] dark:bg-[#183326]'
                      : 'hover:bg-[#F6F8F7] dark:hover:bg-[#1A2923]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        active
                          ? 'text-[#0B462B] dark:text-[#6EE7B7]'
                          : 'text-[#111D18] dark:text-[#EFF5F2]'
                      }`}
                    >
                      {count} người
                      {active && (
                        <span className="ml-2 font-sans text-xs font-medium text-[#146C43] dark:text-[#4ADE80]">
                          Đang chọn
                        </span>
                      )}
                    </span>
                    <span
                      className={`font-mono text-base font-semibold tabular-nums ${
                        active
                          ? 'text-[#0B462B] dark:text-[#6EE7B7]'
                          : 'text-[#111D18] dark:text-[#EFF5F2]'
                      }`}
                    >
                      {formatVND(row.perPersonFinal)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#52635B] dark:text-[#9CB0A6]">
                    <span>
                      Sân:{' '}
                      <strong className="font-mono font-medium text-[#33433C] tabular-nums dark:text-[#D1E0D8]">
                        {formatVND(row.courtFeePerPerson)}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Cầu:{' '}
                      <strong className="font-mono font-medium text-[#33433C] tabular-nums dark:text-[#D1E0D8]">
                        {formatVND(row.shuttleCostPerPerson)}
                      </strong>
                    </span>
                    {form.extraFee > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          Khác:{' '}
                          <strong className="font-mono font-medium text-[#33433C] tabular-nums dark:text-[#D1E0D8]">
                            {formatVND(row.extraFeePerPerson)}
                          </strong>
                        </span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tablet & Desktop full table */}
          <div className="hidden overflow-hidden rounded-xl border border-[#DCE3DF] bg-white sm:block dark:border-[#24352E] dark:bg-[#14201B]">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE3DF] bg-[#F6F8F7] text-left text-xs font-medium text-[#52635B] dark:border-[#24352E] dark:bg-[#1B2A24] dark:text-[#9CB0A6]">
                  <th className="px-4 py-3">Số người</th>
                  <th className="px-4 py-3 text-right">Tiền sân / người</th>
                  <th className="px-4 py-3 text-right">Tiền cầu / người</th>
                  {form.extraFee > 0 && (
                    <th className="px-4 py-3 text-right">Khác / người</th>
                  )}
                  <th className="px-4 py-3 text-right">Tổng / người</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF3F1] dark:divide-[#203029]">
                {playerCounts.map((count) => {
                  const row = calculateSession({ ...form, players: count });
                  const active = count === form.players;
                  return (
                    <tr
                      key={count}
                      onClick={() => onSelectPlayers(count)}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#E9F3EE]/80 font-medium text-[#0B462B] dark:bg-[#183326] dark:text-[#6EE7B7]'
                          : 'text-[#111D18] hover:bg-[#F6F8F7] dark:text-[#EFF5F2] dark:hover:bg-[#1A2923]'
                      }`}
                    >
                      <td className="px-4 py-3 font-mono tabular-nums whitespace-nowrap">
                        {count} người
                        {active && (
                          <span className="ml-2 font-sans text-xs font-normal text-[#146C43] dark:text-[#4ADE80]">
                            Đang chọn
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-[#52635B] dark:text-[#9CB0A6]">
                        {formatVND(row.courtFeePerPerson)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-[#52635B] dark:text-[#9CB0A6]">
                        {formatVND(row.shuttleCostPerPerson)}
                      </td>
                      {form.extraFee > 0 && (
                        <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-[#52635B] dark:text-[#9CB0A6]">
                          {formatVND(row.extraFeePerPerson)}
                        </td>
                      )}
                      <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap">
                        {formatVND(row.perPersonFinal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Formula Breakdown */}
        <div id="cong-thuc" className="scroll-mt-20 lg:col-span-5">
          <div className="mb-4">
            <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#111D18] sm:text-xl dark:text-[#EFF5F2]">
              <FormulaIcon className="h-6 w-6 shrink-0" />
              Cách tính chi tiết
            </h2>
            <p className="mt-1 text-sm text-[#52635B] dark:text-[#9CB0A6]">
              Áp dụng công thức chia đều theo đúng số trái cầu đã dùng.
            </p>
          </div>

          <dl className="divide-y divide-[#DCE3DF] rounded-xl border border-[#DCE3DF] bg-white px-5 text-sm dark:divide-[#24352E] dark:border-[#24352E] dark:bg-[#14201B]">
            <div className="py-4">
              <dt className="text-xs font-medium text-[#52635B] dark:text-[#9CB0A6]">
                01. Giá 1 trái cầu
              </dt>
              <dd className="mt-1 font-mono text-[13px] leading-relaxed text-[#111D18] tabular-nums dark:text-[#EFF5F2]">
                {formatVND(form.tubePrice)} ÷ {form.shuttlesPerTube} trái ={' '}
                <strong>{formatVND(calc.pricePerShuttle)}/trái</strong>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-medium text-[#52635B] dark:text-[#9CB0A6]">
                02. Tổng tiền cầu đã đánh
              </dt>
              <dd className="mt-1 font-mono text-[13px] leading-relaxed text-[#111D18] tabular-nums dark:text-[#EFF5F2]">
                {formatShuttleCount(form.shuttlesUsed)} trái ×{' '}
                {formatVND(calc.pricePerShuttle)} ={' '}
                <strong>{formatVND(calc.shuttleCostTotal)}</strong>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-medium text-[#52635B] dark:text-[#9CB0A6]">
                03. Tổng chi phí chia đều
              </dt>
              <dd className="mt-1 font-mono text-[13px] leading-relaxed text-[#111D18] tabular-nums dark:text-[#EFF5F2]">
                ({formatVND(form.courtFee)} + {formatVND(calc.shuttleCostTotal)}
                {form.extraFee > 0 ? ` + ${formatVND(form.extraFee)}` : ''}) ÷{' '}
                {form.players} người ={' '}
                <strong>{formatVND(calc.perPersonFinal)}/người</strong>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
