import React from 'react';
import { computeParkingOutputs } from '../data/projectData';

export interface LogicCircuitSvgProps {
  traceMode?: boolean;
  inputs?: { A: boolean; B: boolean; C: boolean; D: boolean };
  onToggleInput?: (key: 'A' | 'B' | 'C' | 'D') => void;
}

export const LogicCircuitSvg: React.FC<LogicCircuitSvgProps> = ({
  traceMode = false,
  inputs = { A: true, B: true, C: false, D: true },
  onToggleInput,
}) => {
  const { A, B, C, D } = inputs;
  const nA = !A;
  const nB = !B;
  const nC = !C;
  const nD = !D;

  const tABn = A && nB;
  const tACn = A && nC;
  const tADn = A && nD;
  const tAnBC = nA && B && C;
  const tBCD = B && C && D;

  const { Y1, Y2 } = computeParkingOutputs(A, B, C, D);

  const wireColor = (active: boolean, outputAccent?: 'teal' | 'green') => {
    if (!traceMode) return '#1E293B';
    if (!active) return '#94A3B8';
    if (outputAccent === 'green') return '#16A34A';
    return '#0D9488';
  };

  const wireW = (active: boolean) => (traceMode && active ? 2.8 : 2);

  const RAIL = {
    A: 120,
    nA: 170,
    B: 230,
    nB: 280,
    C: 340,
    nC: 390,
    D: 450,
    nD: 500,
  };

  const railSignals: Record<keyof typeof RAIL, boolean> = {
    A,
    nA,
    B,
    nB,
    C,
    nC,
    D,
    nD,
  };

  const inputDefs: { key: 'A' | 'B' | 'C' | 'D'; x: number; nX: number; val: boolean }[] = [
    { key: 'A', x: RAIL.A, nX: RAIL.nA, val: A },
    { key: 'B', x: RAIL.B, nX: RAIL.nB, val: B },
    { key: 'C', x: RAIL.C, nX: RAIL.nC, val: C },
    { key: 'D', x: RAIL.D, nX: RAIL.nD, val: D },
  ];

  const G_X = 640;
  const G_OUT_X = 720;
  const OR_X = 955;
  const OR_OUT_X = 1045;

  const andGates = [
    {
      id: 'AND1',
      cy: 145,
      inputs: [
        { rail: 'A' as const, y: 132 },
        { rail: 'nB' as const, y: 158 },
      ],
      active: tABn,
      accent: 'teal' as const,
      label: 'A B̄',
    },
    {
      id: 'AND2',
      cy: 225,
      inputs: [
        { rail: 'A' as const, y: 212 },
        { rail: 'nC' as const, y: 238 },
      ],
      active: tACn,
      accent: 'teal' as const,
      label: 'A C̄',
    },
    {
      id: 'AND3',
      cy: 305,
      inputs: [
        { rail: 'A' as const, y: 292 },
        { rail: 'nD' as const, y: 318 },
      ],
      active: tADn,
      accent: 'teal' as const,
      label: 'A D̄',
    },
    {
      id: 'AND4',
      cy: 412,
      inputs: [
        { rail: 'nA' as const, y: 394 },
        { rail: 'B' as const, y: 412 },
        { rail: 'C' as const, y: 430 },
      ],
      active: tAnBC,
      accent: 'green' as const,
      label: 'Ā B C',
    },
    {
      id: 'AND5',
      cy: 500,
      inputs: [
        { rail: 'B' as const, y: 482 },
        { rail: 'C' as const, y: 500 },
        { rail: 'D' as const, y: 518 },
      ],
      active: tBCD,
      accent: 'green' as const,
      label: 'B C D',
    },
  ];

  const renderNotGateDown = (x: number, topY: number, activeIn: boolean) => {
    const activeOut = !activeIn;
    return (
      <g>
        <line x1={x - 50} y1={topY - 12} x2={x} y2={topY - 12} stroke={wireColor(activeIn)} strokeWidth={wireW(activeIn)} />
        <circle cx={x - 50} cy={topY - 12} r="3.6" fill={wireColor(activeIn)} />
        <line x1={x} y1={topY - 12} x2={x} y2={topY} stroke={wireColor(activeIn)} strokeWidth={wireW(activeIn)} />
        <polygon
          points={`${x - 12},${topY} ${x + 12},${topY} ${x},${topY + 22}`}
          fill="#FFFFFF"
          stroke="#0B1628"
          strokeWidth="2"
        />
        <circle cx={x} cy={topY + 26} r="4" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
        <line x1={x} y1={topY + 30} x2={x} y2={542} stroke={wireColor(activeOut)} strokeWidth={wireW(activeOut)} />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 1240 572"
      className="w-full h-full select-none"
      role="img"
      aria-label="Dört girişli iki çıkışlı kombinasyonel mantık devresi şeması"
    >
      <rect x="0" y="0" width="1240" height="572" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

      <g fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" fontSize="12" fontWeight="700" fill="#64748B" letterSpacing="0.8">
        <text x="310" y="24" textAnchor="middle">GİRİŞ BARALARI VE 4 NOT KAPISI</text>
        <text x="680" y="24" textAnchor="middle">5 AND KAPISI (ÇARPIM TERİMLERİ)</text>
        <text x="1000" y="24" textAnchor="middle">2 OR KAPISI VE ÇIKIŞLAR</text>
      </g>
      <line x1="20" y1="34" x2="1220" y2="34" stroke="#E2E8F0" strokeWidth="1" />

      {inputDefs.map(({ key, x, nX, val }) => (
        <g key={`in-${key}`}>
          <g
            onClick={traceMode && onToggleInput ? () => onToggleInput(key) : undefined}
            className={traceMode ? 'cursor-pointer' : undefined}
          >
            <rect
              x={traceMode ? x - 22 : x - 18}
              y={42}
              width={traceMode ? 44 : 36}
              height="28"
              rx="6"
              fill={traceMode ? (val ? '#0F766E' : '#F1F5F9') : '#0B1628'}
              stroke={traceMode ? (val ? '#0F766E' : '#94A3B8') : '#0B1628'}
              strokeWidth="1.5"
            />
            <text
              x={x}
              y={61}
              fill={traceMode ? (val ? '#FFFFFF' : '#334155') : '#FFFFFF'}
              fontSize="15"
              fontWeight="700"
              fontFamily="Consolas, Source Code Pro, monospace"
              textAnchor="middle"
            >
              {traceMode ? `${key}=${val ? '1' : '0'}` : key}
            </text>
          </g>

          <line x1={x} y1={70} x2={x} y2={542} stroke={wireColor(val)} strokeWidth={wireW(val)} />
          {renderNotGateDown(nX, 90, val)}

          <text x={x} y={558} fill="#475569" fontSize="13" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            {key}
          </text>
          <g>
            <text x={nX} y={558} fill="#475569" fontSize="13" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
              {key}
            </text>
            <line x1={nX - 5} y1={545} x2={nX + 5} y2={545} stroke="#475569" strokeWidth="1.5" />
          </g>
        </g>
      ))}

      {andGates.map((gate) => (
        <g key={gate.id}>
          {gate.inputs.map((inp, idx) => {
            const rx = RAIL[inp.rail];
            const active = railSignals[inp.rail];
            return (
              <g key={`${gate.id}-in-${idx}`}>
                <line
                  x1={rx}
                  y1={inp.y}
                  x2={G_X}
                  y2={inp.y}
                  stroke={wireColor(active, gate.accent)}
                  strokeWidth={wireW(active)}
                />
                <circle cx={rx} cy={inp.y} r="4.2" fill={wireColor(active, gate.accent)} />
              </g>
            );
          })}

          <path
            d={`M ${G_X} ${gate.cy - 27} L ${G_X + 44} ${gate.cy - 27} A 27 27 0 0 1 ${G_X + 44} ${gate.cy + 27} L ${G_X} ${gate.cy + 27} Z`}
            fill={traceMode && gate.active ? (gate.accent === 'green' ? '#DCFCE7' : '#CCFBF1') : '#F8FAFC'}
            stroke="#0B1628"
            strokeWidth="2.3"
          />
          <text
            x={G_X + 30}
            y={gate.cy + 5}
            fill="#0B1628"
            fontSize="13"
            fontWeight="700"
            fontFamily="Consolas, Source Code Pro, monospace"
            textAnchor="middle"
          >
            AND
          </text>

          <text
            x={G_OUT_X + 46}
            y={gate.cy - 9}
            fill={gate.accent === 'green' ? '#15803D' : '#0F766E'}
            fontSize="14.5"
            fontWeight="700"
            fontFamily="Consolas, Source Code Pro, monospace"
            textAnchor="middle"
          >
            {gate.label}
          </text>
        </g>
      ))}

      <path d={`M ${G_OUT_X - 9} 145 L 860 145 L 860 207 L ${OR_X + 12} 207`} fill="none" stroke={wireColor(tABn, 'teal')} strokeWidth={wireW(tABn)} />
      <line x1={G_OUT_X - 9} y1={225} x2={OR_X + 16} y2={225} stroke={wireColor(tACn, 'teal')} strokeWidth={wireW(tACn)} />
      <path d={`M ${G_OUT_X - 9} 305 L 860 305 L 860 243 L ${OR_X + 12} 243`} fill="none" stroke={wireColor(tADn, 'teal')} strokeWidth={wireW(tADn)} />

      <path d={`M ${G_OUT_X - 9} 412 L 860 412 L 860 442 L ${OR_X + 12} 442`} fill="none" stroke={wireColor(tAnBC, 'green')} strokeWidth={wireW(tAnBC)} />
      <path d={`M ${G_OUT_X - 9} 500 L 860 500 L 860 470 L ${OR_X + 12} 470`} fill="none" stroke={wireColor(tBCD, 'green')} strokeWidth={wireW(tBCD)} />

      <g>
        <path
          d={`M ${OR_X} 193 Q ${OR_X + 20} 225 ${OR_X} 257 L ${OR_X + 34} 257 Q ${OR_X + 70} 255 ${OR_OUT_X} 225 Q ${OR_X + 70} 195 ${OR_X + 34} 193 Z`}
          fill={traceMode && Y1 ? '#CCFBF1' : '#F8FAFC'}
          stroke="#0B1628"
          strokeWidth="2.4"
        />
        <text x={OR_X + 46} y={230} fill="#0B1628" fontSize="13.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          OR
        </text>
        <line x1={OR_OUT_X} y1={225} x2={1112} y2={225} stroke={wireColor(Y1, 'teal')} strokeWidth={wireW(Y1)} />
        <rect
          x="1112"
          y="196"
          width="108"
          height="58"
          rx="10"
          fill={traceMode ? (Y1 ? '#0F766E' : '#F1F5F9') : '#F0FDFA'}
          stroke={traceMode ? (Y1 ? '#0F766E' : '#94A3B8') : '#0D9488'}
          strokeWidth="2.2"
        />
        <text
          x="1166"
          y="222"
          fill={traceMode ? (Y1 ? '#FFFFFF' : '#475569') : '#0F766E'}
          fontSize="20"
          fontWeight="700"
          fontFamily="Consolas, Source Code Pro, monospace"
          textAnchor="middle"
        >
          Y₁{traceMode ? ` = ${Y1 ? '1' : '0'}` : ''}
        </text>
        <text
          x="1166"
          y="242"
          fill={traceMode ? (Y1 ? '#CCFBF1' : '#64748B') : '#0F766E'}
          fontSize="11"
          fontWeight="600"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
          textAnchor="middle"
        >
          Açık Otopark
        </text>
      </g>

      <g>
        <path
          d={`M ${OR_X} 424 Q ${OR_X + 20} 456 ${OR_X} 488 L ${OR_X + 34} 488 Q ${OR_X + 70} 486 ${OR_OUT_X} 456 Q ${OR_X + 70} 426 ${OR_X + 34} 424 Z`}
          fill={traceMode && Y2 ? '#DCFCE7' : '#F8FAFC'}
          stroke="#0B1628"
          strokeWidth="2.4"
        />
        <text x={OR_X + 46} y={461} fill="#0B1628" fontSize="13.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          OR
        </text>
        <line x1={OR_OUT_X} y1={456} x2={1112} y2={456} stroke={wireColor(Y2, 'green')} strokeWidth={wireW(Y2)} />
        <rect
          x="1112"
          y="427"
          width="108"
          height="58"
          rx="10"
          fill={traceMode ? (Y2 ? '#15803D' : '#F1F5F9') : '#F0FDF4'}
          stroke={traceMode ? (Y2 ? '#15803D' : '#94A3B8') : '#16A34A'}
          strokeWidth="2.2"
        />
        <text
          x="1166"
          y="453"
          fill={traceMode ? (Y2 ? '#FFFFFF' : '#475569') : '#15803D'}
          fontSize="20"
          fontWeight="700"
          fontFamily="Consolas, Source Code Pro, monospace"
          textAnchor="middle"
        >
          Y₂{traceMode ? ` = ${Y2 ? '1' : '0'}` : ''}
        </text>
        <text
          x="1166"
          y="473"
          fill={traceMode ? (Y2 ? '#DCFCE7' : '#64748B') : '#15803D'}
          fontSize="11"
          fontWeight="600"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
          textAnchor="middle"
        >
          Kapalı Otopark
        </text>
      </g>

      <g transform="translate(885, 534)" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" fontSize="11.5" fill="#64748B">
        <circle cx="8" cy="0" r="3.8" fill="#0B1628" />
        <line x1="0" y1="0" x2="16" y2="0" stroke="#0B1628" strokeWidth="1.6" />
        <line x1="8" y1="-8" x2="8" y2="8" stroke="#0B1628" strokeWidth="1.6" />
        <text x="24" y="4">Bağlantılı düğüm</text>

        <line x1="145" y1="0" x2="163" y2="0" stroke="#0B1628" strokeWidth="1.6" />
        <line x1="154" y1="-8" x2="154" y2="8" stroke="#0B1628" strokeWidth="1.6" />
        <text x="171" y="4">Bağlantısız kesişim</text>
      </g>
    </svg>
  );
};

export const LogicGateSymbolsTray: React.FC = () => (
  <div className="grid grid-cols-3 gap-6">
    <div className="flex items-center gap-5 bg-white border border-slate-200 rounded-xl px-6 py-4">
      <svg viewBox="0 0 120 60" className="w-28 h-14 shrink-0">
        <line x1="6" y1="20" x2="32" y2="20" stroke="#0B1628" strokeWidth="2.2" />
        <line x1="6" y1="40" x2="32" y2="40" stroke="#0B1628" strokeWidth="2.2" />
        <path d="M 32 10 L 64 10 A 20 20 0 0 1 64 50 L 32 50 Z" fill="#F8FAFC" stroke="#0B1628" strokeWidth="2.2" />
        <line x1="84" y1="30" x2="112" y2="30" stroke="#0B1628" strokeWidth="2.2" />
      </svg>
      <div>
        <div className="font-display font-bold text-slate-900 text-base">AND Kapısı (VE)</div>
        <div className="text-sm text-slate-600 font-mono-tech mt-0.5">Çıkış = X · Y</div>
      </div>
    </div>

    <div className="flex items-center gap-5 bg-white border border-slate-200 rounded-xl px-6 py-4">
      <svg viewBox="0 0 120 60" className="w-28 h-14 shrink-0">
        <line x1="6" y1="20" x2="36" y2="20" stroke="#0B1628" strokeWidth="2.2" />
        <line x1="6" y1="40" x2="36" y2="40" stroke="#0B1628" strokeWidth="2.2" />
        <path d="M 28 10 Q 42 30 28 50 L 54 50 Q 76 48 88 30 Q 76 12 54 10 Z" fill="#F8FAFC" stroke="#0B1628" strokeWidth="2.2" />
        <line x1="88" y1="30" x2="112" y2="30" stroke="#0B1628" strokeWidth="2.2" />
      </svg>
      <div>
        <div className="font-display font-bold text-slate-900 text-base">OR Kapısı (VEYA)</div>
        <div className="text-sm text-slate-600 font-mono-tech mt-0.5">Çıkış = X + Y</div>
      </div>
    </div>

    <div className="flex items-center gap-5 bg-white border border-slate-200 rounded-xl px-6 py-4">
      <svg viewBox="0 0 120 60" className="w-28 h-14 shrink-0">
        <line x1="10" y1="30" x2="36" y2="30" stroke="#0B1628" strokeWidth="2.2" />
        <polygon points="36,12 36,48 72,30" fill="#F8FAFC" stroke="#0B1628" strokeWidth="2.2" />
        <circle cx="78" cy="30" r="5" fill="#F8FAFC" stroke="#0B1628" strokeWidth="2.2" />
        <line x1="83" y1="30" x2="112" y2="30" stroke="#0B1628" strokeWidth="2.2" />
      </svg>
      <div>
        <div className="font-display font-bold text-slate-900 text-base">NOT Kapısı (DEĞİL)</div>
        <div className="text-sm text-slate-600 font-mono-tech mt-0.5">
          Çıkış = <span className="math-bar-sm">X</span>
        </div>
      </div>
    </div>
  </div>
);
