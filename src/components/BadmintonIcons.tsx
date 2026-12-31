import React from 'react';

interface IconProps {
  className?: string;
}

export const ShuttleIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Feathers */}
    <path
      d="M8.5 7.5L19.5 22L28 13.5L22.5 5.5C21.5 4.2 19.6 4.2 18.6 5.5L17 7.5L14 5.2C12.8 4.3 11.1 4.6 10.3 5.9L8.5 7.5Z"
      fill="#F8FAFC"
      stroke="#14532D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M13 7.5L21.5 19.5" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18.5 6.5L24.5 16.5" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
    {/* Decorative band */}
    <path
      d="M17.2 20.5L25 12.7L27.6 15.3L19.8 23.1L17.2 20.5Z"
      fill="#22A06B"
      stroke="#14532D"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Gold stripe */}
    <path d="M19.8 23.1L27.6 15.3" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    {/* Cork head */}
    <path
      d="M21 22.8C22.2 21.6 25.1 21 27.6 23.5C30.1 26 29.5 28.9 28.3 30.1C26.5 31.9 23.4 31.6 21.4 29.6C19.4 27.6 19.2 24.6 21 22.8Z"
      fill="#FDE68A"
      stroke="#14532D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Cute shine */}
    <circle cx="25.6" cy="24.6" r="1.1" fill="#FFFFFF" />
  </svg>
);

export const PlayersIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Back player body */}
    <path
      d="M20.5 27.5C20.5 23.4 23.2 20.8 26.8 20.8C29.4 20.8 31.5 22.4 32 25.4C32.2 26.5 31.3 27.5 30.1 27.5H20.5Z"
      fill="#FBBF24"
      stroke="#14532D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Back player head */}
    <circle
      cx="26"
      cy="14.2"
      r="4.5"
      fill="#FDE68A"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Front player body */}
    <path
      d="M4.5 29.5C4.5 23.9 8.2 20.5 13.5 20.5C18.8 20.5 22.5 23.9 22.5 29.5C22.5 30.4 21.8 31 20.9 31H6.1C5.2 31 4.5 30.4 4.5 29.5Z"
      fill="#22A06B"
      stroke="#14532D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Front player collar */}
    <path d="M11 21L13.5 24L16 21" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Front player head */}
    <circle
      cx="13.5"
      cy="12.5"
      r="5.5"
      fill="#FEF3C7"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Cute eyes & smile */}
    <circle cx="11.7" cy="12" r="0.85" fill="#14532D" />
    <circle cx="15.3" cy="12" r="0.85" fill="#14532D" />
    <path
      d="M11.6 14.3C12.2 15.1 14.8 15.1 15.4 14.3"
      stroke="#14532D"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const TubeIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Tube body */}
    <rect
      x="11"
      y="7"
      width="14"
      height="24"
      rx="3"
      fill="#E9F3EE"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Top cap */}
    <rect
      x="9.5"
      y="5"
      width="17"
      height="5"
      rx="2"
      fill="#22A06B"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Label band */}
    <rect
      x="11"
      y="14"
      width="14"
      height="10"
      fill="#FBBF24"
      stroke="#14532D"
      strokeWidth="1.6"
    />
    {/* 12 mark */}
    <text
      x="18"
      y="21.2"
      textAnchor="middle"
      fill="#14532D"
      fontSize="7"
      fontWeight="800"
      fontFamily="JetBrains Mono, monospace"
    >
      12
    </text>
  </svg>
);

export const WalletIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Coin peeking out */}
    <circle
      cx="22"
      cy="11.5"
      r="5.5"
      fill="#FBBF24"
      stroke="#14532D"
      strokeWidth="2"
    />
    <path d="M22 9V14" stroke="#14532D" strokeWidth="1.5" strokeLinecap="round" />
    {/* Wallet body */}
    <rect
      x="5"
      y="12"
      width="26"
      height="18"
      rx="4"
      fill="#34D399"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Wallet flap */}
    <path
      d="M22 18.5C22 17.1 23.1 16 24.5 16H31V26H24.5C23.1 26 22 24.9 22 23.5V18.5Z"
      fill="#E9F3EE"
      stroke="#14532D"
      strokeWidth="2"
    />
    <circle cx="26" cy="21" r="1.5" fill="#14532D" />
    {/* Stitch line */}
    <path
      d="M9 16H17"
      stroke="#14532D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="2 2.5"
    />
  </svg>
);

