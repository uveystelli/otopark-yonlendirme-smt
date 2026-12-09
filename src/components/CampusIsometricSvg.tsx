import React, { useEffect, useRef, useState } from 'react';
import { computeParkingOutputs } from '../data/projectData';

export type VehicleDispatchState = 'idle' | 'driving' | 'arrived';

export interface CampusIsometricSvgProps {
  A: boolean;
  B: boolean;
  C: boolean;
  D: boolean;
  dispatchState: VehicleDispatchState;
  runId?: number;
  onDriveComplete?: () => void;
  showController?: boolean;
  compact?: boolean;
  showClearanceTag?: boolean;
  revealDecisionAtGantry?: boolean;
}

const PATH_TO_DECISION = 'M 812 528 L 812 426';
const PATH_OPEN_AFTER_DECISION =
  'M 812 426 L 812 374 C 812 346, 804 338, 772 338 L 592 338 C 556 338, 540 326, 540 288';
const PATH_COVERED_AFTER_DECISION = 'M 812 426 L 812 122';

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function sampleSvgPath(
  pathEl: SVGPathElement | null,
  t: number,
  fallback: { x: number; y: number; angle: number },
): { x: number; y: number; angle: number } {
  if (!pathEl) return fallback;
  const totalLen = pathEl.getTotalLength();
  if (totalLen <= 0) return fallback;
  const clamped = Math.max(0, Math.min(1, t));
  const dist = clamped * totalLen;
  const pt = pathEl.getPointAtLength(dist);
  const pPrev = pathEl.getPointAtLength(Math.max(0, dist - 2.5));
  const pNext = pathEl.getPointAtLength(Math.min(totalLen, dist + 2.5));
  const angle = (Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * 180) / Math.PI;
  return { x: pt.x, y: pt.y, angle };
}

