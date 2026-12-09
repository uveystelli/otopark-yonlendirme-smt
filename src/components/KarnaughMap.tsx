import React from 'react';
import { GRAY_CODES, KMAP_MINTERM_GRID, TRUTH_TABLE } from '../data/projectData';

export type CellEntry = '' | '0' | '1';

export interface KarnaughMapProps {
  outputKey: 'Y1' | 'Y2';
  mode: 'blank' | 'solution';
  userValues?: Record<number, CellEntry>;
  onCellToggle?: (minterm: number) => void;
  visibleGroups?: number[];
  highlightedGroup?: number | null;
}

const CELL_W = 112;
const CELL_H = 88;
const GRID_X = 96;
const GRID_Y = 74;

export const KarnaughMap: React.FC<KarnaughMapProps> = ({
  outputKey,
  mode,
  userValues = {},
  onCellToggle,
  visibleGroups = [1, 2, 3],
  highlightedGroup = null,
}) => {
  const showGroup = (g: number) => mode === 'solution' && visibleGroups.includes(g);
  const groupOpacity = (g: number) => {
    if (highlightedGroup === null) return 1;
    return highlightedGroup === g ? 1 : 0.2;
  };

  return (
    <div className="relative select-none" style={{ width: 576, height: 454 }}>
      <svg
        viewBox="0 0 576 454"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={`${outputKey} dört değişkenli Karnaugh haritası`}
      >
        <g>
          <line x1={GRID_X - 78} y1={GRID_Y - 56} x2={GRID_X} y2={GRID_Y} stroke="#64748B" strokeWidth="1.5" />
          <text
            x={GRID_X - 18}
            y={GRID_Y - 36}
            fill="#0B1628"
            fontSize="16"
            fontWeight="700"
            fontFamily="Consolas, Source Code Pro, monospace"
            textAnchor="end"
          >
            CD
          </text>
          <text
            x={GRID_X - 68}
            y={GRID_Y - 12}
            fill="#0B1628"
            fontSize="16"
            fontWeight="700"
            fontFamily="Consolas, Source Code Pro, monospace"
            textAnchor="start"
          >
            AB
          </text>
        </g>

        {GRAY_CODES.map((code, colIdx) => (
          <g key={`col-${code}`}>
            <text
              x={GRID_X + colIdx * CELL_W + CELL_W / 2}
              y={GRID_Y - 22}
              fill="#0B1628"
              fontSize="20"
              fontWeight="700"
              fontFamily="Consolas, Source Code Pro, monospace"
              textAnchor="middle"
            >
              {code}
            </text>
          </g>
        ))}

        {GRAY_CODES.map((code, rowIdx) => (
          <g key={`row-${code}`}>
            <text
              x={GRID_X - 24}
              y={GRID_Y + rowIdx * CELL_H + CELL_H / 2 + 7}
              fill="#0B1628"
              fontSize="20"
              fontWeight="700"
              fontFamily="Consolas, Source Code Pro, monospace"
              textAnchor="end"
            >
              {code}
            </text>
          </g>
        ))}

        {KMAP_MINTERM_GRID.map((row, rIdx) =>
          row.map((m, cIdx) => {
            const x = GRID_X + cIdx * CELL_W;
            const y = GRID_Y + rIdx * CELL_H;
            const truthVal = TRUTH_TABLE[m][outputKey];
            const displayVal = mode === 'solution' ? String(truthVal) : userValues[m] ?? '';
            const isOne = displayVal === '1';
            const isZero = displayVal === '0';

            return (
              <g
                key={`cell-${m}`}
                onClick={mode === 'blank' && onCellToggle ? () => onCellToggle(m) : undefined}
                className={mode === 'blank' ? 'cursor-pointer' : undefined}
              >
                <rect
                  x={x}
                  y={y}
                  width={CELL_W}
                  height={CELL_H}
                  fill={
                    mode === 'blank'
                      ? isOne
                        ? '#CCFBF1'
                        : isZero
                        ? '#F1F5F9'
                        : '#FFFFFF'
                      : isOne
                      ? '#F0FDFA'
                      : '#FFFFFF'
                  }
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
                <text
                  x={x + 8}
                  y={y + 18}
                  fill="#94A3B8"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Consolas, Source Code Pro, monospace"
                >
                  m{m}
                </text>
                <text
                  x={x + CELL_W / 2}
                  y={y + CELL_H / 2 + 12}
                  fill={
                    isOne
                      ? outputKey === 'Y1'
                        ? '#0F766E'
                        : '#15803D'
                      : isZero
                      ? '#64748B'
                      : '#CBD5E1'
                  }
                  fontSize="32"
                  fontWeight={isOne ? '700' : '500'}
                  fontFamily="Consolas, Source Code Pro, monospace"
                  textAnchor="middle"
                >
                  {displayVal}
                </text>
              </g>
            );
          }),
        )}

        <rect
          x={GRID_X}
          y={GRID_Y}
          width={CELL_W * 4}
          height={CELL_H * 4}
          fill="none"
          stroke="#0B1628"
          strokeWidth="2.2"
        />

        {outputKey === 'Y1' && mode === 'solution' && (
          <g pointerEvents="none">
            {showGroup(1) && (
              <g opacity={groupOpacity(1)} style={{ transition: 'opacity 220ms ease' }}>
                <rect
                  x={GRID_X + 7}
                  y={GRID_Y + 3 * CELL_H + 10}
                  width={CELL_W * 4 - 14}
                  height={CELL_H - 20}
                  rx="16"
                  fill="#0D9488"
                  fillOpacity="0.14"
                  stroke="#0D9488"
                  strokeWidth="3.2"
                />
                <text
                  x={GRID_X + CELL_W * 4 + 10}
                  y={GRID_Y + 3 * CELL_H + CELL_H / 2 + 5}
                  fill="#0F766E"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Consolas, Source Code Pro, monospace"
                >
                  G1
                </text>
              </g>
            )}

            {showGroup(2) && (
              <g opacity={groupOpacity(2)} style={{ transition: 'opacity 220ms ease' }}>
                <rect
                  x={GRID_X + 12}
                  y={GRID_Y + 2 * CELL_H + 8}
                  width={CELL_W * 2 - 24}
                  height={CELL_H * 2 - 16}
                  rx="18"
                  fill="#2563EB"
                  fillOpacity="0.13"
                  stroke="#2563EB"
                  strokeWidth="3.2"
                />
                <text
                  x={GRID_X + CELL_W - 6}
                  y={GRID_Y + 2 * CELL_H + 25}
                  fill="#1D4ED8"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Consolas, Source Code Pro, monospace"
                  textAnchor="middle"
                >
                  G2
                </text>
              </g>
            )}

            {showGroup(3) && (
              <g opacity={groupOpacity(3)} style={{ transition: 'opacity 220ms ease' }}>
                <path
                  d={`M ${GRID_X - 16} ${GRID_Y + 2 * CELL_H + 16}
                      L ${GRID_X + CELL_W - 22} ${GRID_Y + 2 * CELL_H + 16}
                      Q ${GRID_X + CELL_W - 6} ${GRID_Y + 2 * CELL_H + 16} ${GRID_X + CELL_W - 6} ${GRID_Y + 2 * CELL_H + 34}
                      L ${GRID_X + CELL_W - 6} ${GRID_Y + 4 * CELL_H - 34}
                      Q ${GRID_X + CELL_W - 6} ${GRID_Y + 4 * CELL_H - 16} ${GRID_X + CELL_W - 22} ${GRID_Y + 4 * CELL_H - 16}
                      L ${GRID_X - 16} ${GRID_Y + 4 * CELL_H - 16}`}
                  fill="#D97706"
                  fillOpacity="0.14"
                  stroke="#D97706"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${GRID_X + 4 * CELL_W + 16} ${GRID_Y + 2 * CELL_H + 16}
                      L ${GRID_X + 3 * CELL_W + 22} ${GRID_Y + 2 * CELL_H + 16}
                      Q ${GRID_X + 3 * CELL_W + 6} ${GRID_Y + 2 * CELL_H + 16} ${GRID_X + 3 * CELL_W + 6} ${GRID_Y + 2 * CELL_H + 34}
                      L ${GRID_X + 3 * CELL_W + 6} ${GRID_Y + 4 * CELL_H - 34}
                      Q ${GRID_X + 3 * CELL_W + 6} ${GRID_Y + 4 * CELL_H - 16} ${GRID_X + 3 * CELL_W + 22} ${GRID_Y + 4 * CELL_H - 16}
                      L ${GRID_X + 4 * CELL_W + 16} ${GRID_Y + 4 * CELL_H - 16}`}
                  fill="#D97706"
                  fillOpacity="0.14"
                  stroke="#D97706"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${GRID_X - 16} ${GRID_Y + 3 * CELL_H}
                      L ${GRID_X - 28} ${GRID_Y + 3 * CELL_H}
                      L ${GRID_X - 28} ${GRID_Y + 4 * CELL_H + 16}
                      L ${GRID_X + 4 * CELL_W + 24} ${GRID_Y + 4 * CELL_H + 16}
                      L ${GRID_X + 4 * CELL_W + 24} ${GRID_Y + 3 * CELL_H}
                      L ${GRID_X + 4 * CELL_W + 16} ${GRID_Y + 3 * CELL_H}`}
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
                <rect
                  x={GRID_X + CELL_W * 1.15}
                  y={GRID_Y + 4 * CELL_H + 6}
                  width={CELL_W * 1.7}
                  height="20"
                  rx="4"
                  fill="#FEF3C7"
                  stroke="#D97706"
                  strokeWidth="1.2"
                />
                <text
                  x={GRID_X + CELL_W * 2}
                  y={GRID_Y + 4 * CELL_H + 20}
                  fill="#B45309"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
                  textAnchor="middle"
                >
                  G3 · Kenar Komşuluğu (Sol ↔ Sağ)
                </text>
              </g>
            )}
          </g>
        )}

        {outputKey === 'Y2' && mode === 'solution' && (
          <g pointerEvents="none">
            {showGroup(1) && (
              <g opacity={groupOpacity(1)} style={{ transition: 'opacity 220ms ease' }}>
                <rect
                  x={GRID_X + 2 * CELL_W + 10}
                  y={GRID_Y + 1 * CELL_H + 12}
                  width={CELL_W * 2 - 20}
                  height={CELL_H - 24}
                  rx="16"
                  fill="#16A34A"
                  fillOpacity="0.16"
                  stroke="#16A34A"
                  strokeWidth="3.2"
                />
                <text
                  x={GRID_X + 4 * CELL_W + 12}
                  y={GRID_Y + 1 * CELL_H + CELL_H / 2 + 5}
                  fill="#15803D"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Consolas, Source Code Pro, monospace"
                >
                  G1
                </text>
              </g>
            )}

            {showGroup(2) && (
              <g opacity={groupOpacity(2)} style={{ transition: 'opacity 220ms ease' }}>
                <rect
                  x={GRID_X + 2 * CELL_W + 18}
                  y={GRID_Y + 1 * CELL_H + 6}
                  width={CELL_W - 36}
                  height={CELL_H * 2 - 12}
                  rx="16"
                  fill="#4F46E5"
                  fillOpacity="0.14"
                  stroke="#4F46E5"
                  strokeWidth="3.2"
                />
                <text
                  x={GRID_X + 2 * CELL_W + CELL_W / 2}
                  y={GRID_Y + 3 * CELL_H + 18}
                  fill="#4338CA"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Consolas, Source Code Pro, monospace"
                  textAnchor="middle"
                >
                  G2
                </text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