export const CourtIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect
      x="4"
      y="8"
      width="28"
      height="20"
      rx="3"
      fill="#22A06B"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Inner court lines */}
    <rect x="7.5" y="11.5" width="21" height="13" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M7.5 18H28.5" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" />
    {/* Center net */}
    <path d="M18 6V30" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="18" cy="6" r="1.6" fill="#FDE68A" stroke="#14532D" strokeWidth="1.4" />
    <circle cx="18" cy="30" r="1.6" fill="#FDE68A" stroke="#14532D" strokeWidth="1.4" />
  </svg>
);

export const FormulaIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Body */}
    <rect
      x="7"
      y="5"
      width="22"
      height="26"
      rx="4"
      fill="#FEF3C7"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Screen */}
    <rect
      x="10.5"
      y="8.5"
      width="15"
      height="7"
      rx="2"
      fill="#22A06B"
      stroke="#14532D"
      strokeWidth="1.7"
    />
    {/* Keys */}
    <circle cx="12.5" cy="20" r="1.7" fill="#14532D" />
    <circle cx="18" cy="20" r="1.7" fill="#14532D" />
    <circle cx="23.5" cy="20" r="1.7" fill="#F59E0B" />
    <circle cx="12.5" cy="25.5" r="1.7" fill="#14532D" />
    <circle cx="18" cy="25.5" r="1.7" fill="#14532D" />
    <circle cx="23.5" cy="25.5" r="1.7" fill="#22A06B" />
  </svg>
);

export const CalculatorBadgeIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Racket oval */}
    <ellipse
      cx="15"
      cy="14"
      rx="8"
      ry="10"
      transform="rotate(-35 15 14)"
      fill="#E9F3EE"
      stroke="#14532D"
      strokeWidth="2"
    />
    {/* Simple net strings */}
    <path d="M10.5 11.5L19.5 16.5" stroke="#22A06B" strokeWidth="1.2" />
    <path d="M13 8.5L21 13" stroke="#22A06B" strokeWidth="1.2" />
    <path d="M12.5 18.5L17.5 9.5" stroke="#22A06B" strokeWidth="1.2" />
    {/* Shaft & handle */}
    <path d="M20.5 21.8L25 27.5" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M23.5 25.5L28 31.2" stroke="#FBBF24" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M23.5 25.5L28 31.2" stroke="#14532D" strokeWidth="1.2" strokeLinecap="round" />
    {/* Little bouncing shuttle dot */}
    <circle cx="27" cy="11" r="3" fill="#FDE68A" stroke="#14532D" strokeWidth="1.7" />
  </svg>
);

export const FlatShuttleIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Subtle ground shadow matching the attached image */}
    <ellipse
      cx="32"
      cy="58"
      rx="20"
      ry="2.2"
      className="fill-[#146C43]/15 dark:fill-[#000000]/40"
    />

    {/* Shuttlecock tilted 45 deg clockwise to match the exact silhouette */}
    <g transform="translate(32 29) rotate(45) translate(-32 -29)">
      {/* Left feather lobe */}
      <path
        d="M20 20L10.5 41.5C8.9 45.2 10.6 49.5 14.3 51.1C18 52.7 22.3 51 23.9 47.3L31 20H20Z"
        className="fill-[#DCEAE3] stroke-[#146C43]/35 dark:fill-[#E6F1EC] dark:stroke-[#0C1411]/30"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Right feather lobe */}
      <path
        d="M44 20L53.5 41.5C55.1 45.2 53.4 49.5 49.7 51.1C46 52.7 41.7 51 40.1 47.3L33 20H44Z"
        className="fill-[#DCEAE3] stroke-[#146C43]/35 dark:fill-[#E6F1EC] dark:stroke-[#0C1411]/30"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Center feather lobe */}
      <path
        d="M26 20L24.2 46.2C24 50.6 27.5 54.3 32 54.3C36.5 54.3 40 50.6 39.8 46.2L38 20H26Z"
        className="fill-[#A7C4B7] stroke-[#146C43]/35 dark:fill-[#8EBDA8] dark:stroke-[#0C1411]/30"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Cork dome head */}
      <path
        d="M20 15.5C20 8.6 25.4 3.5 32 3.5C38.6 3.5 44 8.6 44 15.5V16.5H20V15.5Z"
        className="fill-[#F3F8F5] stroke-[#146C43]/35 dark:fill-[#F2F7F4] dark:stroke-[#0C1411]/30"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Signature collar band recolored to brand emerald */}
      <rect
        x="19.2"
        y="15.8"
        width="25.6"
        height="4.8"
        rx="1.2"
        className="fill-[#146C43] dark:fill-[#22A06B]"
      />
    </g>
  </svg>
);

