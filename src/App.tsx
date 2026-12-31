import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { CalculatorSection } from './components/CalculatorSection';
import { ComparisonSection } from './components/ComparisonSection';
import type { CalculatorState } from './types/session';
import {
  buildShareMessage,
  calculateSession,
  DEFAULT_CALCULATOR_STATE,
} from './utils/calculations';

const THEME_KEY = 'chiacau_theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [form, setForm] = useState<CalculatorState>(DEFAULT_CALCULATOR_STATE);
  const [headerCopied, setHeaderCopied] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  const calc = useMemo(() => calculateSession(form), [form]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleChange = (patch: Partial<CalculatorState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setForm(DEFAULT_CALCULATOR_STATE);
  };

  const handleHeaderCopy = async () => {
    const text = buildShareMessage(form, calc);
    try {
      await navigator.clipboard.writeText(text);
      setHeaderCopied(true);
      window.setTimeout(() => setHeaderCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setHeaderCopied(true);
      window.setTimeout(() => setHeaderCopied(false), 2000);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8F7] text-[#111D18] transition-colors duration-150 dark:bg-[#0C1411] dark:text-[#EFF5F2]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DCE3DF] bg-white/95 backdrop-blur-sm dark:border-[#24352E] dark:bg-[#14201B]/95">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
          <a
            href="#may-tinh"
            className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#111D18] whitespace-nowrap shrink-0 dark:text-[#EFF5F2]"
          >
            <img
              src="/assets/chiacau-sticker.png"
              alt="Sticker BOTMINTON"
              className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_1px_2.5px_rgba(17,29,24,0.28)] dark:drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
            />
            <span>BOTMINTON</span>
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-6 text-sm font-medium text-[#52635B] md:flex dark:text-[#9CB0A6]"
          >
            <a
              href="#may-tinh"
              className="underline-offset-8 transition-colors hover:text-[#111D18] hover:underline whitespace-nowrap shrink-0 dark:hover:text-[#EFF5F2]"
            >
              Máy tính
            </a>
            <a
              href="#so-sanh"
              className="underline-offset-8 transition-colors hover:text-[#111D18] hover:underline whitespace-nowrap shrink-0 dark:hover:text-[#EFF5F2]"
            >
              So sánh người
            </a>
            <a
              href="#cong-thuc"
              className="underline-offset-8 transition-colors hover:text-[#111D18] hover:underline whitespace-nowrap shrink-0 dark:hover:text-[#EFF5F2]"
            >
              Cách tính
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3DF] bg-[#F6F8F7] text-[#33433C] transition-colors hover:bg-[#E9F0EC] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C43] dark:border-[#2C4037] dark:bg-[#1B2A24] dark:text-[#DCEAE3] dark:hover:bg-[#243830] dark:focus-visible:ring-[#22A06B]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleHeaderCopy}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#146C43] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F5535] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C43] focus-visible:ring-offset-2 dark:bg-[#22A06B] dark:text-[#061A11] dark:hover:bg-[#2EBA7E] dark:focus-visible:ring-[#22A06B] dark:focus-visible:ring-offset-[#14201B]"
            >
              {headerCopied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {headerCopied ? 'Đã sao chép' : 'Chép kết quả'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <CalculatorSection
            form={form}
            calc={calc}
            onChange={handleChange}
            onReset={handleReset}
          />

          <hr className="border-[#DCE3DF] dark:border-[#24352E]" />

          <ComparisonSection
            form={form}
            calc={calc}
            onSelectPlayers={(players) => handleChange({ players })}
          />
        </div>
      </main>

      {/* Footer matching user specification */}
      <footer className="border-t border-[#DCE3DF] bg-white dark:border-[#24352E] dark:bg-[#14201B]">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium text-[#33433C] sm:text-sm dark:text-[#B8CCC2]">
            © 2026 Cao Tử Đông. All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
