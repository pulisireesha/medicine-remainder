import React from "react";

export function HeartPulseLogo({ size = 40, variant = "light" }) {
  const startColor = variant === "light" ? "#a7f3d0" : "#34d399";
  const endColor = variant === "light" ? "#ecfdf5" : "#0f855b";
  const pulseColor = variant === "light" ? "#064e3b" : "#ffffff";

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`hpGrad-${variant}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={startColor} />
          <stop offset="100%" stopColor={endColor} />
        </linearGradient>
      </defs>
      <path
        d="M32 56C32 56 8 41.2 8 23.2C8 14.8 14.6 8 22.8 8C27.5 8 30.8 10.6 32 13.4C33.2 10.6 36.5 8 41.2 8C49.4 8 56 14.8 56 23.2C56 41.2 32 56 32 56Z"
        fill={`url(#hpGrad-${variant})`}
      />
      <path
        d="M14 31H24L27.5 22L32.5 39L36.5 28L39.5 31H50"
        stroke={pulseColor}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AuthIllustration() {
  return (
    <svg viewBox="0 0 280 200" className="auth-illustration" fill="none" aria-hidden="true">
      {/* Soft ambient shapes */}
      <ellipse cx="140" cy="176" rx="114" ry="14" fill="#a7f3d0" opacity="0.65" />
      <circle cx="50" cy="84" r="24" fill="#d1fae5" />
      <circle cx="232" cy="68" r="18" fill="#ccfbf1" />
      <circle cx="218" cy="36" r="7" fill="#6ee7b7" opacity="0.7" />
      <circle cx="68" cy="44" r="6" fill="#34d399" opacity="0.6" />

      {/* Leaf accents */}
      <path d="M56 164C42 152 38 134 42 118C56 124 66 138 66 158Z" fill="#10b981" opacity="0.9" />
      <path d="M68 164C62 150 66 136 76 128C82 140 80 156 68 164Z" fill="#059669" opacity="0.9" />

      {/* Pill bottle */}
      <rect x="78" y="64" width="76" height="106" rx="14" fill="#0f855b" />
      <rect x="78" y="64" width="24" height="106" rx="12" fill="#34d399" opacity="0.32" />
      <rect x="86" y="42" width="60" height="26" rx="6" fill="#064e3b" />
      <rect x="82" y="34" width="68" height="14" rx="5" fill="#047857" />
      {/* Medical cross */}
      <rect x="108" y="96" width="16" height="44" rx="4" fill="#ffffff" />
      <rect x="94" y="110" width="44" height="16" rx="4" fill="#ffffff" />

      {/* Alarm clock */}
      <circle cx="192" cy="126" r="44" fill="#065f46" />
      <circle cx="192" cy="126" r="36" fill="#ffffff" />
      <path d="M162 88L172 78" stroke="#065f46" strokeWidth="6" strokeLinecap="round" />
      <path d="M222 88L212 78" stroke="#065f46" strokeWidth="6" strokeLinecap="round" />
      <line x1="192" y1="126" x2="192" y2="102" stroke="#064e3b" strokeWidth="4" strokeLinecap="round" />
      <line x1="192" y1="126" x2="210" y2="134" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
      <circle cx="192" cy="126" r="4" fill="#10b981" />
      <line x1="168" y1="164" x2="160" y2="174" stroke="#065f46" strokeWidth="5" strokeLinecap="round" />
      <line x1="216" y1="164" x2="224" y2="174" stroke="#065f46" strokeWidth="5" strokeLinecap="round" />

      {/* Capsules */}
      <g transform="translate(52,150) rotate(-18)">
        <rect x="0" y="0" width="42" height="18" rx="9" fill="#0d9488" />
        <path d="M21 0H33C38 0 42 4 42 9C42 14 38 18 33 18H21V0Z" fill="#99f6e4" />
      </g>
      <g transform="translate(106,158) rotate(12)">
        <rect x="0" y="0" width="38" height="16" rx="8" fill="#f59e0b" />
        <path d="M19 0H30C34.4 0 38 3.6 38 8C38 12.4 34.4 16 30 16H19V0Z" fill="#fde68a" />
      </g>
    </svg>
  );
}

export function DashboardBannerArt() {
  return (
    <svg viewBox="0 0 260 112" className="banner-art" fill="none" aria-hidden="true">
      <circle cx="120" cy="56" r="48" className="art-halo" />
      <circle cx="206" cy="24" r="10" fill="#6ee7b7" opacity="0.5" />
      <path
        d="M116 88C116 88 78 66 78 41C78 28 88 19 100 19C107 19 113 23 116 28C119 23 125 19 132 19C144 19 154 28 154 41C154 66 116 88 116 88Z"
        stroke="#0f855b"
        strokeWidth="4"
        fill="#ecfdf5"
      />
      <path
        d="M66 55H94L101 39L111 71L119 49L125 55H168"
        className="art-pulse-line"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shield with medical plus */}
      <path
        d="M214 20L244 30V58C244 76 230 89 214 96C198 89 184 76 184 58V30L214 20Z"
        fill="#10b981"
      />
      <path
        d="M214 20L244 30V58C244 76 230 89 214 96V20Z"
        fill="#059669"
        opacity="0.35"
      />
      <rect x="208" y="40" width="12" height="32" rx="3" fill="#ffffff" />
      <rect x="198" y="50" width="32" height="12" rx="3" fill="#ffffff" />
    </svg>
  );
}

export function AddMedicineIllustration() {
  return (
    <svg viewBox="0 0 220 200" className="side-panel-art" fill="none" aria-hidden="true">
      <circle cx="110" cy="96" r="76" className="art-halo" />
      <ellipse cx="110" cy="176" rx="70" ry="11" fill="#a7f3d0" opacity="0.75" />
      <rect x="74" y="64" width="72" height="102" rx="14" fill="#0f855b" />
      <rect x="74" y="64" width="22" height="102" rx="12" fill="#34d399" opacity="0.32" />
      <rect x="82" y="42" width="56" height="24" rx="5" fill="#064e3b" />
      <rect x="78" y="34" width="64" height="13" rx="5" fill="#047857" />
      <rect x="102" y="96" width="16" height="40" rx="4" fill="#ffffff" />
      <rect x="90" y="108" width="40" height="16" rx="4" fill="#ffffff" />
      <g transform="translate(46,144) rotate(-25)">
        <rect width="42" height="18" rx="9" fill="#f59e0b" />
        <path d="M21 0H33C38 0 42 4 42 9C42 14 38 18 33 18H21V0Z" fill="#fde68a" />
      </g>
      <g transform="translate(132,150) rotate(22)">
        <rect width="38" height="16" rx="8" fill="#0d9488" />
        <path d="M19 0H30C34.4 0 38 3.6 38 8C38 12.4 34.4 16 30 16H19V0Z" fill="#99f6e4" />
      </g>
    </svg>
  );
}

export function EditMedicineIllustration() {
  return (
    <svg viewBox="0 0 220 200" className="side-panel-art" fill="none" aria-hidden="true">
      <circle cx="112" cy="96" r="76" className="art-halo" />
      <path
        d="M128 84C128 84 96 66 96 44C96 33 105 24 116 24C122 24 126 27 128 31C130 27 134 24 140 24C151 24 160 33 160 44C160 66 128 84 128 84Z"
        stroke="#0f855b"
        strokeWidth="4"
        fill="#ecfdf5"
      />
      <path
        d="M84 54H110L116 42L124 64L130 48L135 54H172"
        className="art-pulse-line"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(64,126) rotate(-32)">
        <rect width="94" height="38" rx="19" fill="#0f855b" />
        <path d="M47 0H75C85.5 0 94 8.5 94 19C94 29.5 85.5 38 75 38H47V0Z" fill="#6ee7b7" />
        <rect x="14" y="9" width="22" height="6" rx="3" fill="#a7f3d0" opacity="0.7" />
      </g>
      <circle cx="152" cy="148" r="10" fill="#10b981" opacity="0.85" />
      <circle cx="72" cy="68" r="8" fill="#2dd4bf" opacity="0.8" />
    </svg>
  );
}

export function PillIcon({ variant = 0 }) {
  const palettes = [
    ["#0f855b", "#6ee7b7"],
    ["#0d9488", "#99f6e4"],
    ["#16a34a", "#bbf7d0"],
    ["#f59e0b", "#fde68a"],
  ];
  const [c1, c2] = palettes[variant % palettes.length];
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g transform="translate(4,19) rotate(-38)">
        <rect width="24" height="11" rx="5.5" fill={c1} />
        <path d="M12 0H18.5C21.5 0 24 2.5 24 5.5C24 8.5 21.5 11 18.5 11H12V0Z" fill={c2} />
      </g>
    </svg>
  );
}