export const TubeAndShuttleIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Subtle ground shadows under tube and shuttle */}
    <ellipse
      cx="22"
      cy="58.5"
      rx="10"
      ry="2"
      className="fill-[#146C43]/15 dark:fill-[#000000]/45"
    />
    <ellipse
      cx="44.5"
      cy="58.5"
      rx="10.5"
      ry="2"
      className="fill-[#146C43]/15 dark:fill-[#000000]/45"
    />

    {/* Tall vertical shuttlecock tube (logo-free, brand-recolored) */}
    <g>
      <rect
        x="14"
        y="7"
        width="16"
        height="50"
        rx="3"
        className="fill-[#EDF4F0] stroke-[#146C43]/50 dark:fill-[#DCEAE3] dark:stroke-[#0C1411]/35"
        strokeWidth="1.4"
      />
      {/* Left emerald vertical band inspired by original tube stripes */}
      <path
        d="M14 10C14 8.34 15.34 7 17 7H20V57H17C15.34 57 14 55.66 14 54V10Z"
        className="fill-[#146C43] dark:fill-[#22A06B]"
      />
      {/* Slim gold accent stripe replacing secondary brand stripe */}
      <rect
        x="20"
        y="7"
        width="2.8"
        height="50"
        className="fill-[#FBBF24]"
      />
      {/* Subtle geometric line marks (no text or logos) */}
      <line
        x1="25"
        y1="15"
        x2="27.5"
        y2="15"
        className="stroke-[#146C43]/40 dark:stroke-[#146C43]/55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="20"
        x2="27.5"
        y2="20"
        className="stroke-[#146C43]/40 dark:stroke-[#146C43]/55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Top lid cap ellipse */}
      <ellipse
        cx="22"
        cy="7.5"
        rx="8"
        ry="2.2"
        className="fill-[#146C43] stroke-[#0F5535] dark:fill-[#22A06B] dark:stroke-[#146C43]"
        strokeWidth="1.2"
      />
      {/* Bottom rim */}
      <path
        d="M14.3 55C15.8 56.8 28.2 56.8 29.7 55"
        className="stroke-[#146C43]/45 dark:stroke-[#146C43]/60"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>

    {/* Upright feather shuttlecock beside the tube */}
    <g>
      {/* Fanned feather skirt */}
      <path
        d="M39.5 41.5L35 56C38 57.6 51 57.6 54 56L49.5 41.5H39.5Z"
        className="fill-[#E4EEE9] stroke-[#146C43]/45 dark:fill-[#F2F7F4] dark:stroke-[#0C1411]/35"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Vertical feather rib lines */}
      <path
        d="M42.2 42L40.5 56.8M44.5 42V57.2M46.8 42L48.5 56.8"
        className="stroke-[#9BB9AC] dark:stroke-[#9EBCAF]"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Collar band in matching emerald */}
      <rect
        x="38.8"
        y="39"
        width="11.4"
        height="3.4"
        rx="1"
        className="fill-[#146C43] dark:fill-[#22A06B]"
      />
      {/* Rounded cork head at top */}
      <path
        d="M39 39C39 34.8 41.5 32.5 44.5 32.5C47.5 32.5 50 34.8 50 39H39Z"
        className="fill-[#F8FBF9] stroke-[#146C43]/45 dark:fill-[#F8FBF9] dark:stroke-[#0C1411]/35"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export const MoneyAndShuttleIcon: React.FC<IconProps> = ({ className = 'h-7 w-8' }) => (
  <svg
    viewBox="0 0 80 60"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Stacked wavy banknotes faithfully adapted from the attached image */}
    <g>
      {/* Back bill */}
      <path
        d="M17 7C30 14 48 9 65 20L57 46C40 35 22 40 9 33L17 7Z"
        className="fill-[#14472E] dark:fill-[#0E5134]"
      />
      {/* Middle bill */}
      <path
        d="M12 10C25 17 43 12 60 23L52 49C35 38 17 43 4 36L12 10Z"
        className="fill-[#1B7F50] dark:fill-[#198754]"
      />
      {/* Front bill */}
      <path
        d="M8 14C21 21 39 16 56 27L48 53C31 42 13 47 1 40L8 14Z"
        className="fill-[#4FB37E] dark:fill-[#34C07E]"
      />

      {/* Four rounded L-shaped corner brackets on front bill */}
      <path
        d="M11.5 23L13 18.8C15 19.6 16.5 20.1 18.2 20.5"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46.5 26.8C48.5 27.6 50 28.4 51.6 29.4L50 34.4"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 33.8L4.9 38.4C6.9 39.2 8.7 39.8 10.6 40.3"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40.8 45.4C42.8 46.2 44.3 47 45.9 48L47.3 43.2"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Centered curved dollar sign */}
      <path
        d="M32.8 27.2C31.2 25.9 27.5 25.8 26.4 28.3C25.5 30.5 28 31.8 29.8 32.8C31.7 33.9 33.8 35.4 32.7 37.9C31.5 40.4 27.4 40.3 25.4 38.6"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M31.1 24.3L30.2 26.8M27.9 39.2L27 41.7"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </g>

    {/* Overlapping flat shuttlecock icon (from user's first image) in bottom-right */}
    <g transform="translate(57 38) scale(0.62) rotate(45) translate(-32 -29)">
      {/* Subtle halo ring for crisp separation over the green banknotes */}
      <path
        d="M20 15.5C20 8.6 25.4 3.5 32 3.5C38.6 3.5 44 8.6 44 15.5V20L53.5 41.5C55.1 45.2 53.4 49.5 49.7 51.1C46.9 52.3 43.7 51.7 41.5 49.7C40.1 52.6 36.4 54.5 32 54.5C27.6 54.5 23.9 52.6 22.5 49.7C20.3 51.7 17.1 52.3 14.3 51.1C10.6 49.5 8.9 45.2 10.5 41.5L20 20V15.5Z"
        className="fill-white stroke-white dark:fill-[#14201B] dark:stroke-[#14201B]"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Left feather lobe */}
      <path
        d="M20 20L10.5 41.5C8.9 45.2 10.6 49.5 14.3 51.1C18 52.7 22.3 51 23.9 47.3L31 20H20Z"
        className="fill-[#DCEAE3] stroke-[#146C43]/40 dark:fill-[#E6F1EC] dark:stroke-[#0C1411]/30"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Right feather lobe */}
      <path
        d="M44 20L53.5 41.5C55.1 45.2 53.4 49.5 49.7 51.1C46 52.7 41.7 51 40.1 47.3L33 20H44Z"
        className="fill-[#DCEAE3] stroke-[#146C43]/40 dark:fill-[#E6F1EC] dark:stroke-[#0C1411]/30"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center feather lobe */}
      <path
        d="M26 20L24.2 46.2C24 50.6 27.5 54.3 32 54.3C36.5 54.3 40 50.6 39.8 46.2L38 20H26Z"
        className="fill-[#A7C4B7] stroke-[#146C43]/40 dark:fill-[#8EBDA8] dark:stroke-[#0C1411]/30"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Cork dome head */}
      <path
        d="M20 15.5C20 8.6 25.4 3.5 32 3.5C38.6 3.5 44 8.6 44 15.5V16.5H20V15.5Z"
        className="fill-[#F6FAF8] stroke-[#146C43]/40 dark:fill-[#F6FAF8] dark:stroke-[#0C1411]/30"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Brand emerald collar band */}
      <rect
        x="19.2"
        y="15.8"
        width="25.6"
        height="4.8"
        rx="1.2"
        className="fill-[#146C43] dark:fill-[#22A06B]"
      />
    </g>
  </svg>
);