export const CampusIsometricSvg: React.FC<CampusIsometricSvgProps> = ({
  A,
  B,
  C,
  D,
  dispatchState,
  runId = 0,
  onDriveComplete,
  showController = false,
  compact = false,
  showClearanceTag = false,
  revealDecisionAtGantry = false,
}) => {
  const { Y1, Y2 } = computeParkingOutputs(A, B, C, D);
  const isLongVehicle = !C;

  const entryPathRef = useRef<SVGPathElement | null>(null);
  const openPathRef = useRef<SVGPathElement | null>(null);
  const coveredPathRef = useRef<SVGPathElement | null>(null);
  const onCompleteRef = useRef(onDriveComplete);
  onCompleteRef.current = onDriveComplete;

  const [carPose, setCarPose] = useState<{ x: number; y: number; angle: number }>({
    x: 812,
    y: 528,
    angle: -90,
  });
  const [phase, setPhase] = useState<'idle' | 'approach' | 'decision' | 'routing' | 'done'>('idle');

  useEffect(() => {
    if (dispatchState === 'idle') {
      setCarPose({ x: 812, y: 528, angle: -90 });
      setPhase('idle');
      return;
    }

    if (dispatchState === 'arrived') {
      if (Y1) {
        setCarPose(sampleSvgPath(openPathRef.current, 1, { x: 540, y: 288, angle: -90 }));
      } else if (Y2) {
        setCarPose(sampleSvgPath(coveredPathRef.current, 1, { x: 812, y: 122, angle: -90 }));
      } else {
        setCarPose({ x: 812, y: 426, angle: -90 });
      }
      setPhase('done');
      return;
    }

    let rafId = 0;
    let startTs: number | null = null;

    const approachMs = 1350;
    const decisionPauseMs = 750;
    const routingMs = Y1 ? 3100 : Y2 ? 2700 : 0;
    const totalMs = approachMs + decisionPauseMs + routingMs;

    setCarPose({ x: 812, y: 528, angle: -90 });
    setPhase('approach');

    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;

      if (elapsed < approachMs) {
        const t = easeInOutSine(elapsed / approachMs);
        setCarPose(sampleSvgPath(entryPathRef.current, t, { x: 812, y: 477, angle: -90 }));
        setPhase('approach');
      } else if (elapsed < approachMs + decisionPauseMs) {
        setCarPose({ x: 812, y: 426, angle: -90 });
        setPhase('decision');
      } else if (routingMs > 0 && elapsed < totalMs) {
        const rawT = (elapsed - approachMs - decisionPauseMs) / routingMs;
        const t = easeInOutCubic(rawT);
        const targetPath = Y1 ? openPathRef.current : coveredPathRef.current;
        setCarPose(sampleSvgPath(targetPath, t, { x: 812, y: 426, angle: -90 }));
        setPhase('routing');
      } else {
        if (Y1) {
          setCarPose(sampleSvgPath(openPathRef.current, 1, { x: 540, y: 288, angle: -90 }));
        } else if (Y2) {
          setCarPose(sampleSvgPath(coveredPathRef.current, 1, { x: 812, y: 122, angle: -90 }));
        } else {
          setCarPose({ x: 812, y: 426, angle: -90 });
        }
        setPhase('done');
        onCompleteRef.current?.();
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [dispatchState, runId, Y1, Y2]);

  const decisionLit =
    !revealDecisionAtGantry || phase === 'decision' || phase === 'routing' || phase === 'done';
  const showY1Lit = decisionLit && Y1;
  const showY2Lit = decisionLit && Y2;
  const showNoSpaceBanner =
    decisionLit && !Y1 && !Y2 && (phase === 'decision' || phase === 'done' || !revealDecisionAtGantry);

  const topRowStalls = [
    { x: 476, occupied: true, color: '#CBD5E1' },
    { x: 540, occupied: !A, color: '#94A3B8' },
    { x: 604, occupied: true, color: '#94A3B8' },
    { x: 668, occupied: true, color: '#E2E8F0' },
  ];
  const bottomRowStalls = [
    { x: 476, occupied: true, color: '#94A3B8' },
    { x: 540, occupied: true, color: '#CBD5E1' },
    { x: 604, occupied: true, color: '#E2E8F0' },
    { x: 668, occupied: true, color: '#94A3B8' },
  ];

  return (
    <svg
      viewBox="0 0 960 560"
      className="w-full h-full select-none"
      role="img"
      aria-label="Kavramsal otopark yerleşim ve yönlendirme görünümü"
    >
      <defs>
        <linearGradient id="siteGroundGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E1C31" />
          <stop offset="100%" stopColor="#0A1525" />
        </linearGradient>
        <linearGradient id="asphaltGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D2A3D" />
          <stop offset="100%" stopColor="#172233" />
        </linearGradient>
        <linearGradient id="lawnGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#163B2F" />
          <stop offset="100%" stopColor="#112E24" />
        </linearGradient>
        <linearGradient id="binaBoxGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E3048" />
          <stop offset="100%" stopColor="#14243A" />
        </linearGradient>
        <linearGradient id="garageRoofGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A3A52" />
          <stop offset="50%" stopColor="#1E2C40" />
          <stop offset="100%" stopColor="#152133" />
        </linearGradient>
        <filter id="signGlowGreen" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g fill="none" stroke="none">
        <path ref={entryPathRef} d={PATH_TO_DECISION} />
        <path ref={openPathRef} d={PATH_OPEN_AFTER_DECISION} />
        <path ref={coveredPathRef} d={PATH_COVERED_AFTER_DECISION} />
      </g>

      <rect width="960" height="560" rx="14" fill="url(#siteGroundGrad)" />

      <g opacity="0.11" stroke="#38BDF8" strokeWidth="0.6">
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`vx-${i}`} x1={i * 52} y1="0" x2={i * 52} y2="560" />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 52} x2="960" y2={i * 52} />
        ))}
      </g>

      <rect x="18" y="18" width="924" height="524" rx="12" fill="#122238" stroke="#223854" strokeWidth="1.4" />

      <rect x="28" y="28" width="374" height="504" rx="10" fill="url(#lawnGrad)" stroke="#1E4D3E" strokeWidth="1" />
      <rect x="412" y="28" width="166" height="198" rx="8" fill="url(#lawnGrad)" stroke="#1E4D3E" strokeWidth="1" />
      <rect x="412" y="452" width="332" height="80" rx="8" fill="url(#lawnGrad)" stroke="#1E4D3E" strokeWidth="1" />

      <rect x="366" y="42" width="38" height="476" rx="4" fill="#243449" stroke="#334863" strokeWidth="1" />

      {/* LEFT: CLEAN MINIMALIST BİNA BOX */}
      <g id="bina-building-box">
        <rect x="64" y="64" width="286" height="438" rx="14" fill="#060D1A" opacity="0.45" />
        <rect
          x="54"
          y="54"
          width="286"
          height="438"
          rx="14"
          fill="url(#binaBoxGrad)"
          stroke="#475569"
          strokeWidth="2"
        />
        <rect
          x="68"
          y="68"
          width="258"
          height="410"
          rx="9"
          fill="none"
          stroke="#2DD4BF"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <text
          x="197"
          y="286"
          fill="#F8FAFC"
          fontSize="50"
          fontWeight="700"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
          textAnchor="middle"
          letterSpacing="6"
        >
          BİNA
        </text>
      </g>

      <g id="yard-trees">
        {[
          { x: 446, y: 72, r: 16 },
          { x: 484, y: 112, r: 13 },
          { x: 536, y: 78, r: 15 },
          { x: 452, y: 174, r: 14 },
          { x: 458, y: 492, r: 14 },
          { x: 518, y: 494, r: 12 },
          { x: 696, y: 492, r: 14 },
        ].map((t, i) => (
          <g key={`tree-yard-${i}`}>
            <circle cx={t.x + 2} cy={t.y + 3} r={t.r} fill="#081C15" opacity="0.45" />
            <circle cx={t.x} cy={t.y} r={t.r} fill="#1B513E" stroke="#2D7A5E" strokeWidth="1" />
            <circle cx={t.x - 3} cy={t.y - 3} r={t.r * 0.42} fill="#349E76" opacity="0.45" />
          </g>
        ))}
      </g>

      {/* MAIN ENTRY ROAD & OPEN PARKING TURN */}
      <g id="road-infrastructure">
        <rect x="768" y="168" width="88" height="378" rx="4" fill="#334155" />
        <rect x="778" y="168" width="68" height="378" fill="url(#asphaltGrad)" />

        <rect x="718" y="304" width="66" height="68" fill="#334155" />
        <rect x="718" y="312" width="76" height="52" fill="url(#asphaltGrad)" />

        <line x1="812" y1="538" x2="812" y2="188" stroke="#475569" strokeWidth="2" strokeDasharray="10 10" />

        <g stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.7">
          <line x1="812" y1="504" x2="812" y2="480" />
          <polyline points="805,488 812,480 819,488" />
        </g>
        <g stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.72">
          <line x1="824" y1="364" x2="824" y2="338" />
          <polyline points="819,344 824,338 829,344" />
          <path d="M 800 364 L 800 344 Q 800 338 792 338 L 776 338" />
          <polyline points="782,333 776,338 782,343" />
        </g>
        <g stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.7">
          <line x1="812" y1="262" x2="812" y2="236" />
          <polyline points="805,244 812,236 819,244" />
        </g>

        <line x1="782" y1="408" x2="842" y2="408" stroke="#2DD4BF" strokeWidth="2" strokeDasharray="6 4" opacity="0.65" />
      </g>

      {/* OPEN PARKING LOT */}
      <g id="open-parking-lot">
        <rect
          x="426"
          y="238"
          width="310"
          height="200"
          rx="10"
          fill="#263549"
          stroke={showY1Lit ? '#22C55E' : '#3B4F6B'}
          strokeWidth={showY1Lit ? 2.4 : 1.4}
        />
        <rect x="434" y="246" width="298" height="184" rx="7" fill="#182436" />
        <rect x="720" y="312" width="22" height="52" fill="#182436" />

        <line x1="454" y1="338" x2="736" y2="338" stroke="#334155" strokeWidth="1.5" strokeDasharray="8 8" />

        {topRowStalls.map((slot, idx) => (
          <g key={`top-stall-${idx}`}>
            <rect
              x={slot.x - 26}
              y={256}
              width="52"
              height="56"
              rx="4"
              fill={slot.occupied ? '#1E2D42' : '#0E362B'}
              stroke={slot.occupied ? '#475569' : '#2DD4BF'}
              strokeWidth={slot.occupied ? 1.2 : 2}
              strokeDasharray={slot.occupied ? undefined : '5 3'}
            />
            <rect x={slot.x - 16} y={261} width="32" height="3.5" rx="1.5" fill="#64748B" />
            {slot.occupied ? (
              <g transform={`translate(${slot.x}, 286)`}>
                <rect x="-13" y="-21" width="26" height="42" rx="7" fill={slot.color} stroke="#334155" strokeWidth="1" />
                <rect x="-10" y="-11" width="20" height="19" rx="3" fill="#0F172A" opacity="0.78" />
                <rect x="-9" y="18" width="5" height="2.5" rx="0.8" fill="#EF4444" opacity="0.85" />
                <rect x="4" y="18" width="5" height="2.5" rx="0.8" fill="#EF4444" opacity="0.85" />
              </g>
            ) : (
              <text
                x={slot.x}
                y={290}
                fill="#2DD4BF"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Consolas, Source Code Pro, monospace"
                textAnchor="middle"
              >
                BOŞ
              </text>
            )}
          </g>
        ))}

        {bottomRowStalls.map((slot, idx) => (
          <g key={`bot-stall-${idx}`}>
            <rect
              x={slot.x - 26}
              y={364}
              width="52"
              height="56"
              rx="4"
              fill="#1E2D42"
              stroke="#475569"
              strokeWidth="1.2"
            />
            <rect x={slot.x - 16} y={411} width="32" height="3.5" rx="1.5" fill="#64748B" />
            <g transform={`translate(${slot.x}, 390)`}>
              <rect x="-13" y="-21" width="26" height="42" rx="7" fill={slot.color} stroke="#334155" strokeWidth="1" />
              <rect x="-10" y="-8" width="20" height="19" rx="3" fill="#0F172A" opacity="0.78" />
              <rect x="-9" y="-20" width="5" height="2.5" rx="0.8" fill="#EF4444" opacity="0.85" />
              <rect x="4" y="-20" width="5" height="2.5" rx="0.8" fill="#EF4444" opacity="0.85" />
            </g>
          </g>
        ))}

        <rect x="434" y="210" width="298" height="24" rx="5" fill="#0B1628" stroke="#334155" strokeWidth="1" />
        <text
          x="446"
          y="226"
          fill="#F8FAFC"
          fontSize="12"
          fontWeight="700"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
        >
          AÇIK OTOPARK
        </text>
        <text
          x="722"
          y="226"
          fill={A ? '#2DD4BF' : '#F87171'}
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Consolas, Source Code Pro, monospace"
          textAnchor="end"
        >
          {A ? 'A = 1 · BOŞ YER VAR' : 'A = 0 · TAMAMEN DOLU'}
        </text>
      </g>

      {/* COVERED PARKING GARAGE */}
      <g id="covered-parking-garage">
        <rect x="774" y="156" width="76" height="42" fill="#162234" stroke="#475569" strokeWidth="1" />
        <g stroke="#64748B" strokeWidth="2" fill="none" opacity="0.75">
          <polyline points="792,190 812,178 832,190" />
          <polyline points="792,178 812,166 832,178" />
        </g>

        <rect
          x="592"
          y="28"
          width="334"
          height="136"
          rx="10"
          fill="url(#garageRoofGrad)"
          stroke={showY2Lit ? '#22C55E' : '#475569'}
          strokeWidth={showY2Lit ? 2.6 : 1.5}
        />
        <g stroke="#334155" strokeWidth="2" opacity="0.65">
          {[626, 666, 706, 746, 876, 906].map((rx) => (
            <line key={`rib-${rx}`} x1={rx} y1="34" x2={rx} y2="158" />
          ))}
        </g>

        <rect x="776" y="100" width="72" height="64" rx="4" fill="#0B1422" stroke="#475569" strokeWidth="1.4" />
        <line
          x1="774"
          y1="164"
          x2="850"
          y2="164"
          stroke={!C ? '#F59E0B' : '#2DD4BF'}
          strokeWidth="4"
        />

        <rect
          x="608"
          y="46"
          width="154"
          height="98"
          rx="8"
          fill="#0B1628"
          stroke={B ? '#22C55E' : '#EF4444'}
          strokeWidth="1.5"
        />
        <text
          x="685"
          y="69"
          fill="#F8FAFC"
          fontSize="13"
          fontWeight="700"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
          textAnchor="middle"
        >
          KAPALI OTOPARK
        </text>
        <line x1="622" y1="79" x2="748" y2="79" stroke="#1E3A5F" strokeWidth="1" />
        <text
          x="685"
          y="101"
          fill={B ? '#4ADE80' : '#F87171'}
          fontSize="12"
          fontWeight="700"
          fontFamily="Consolas, Source Code Pro, monospace"
          textAnchor="middle"
        >
          {B ? 'B = 1 · BOŞ YER VAR' : 'B = 0 · DOLU'}
        </text>
        <text
          x="685"
          y="122"
          fill={!C ? '#FCD34D' : '#94A3B8'}
          fontSize="10"
          fontWeight="700"
          fontFamily="Consolas, Source Code Pro, monospace"
          textAnchor="middle"
        >
          {!C || showClearanceTag ? 'C = 0 · ARAÇ SIĞMIYOR' : 'Giriş Rampası ↑'}
        </text>
      </g>

      {/* ILLUMINATED GUIDANCE PATHS */}
      <path
        d={`${PATH_TO_DECISION} L 812 374 C 812 346, 804 338, 772 338 L 592 338 C 556 338, 540 326, 540 296`}
        fill="none"
        stroke={showY1Lit ? '#22C55E' : '#334155'}
        strokeWidth={showY1Lit ? 4.2 : 1.6}
        strokeDasharray={showY1Lit ? '12 8' : '4 8'}
        strokeLinecap="round"
        filter={showY1Lit ? 'url(#signGlowGreen)' : undefined}
        className={showY1Lit ? 'animate-dash-flow' : undefined}
        opacity={showY1Lit ? 0.95 : 0.35}
      />

      <path
        d={`${PATH_TO_DECISION} L 812 132`}
        fill="none"
        stroke={showY2Lit ? '#22C55E' : '#334155'}
        strokeWidth={showY2Lit ? 4.2 : 1.6}
        strokeDasharray={showY2Lit ? '12 8' : '4 8'}
        strokeLinecap="round"
        filter={showY2Lit ? 'url(#signGlowGreen)' : undefined}
        className={showY2Lit ? 'animate-dash-flow' : undefined}
        opacity={showY2Lit ? 0.95 : 0.35}
      />

      {/* DUAL ILLUMINATED GUIDANCE GANTRY */}
      <g id="guidance-gantry" transform="translate(852, 372)">
        <line x1="-8" y1="34" x2="0" y2="34" stroke="#64748B" strokeWidth="3" />
        <rect x="0" y="-12" width="84" height="94" rx="8" fill="#0B1628" stroke="#475569" strokeWidth="1.4" />

        <rect
          x="6"
          y="-4"
          width="72"
          height="36"
          rx="5"
          fill={showY1Lit ? '#064E3B' : '#1E293B'}
          stroke={showY1Lit ? '#22C55E' : '#475569'}
          strokeWidth={showY1Lit ? 2 : 1}
          filter={showY1Lit ? 'url(#signGlowGreen)' : undefined}
        />
        <circle cx="17" cy="14" r="5" fill={showY1Lit ? '#22C55E' : '#64748B'} />
        <text x="27" y="12" fill={showY1Lit ? '#ECFDF5' : '#94A3B8'} fontSize="10.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">
          Y₁={showY1Lit ? '1' : '0'}
        </text>
        <text x="27" y="24" fill={showY1Lit ? '#A7F3D0' : '#64748B'} fontSize="9" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">
          ← AÇIK
        </text>

        <rect
          x="6"
          y="39"
          width="72"
          height="36"
          rx="5"
          fill={showY2Lit ? '#064E3B' : '#1E293B'}
          stroke={showY2Lit ? '#22C55E' : '#475569'}
          strokeWidth={showY2Lit ? 2 : 1}
          filter={showY2Lit ? 'url(#signGlowGreen)' : undefined}
        />
        <circle cx="17" cy="57" r="5" fill={showY2Lit ? '#22C55E' : '#64748B'} />
        <text x="27" y="55" fill={showY2Lit ? '#ECFDF5' : '#94A3B8'} fontSize="10.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">
          Y₂={showY2Lit ? '1' : '0'}
        </text>
        <text x="27" y="67" fill={showY2Lit ? '#A7F3D0' : '#64748B'} fontSize="9" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">
          ↑ KAPALI
        </text>
      </g>

      {/* Entrance Gate Badge */}
      <g transform="translate(854, 496)">
        <rect x="0" y="0" width="76" height="32" rx="6" fill="#0B1628" stroke="#2DD4BF" strokeWidth="1.2" />
        <text x="38" y="15" fill="#2DD4BF" fontSize="11" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" textAnchor="middle">
          GİRİŞ ↑
        </text>
        <text x="38" y="26" fill="#94A3B8" fontSize="8.5" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
          {isLongVehicle ? '5,20 m' : '4,20 m'}
        </text>
      </g>

      {/* ENTERING VEHICLE */}
      <g transform={`translate(${carPose.x}, ${carPose.y}) rotate(${carPose.angle})`}>
        <polygon
          points={isLongVehicle ? '25,-7 62,-17 62,17 25,7' : '19,-6 52,-14 52,14 19,6'}
          fill="#FEF08A"
          opacity="0.18"
        />
        {isLongVehicle ? (
          <g>
            <rect x="-26" y="-11" width="52" height="22" rx="5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
            <rect x="-16" y="-8.5" width="30" height="17" rx="3" fill="#0F172A" opacity="0.82" />
            <rect x="15" y="-8" width="6" height="16" rx="1.5" fill="#38BDF8" opacity="0.55" />
            <rect x="24" y="-8" width="2.5" height="4" rx="1" fill="#FEF9C3" />
            <rect x="24" y="4" width="2.5" height="4" rx="1" fill="#FEF9C3" />
            <rect x="-26.5" y="-8" width="2" height="4" rx="0.5" fill="#EF4444" />
            <rect x="-26.5" y="4" width="2" height="4" rx="0.5" fill="#EF4444" />
          </g>
        ) : (
          <g>
            <rect x="-20" y="-9.5" width="40" height="19" rx="6" fill="#F8FAFC" stroke="#2DD4BF" strokeWidth="1.3" />
            <rect x="-10" y="-7" width="18" height="14" rx="3" fill="#0F172A" opacity="0.82" />
            <rect x="18" y="-6.5" width="2.5" height="3.5" rx="1" fill="#FEF9C3" />
            <rect x="18" y="3" width="2.5" height="3.5" rx="1" fill="#FEF9C3" />
            <rect x="-20.5" y="-6.5" width="2" height="3.5" rx="0.5" fill="#EF4444" />
            <rect x="-20.5" y="3" width="2" height="3.5" rx="0.5" fill="#EF4444" />
          </g>
        )}
      </g>

      {showNoSpaceBanner && (
        <g transform="translate(546, 468)">
          <rect x="0" y="0" width="214" height="36" rx="7" fill="#3B1A13" stroke="#F59E0B" strokeWidth="1.5" />
          <text
            x="107"
            y="22"
            fill="#FDE68A"
            fontSize="12"
            fontWeight="700"
            fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
            textAnchor="middle"
          >
            Uygun park yeri bulunamadı
          </text>
        </g>
      )}

      {showController && !compact && (
        <g transform="translate(420, 36)">
          <rect
            x="0"
            y="0"
            width="156"
            height="146"
            rx="9"
            fill="#0B1628"
            fillOpacity="0.94"
            stroke="#2DD4BF"
            strokeWidth="1.3"
          />
          <text x="12" y="21" fill="#2DD4BF" fontSize="10" fontWeight="700" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif" letterSpacing="0.5">
            MANTIK KONTROLÜ
          </text>
          <line x1="12" y1="29" x2="144" y2="29" stroke="#1E3A5F" strokeWidth="1" />
          <g fontFamily="Consolas, Source Code Pro, monospace" fontSize="10.5" fill="#CBD5E1">
            <text x="12" y="48">A (Açık) = <tspan fill={A ? '#2DD4BF' : '#94A3B8'} fontWeight="700">{A ? 1 : 0}</tspan></text>
            <text x="12" y="65">B (Kapalı) = <tspan fill={B ? '#2DD4BF' : '#94A3B8'} fontWeight="700">{B ? 1 : 0}</tspan></text>
            <text x="12" y="82">C (Sığar) = <tspan fill={C ? '#2DD4BF' : '#F59E0B'} fontWeight="700">{C ? 1 : 0}</tspan></text>
            <text x="12" y="99">D (Tercih) = <tspan fill={D ? '#2DD4BF' : '#94A3B8'} fontWeight="700">{D ? 1 : 0}</tspan></text>
          </g>
          <line x1="12" y1="109" x2="144" y2="109" stroke="#1E3A5F" strokeWidth="1" />
          <text x="12" y="128" fill={showY1Lit ? '#4ADE80' : '#94A3B8'} fontSize="10.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">
            Y₁={showY1Lit ? 1 : 0}
          </text>
          <text x="80" y="128" fill={showY2Lit ? '#4ADE80' : '#94A3B8'} fontSize="10.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">
            Y₂={showY2Lit ? 1 : 0}
          </text>
        </g>
      )}

      {!compact && (
        <text
          x="36"
          y="550"
          fill="#64748B"
          fontSize="10.5"
          fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif"
        >
          Proje anlatımı için hazırlanmış kavramsal otopark yerleşim tasarımıdır.
        </text>
      )}
    </svg>
  );
};
