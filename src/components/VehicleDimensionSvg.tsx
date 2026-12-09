import React from 'react';

export const VehicleDimensionSvg: React.FC = () => {
  return (
    <svg
      viewBox="0 0 700 328"
      className="w-full h-full select-none"
      role="img"
      aria-label="Normal araç (4,20 m) ve uzun araç (5,20 m) kapalı otopark 4,50 m sınır karşılaştırması"
    >
      <defs>
        <marker id="dimArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 Z" fill="#475569" />
        </marker>
        <marker id="dimArrowAmber" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 Z" fill="#D97706" />
        </marker>
        <pattern id="hatchAmber" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#F59E0B" strokeWidth="2.2" opacity="0.45" />
        </pattern>
      </defs>

      <rect width="700" height="328" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      <rect x="74" y="28" width="16" height="270" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
      <text x="64" y="165" fill="#64748B" fontSize="11" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" transform="rotate(-90 64 165)" textAnchor="middle">
        KAPALI PARK DUVARI
      </text>

      <line x1="548" y1="22" x2="548" y2="302" stroke="#0F766E" strokeWidth="2.2" strokeDasharray="7 5" />
      <rect x="452" y="12" width="192" height="24" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.2" />
      <text x="548" y="28" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
        Örnek Sınır: 4,50 m
      </text>

      <g transform="translate(0, 50)">
        <line x1="90" y1="84" x2="660" y2="84" stroke="#CBD5E1" strokeWidth="1.5" />

        <g transform="translate(98, 20)">
          <path
            d="M 10 50 L 14 32 Q 20 24 62 22 L 136 4 Q 180 0 264 4 L 328 24 L 404 28 Q 418 30 420 44 L 420 56 Q 418 60 406 60 L 14 60 Q 4 60 4 52 Z"
            fill="#E2E8F0"
            stroke="#0B1628"
            strokeWidth="2"
          />
          <path d="M 140 10 L 256 10 L 312 26 L 84 26 Z" fill="#1E3A5F" opacity="0.82" />
          <line x1="196" y1="10" x2="196" y2="26" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="84" cy="58" r="16" fill="#0F172A" stroke="#475569" strokeWidth="2.5" />
          <circle cx="84" cy="58" r="7" fill="#CBD5E1" />
          <circle cx="342" cy="58" r="16" fill="#0F172A" stroke="#475569" strokeWidth="2.5" />
          <circle cx="342" cy="58" r="7" fill="#CBD5E1" />
        </g>

        <line x1="98" y1="98" x2="518" y2="98" stroke="#475569" strokeWidth="1.4" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
        <line x1="98" y1="88" x2="98" y2="105" stroke="#475569" strokeWidth="1" />
        <line x1="518" y1="88" x2="518" y2="105" stroke="#475569" strokeWidth="1" />
        <text x="308" y="114" fill="#0B1628" fontSize="13" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          Normal Araç: 4,20 m (Sığar · C = 1)
        </text>

        <text x="615" y="56" fill="#15803D" fontSize="13" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" textAnchor="middle">
          UYGUN
        </text>
        <text x="615" y="72" fill="#64748B" fontSize="11" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          4,20 ≤ 4,50 m
        </text>
      </g>

      <g transform="translate(0, 184)">
        <line x1="90" y1="86" x2="660" y2="86" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="548" y="8" width="70" height="78" fill="url(#hatchAmber)" stroke="#D97706" strokeWidth="1.2" strokeDasharray="4 3" />

        <g transform="translate(98, 12)">
          <path
            d="M 8 56 L 10 18 Q 14 6 36 6 L 358 6 Q 382 6 410 26 L 502 32 Q 518 35 520 50 L 520 66 Q 518 70 506 70 L 12 70 Q 4 70 4 60 Z"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="2.2"
          />
          <rect x="34" y="14" width="110" height="22" rx="3" fill="#1E293B" opacity="0.82" />
          <rect x="154" y="14" width="110" height="22" rx="3" fill="#1E293B" opacity="0.82" />
          <path d="M 274 14 L 352 14 L 398 36 L 274 36 Z" fill="#1E293B" opacity="0.82" />
          <circle cx="96" cy="68" r="18" fill="#0F172A" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="96" cy="68" r="8" fill="#FDE68A" />
          <circle cx="426" cy="68" r="18" fill="#0F172A" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="426" cy="68" r="8" fill="#FDE68A" />
        </g>

        <line x1="98" y1="104" x2="618" y2="104" stroke="#B45309" strokeWidth="1.6" markerStart="url(#dimArrowAmber)" markerEnd="url(#dimArrowAmber)" />
        <line x1="98" y1="90" x2="98" y2="112" stroke="#B45309" strokeWidth="1.1" />
        <line x1="618" y1="90" x2="618" y2="112" stroke="#B45309" strokeWidth="1.1" />
        <text x="315" y="122" fill="#92400E" fontSize="13" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          Uzun Araç (SUV / Hafif Ticari): 5,20 m (Sığmaz · C = 0)
        </text>

        <line x1="548" y1="104" x2="548" y2="122" stroke="#D97706" strokeWidth="1.2" />
        <rect x="554" y="110" width="136" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        <text x="622" y="125" fill="#92400E" fontSize="11.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          +0,70 m (70 cm aşım)
        </text>
      </g>
    </svg>
  );
};