export const MoneyIcon: React.FC<IconProps> = ({ className = 'h-5 w-6' }) => (
  <svg
    viewBox="0 0 68 54"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Back bill */}
    <path
      d="M17 5C30 12 48 7 65 18L57 44C40 33 22 38 9 31L17 5Z"
      className="fill-[#14472E] dark:fill-[#0E5134]"
    />
    {/* Middle bill */}
    <path
      d="M12 8C25 15 43 10 60 21L52 47C35 36 17 41 4 34L12 8Z"
      className="fill-[#1B7F50] dark:fill-[#198754]"
    />
    {/* Front bill */}
    <path
      d="M8 12C21 19 39 14 56 25L48 51C31 40 13 45 1 38L8 12Z"
      className="fill-[#4FB37E] dark:fill-[#34C07E]"
    />

    {/* Four rounded L-shaped corner brackets on front bill */}
    <path
      d="M11.5 21L13 16.8C15 17.6 16.5 18.1 18.2 18.5"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M46.5 24.8C48.5 25.6 50 26.4 51.6 27.4L50 32.4"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.2 31.8L4.9 36.4C6.9 37.2 8.7 37.8 10.6 38.3"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40.8 43.4C42.8 44.2 44.3 45 45.9 46L47.3 41.2"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Centered curved dollar sign */}
    <path
      d="M32.8 25.2C31.2 23.9 27.5 23.8 26.4 26.3C25.5 28.5 28 29.8 29.8 30.8C31.7 31.9 33.8 33.4 32.7 35.9C31.5 38.4 27.4 38.3 25.4 36.6"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="3.1"
      strokeLinecap="round"
    />
    <path
      d="M31.1 22.3L30.2 24.8M27.9 37.2L27 39.7"
      className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const PlayersAndMoneyIcon: React.FC<IconProps> = ({ className = 'h-7 w-9' }) => (
  <svg
    viewBox="0 0 84 60"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Friendly players duo on the left */}
    <g transform="translate(2 4) scale(1.45)">
      {/* Back player body */}
      <path
        d="M20.5 27.5C20.5 23.4 23.2 20.8 26.8 20.8C29.4 20.8 31.5 22.4 32 25.4C32.2 26.5 31.3 27.5 30.1 27.5H20.5Z"
        className="fill-[#FBBF24] stroke-[#14532D] dark:fill-[#F5B935] dark:stroke-[#0A2E1E]"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Back player head */}
      <circle
        cx="26"
        cy="14.2"
        r="4.5"
        className="fill-[#FDE68A] stroke-[#14532D] dark:fill-[#FBE29D] dark:stroke-[#0A2E1E]"
        strokeWidth="1.9"
      />
      {/* Front player body */}
      <path
        d="M4.5 29.5C4.5 23.9 8.2 20.5 13.5 20.5C18.8 20.5 22.5 23.9 22.5 29.5C22.5 30.4 21.8 31 20.9 31H6.1C5.2 31 4.5 30.4 4.5 29.5Z"
        className="fill-[#146C43] stroke-[#0F3D26] dark:fill-[#22A06B] dark:stroke-[#0A2E1E]"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Collar */}
      <path
        d="M11 21L13.5 24L16 21"
        stroke="#F8FAFC"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front player head */}
      <circle
        cx="13.5"
        cy="12.5"
        r="5.5"
        className="fill-[#FEF3C7] stroke-[#14532D] dark:fill-[#FDF0C2] dark:stroke-[#0A2E1E]"
        strokeWidth="1.9"
      />
      {/* Friendly face */}
      <circle cx="11.7" cy="12" r="0.85" className="fill-[#14532D] dark:fill-[#0A2E1E]" />
      <circle cx="15.3" cy="12" r="0.85" className="fill-[#14532D] dark:fill-[#0A2E1E]" />
      <path
        d="M11.6 14.3C12.2 15.1 14.8 15.1 15.4 14.3"
        className="stroke-[#14532D] dark:stroke-[#0A2E1E]"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </g>

    {/* Overlapping wavy banknotes badge in bottom-right */}
    <g transform="translate(36 22) scale(0.68)">
      {/* Subtle card-colored cutout halo for crisp separation */}
      <path
        d="M17 5C30 12 48 7 65 18L57 44L52 47L48 51C31 40 13 45 1 38L8 12L12 8L17 5Z"
        className="fill-white stroke-white dark:fill-[#14201B] dark:stroke-[#14201B]"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Back bill */}
      <path
        d="M17 5C30 12 48 7 65 18L57 44C40 33 22 38 9 31L17 5Z"
        className="fill-[#14472E] dark:fill-[#0E5134]"
      />
      {/* Middle bill */}
      <path
        d="M12 8C25 15 43 10 60 21L52 47C35 36 17 41 4 34L12 8Z"
        className="fill-[#1B7F50] dark:fill-[#198754]"
      />
      {/* Front bill */}
      <path
        d="M8 12C21 19 39 14 56 25L48 51C31 40 13 45 1 38L8 12Z"
        className="fill-[#4FB37E] dark:fill-[#34C07E]"
      />
      {/* Corner brackets */}
      <path
        d="M11.5 21L13 16.8C15 17.6 16.5 18.1 18.2 18.5M46.5 24.8C48.5 25.6 50 26.4 51.6 27.4L50 32.4M6.2 31.8L4.9 36.4C6.9 37.2 8.7 37.8 10.6 38.3M40.8 43.4C42.8 44.2 44.3 45 45.9 46L47.3 41.2"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dollar sign */}
      <path
        d="M32.8 25.2C31.2 23.9 27.5 23.8 26.4 26.3C25.5 28.5 28 29.8 29.8 30.8C31.7 31.9 33.8 33.4 32.7 35.9C31.5 38.4 27.4 38.3 25.4 36.6"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M31.1 22.3L30.2 24.8M27.9 37.2L27 39.7"
        className="stroke-[#14472E] dark:stroke-[#0A2E1E]"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
