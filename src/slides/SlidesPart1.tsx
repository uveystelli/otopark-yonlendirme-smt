import React, { useState } from 'react';
import { RotateCcw, Play } from 'lucide-react';
import {
  TEAM_MEMBERS,
  TRUTH_TABLE,
} from '../data/projectData';
import { SlideHeader } from '../components/SlideChrome';
import { CampusIsometricSvg, type VehicleDispatchState } from '../components/CampusIsometricSvg';
import { Y1, Y2 } from '../components/MathText';
import type { CellEntry } from '../components/KarnaughMap';

/* ============================================================================
   SLIDE 1 — KAPAK (CLEAN ACADEMIC TONAL GRADIENT — ZERO "KAMPÜS")
============================================================================ */
export const Slide01Cover: React.FC = () => {
  return (
    <div
      className="relative w-full h-full text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 85% 90% at 86% 18%, #1C3557 0%, #12243D 42%, #0B1628 84%, #08101E 100%)',
      }}
    >
      <div className="absolute inset-0 blueprint-grid-dark opacity-70" />

      <svg
        viewBox="0 0 1600 900"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="coverLineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#coverLineGrad)" strokeWidth="1.2">
          <rect x="1030" y="128" width="450" height="620" rx="18" strokeOpacity="0.32" />
          <rect x="1062" y="160" width="386" height="556" rx="12" strokeOpacity="0.18" />
          <line x1="1062" y1="340" x2="1448" y2="340" strokeOpacity="0.22" />
          <line x1="1062" y1="530" x2="1448" y2="530" strokeOpacity="0.22" />
        </g>

        <g transform="translate(1105, 222)" opacity="0.72">
          {[
            { label: 'A', y: 40 },
            { label: 'B', y: 120 },
            { label: 'C', y: 200 },
            { label: 'D', y: 280 },
          ].map((pin) => (
            <g key={pin.label}>
              <rect x="0" y={pin.y - 16} width="38" height="32" rx="6" fill="#0B1628" stroke="#2DD4BF" strokeOpacity="0.55" strokeWidth="1.4" />
              <text x="19" y={pin.y + 5} fill="#2DD4BF" fontSize="15" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
                {pin.label}
              </text>
              <line x1="38" y1={pin.y} x2="112" y2={pin.y} stroke="#475569" strokeWidth="1.5" />
            </g>
          ))}

          <rect x="112" y="20" width="110" height="280" rx="12" fill="#0E1D34" stroke="#334155" strokeWidth="1.6" />
          <text x="167" y="148" fill="#E2E8F0" fontSize="13.5" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            4 GİRİŞ
          </text>
          <line x1="136" y1="162" x2="198" y2="162" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="1.2" />
          <text x="167" y="182" fill="#94A3B8" fontSize="13.5" fontWeight="600" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            2 ÇIKIŞ
          </text>

          <line x1="222" y1="112" x2="278" y2="112" stroke="#2DD4BF" strokeWidth="1.8" />
          <rect x="278" y="92" width="54" height="40" rx="8" fill="#0D2F33" stroke="#2DD4BF" strokeWidth="1.5" />
          <text x="305" y="117" fill="#2DD4BF" fontSize="16" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            Y₁
          </text>

          <line x1="222" y1="208" x2="278" y2="208" stroke="#22C55E" strokeWidth="1.8" />
          <rect x="278" y="188" width="54" height="40" rx="8" fill="#0C2E21" stroke="#22C55E" strokeWidth="1.5" />
          <text x="305" y="213" fill="#4ADE80" fontSize="16" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            Y₂
          </text>

          <text x="166" y="388" fill="#94A3B8" fontSize="13.5" fontFamily="Consolas, Source Code Pro, monospace" textAnchor="middle">
            2⁴ = 16 Kombinasyon · 11 Mantık Kapısı
          </text>
        </g>
      </svg>

      <div className="relative z-10 h-full px-16 pt-12 pb-16 flex flex-col justify-between max-w-[960px]">
        <div className="space-y-1.5">
          <div className="text-[17px] font-bold tracking-wide text-[#2DD4BF]">
            İstanbul Kent Üniversitesi / Bilgisayar Mühendisliği Bölümü
          </div>
          <div className="flex items-center gap-2.5 text-[16px] text-slate-300 font-semibold">
            <span>Sayısal Mantık Devreleri</span>
            <span aria-hidden="true">·</span>
            <span>Proje 1</span>
          </div>
        </div>

        <div className="my-auto py-6">
          <div className="w-16 h-[3px] bg-[#2DD4BF] mb-7" />
          <h1 className="font-display font-bold text-[62px] leading-[1.08] tracking-tight text-white [text-wrap:balance]">
            Otoparkta Yer Yönlendirmesi
          </h1>
          <p className="mt-5 font-display text-[25px] font-normal text-slate-300 tracking-tight">
            Kombinasyonel devre tasarımı
          </p>
        </div>

        <div className="pt-6 border-t border-white/15">
          <div className="text-[13px] font-bold tracking-wider text-slate-400 mb-3">
            EKİP
          </div>
          <ul className="grid grid-cols-1 gap-1.5 text-[18px] leading-snug font-semibold text-slate-100">
            {TEAM_MEMBERS.map((member) => (
              <li key={member} className="tracking-wide">
                {member}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 2 — SİSTEMİN GERÇEK HAYATTAKİ KARŞILIĞI
============================================================================ */
export const Slide02RealLifeSystem: React.FC = () => {
  const [demoMode, setDemoMode] = useState<'open' | 'covered'>('open');
  const [dispatchState, setDispatchState] = useState<VehicleDispatchState>('driving');
  const [runId, setRunId] = useState<number>(1);

  const demoInputs =
    demoMode === 'open'
      ? { A: true, B: true, C: true, D: false }
      : { A: true, B: true, C: true, D: true };

  const handleSelectMode = (nextMode: 'open' | 'covered') => {
    setDemoMode(nextMode);
    setDispatchState('driving');
    setRunId((r) => r + 1);
  };

  const handleReplay = () => {
    setDispatchState('driving');
    setRunId((r) => r + 1);
  };

  return (
    <div className="w-full h-full bg-[#0B1628] text-white px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={2}
        section="Sistem Genel Bakışı"
        title="Sistemin Gerçek Hayattaki Karşılığı"
        subtitle="Araç sağ alt girişten ana yola girer; karar noktasında ilgili yönlendirme lambası yanar ve araç yalnızca uygun otoparka yönelir."
        dark
        rightSlot={
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-[#14243A] border border-slate-700 rounded-lg">
              <button
                type="button"
                onClick={() => handleSelectMode('open')}
                className={`px-3 py-1.5 rounded-md text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  demoMode === 'open'
                    ? 'bg-[#2DD4BF] text-[#0B1628]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Açık Güzergâh (Y₁)
              </button>
              <button
                type="button"
                onClick={() => handleSelectMode('covered')}
                className={`px-3 py-1.5 rounded-md text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  demoMode === 'covered'
                    ? 'bg-[#22C55E] text-[#0B1628]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Kapalı Güzergâh (Y₂)
              </button>
            </div>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-600 bg-[#14243A] text-[13.5px] font-bold text-slate-100 hover:border-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              Tekrar Oynat
            </button>
          </div>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-9 rounded-2xl border border-slate-700/70 bg-[#091322] p-2.5 flex flex-col">
          <div className="flex-1 min-h-0">
            <CampusIsometricSvg
              A={demoInputs.A}
              B={demoInputs.B}
              C={demoInputs.C}
              D={demoInputs.D}
              dispatchState={dispatchState}
              runId={runId}
              onDriveComplete={() => setDispatchState('arrived')}
              showController={true}
              revealDecisionAtGantry={true}
            />
          </div>
        </div>

        <div className="col-span-3 flex flex-col justify-between gap-3.5">
          <div className="rounded-xl bg-[#14243A] border border-slate-700/70 p-4">
            <div className="text-[13.5px] font-bold text-[#2DD4BF] mb-2">
              1. Giriş ve Sensör Okuması
            </div>
            <p className="text-[14.5px] text-slate-300 leading-relaxed">
              Araç sağ alt girişten ana yola girer; <span className="font-mono-tech text-white">A, B, C, D</span> girişleri merkezi devreye aktarılır.
            </p>
          </div>

          <div className="rounded-xl bg-[#14243A] border border-slate-700/70 p-4">
            <div className="text-[13.5px] font-bold text-[#2DD4BF] mb-2">
              2. Karar ve Yönlendirme
            </div>
            <p className="text-[14.5px] text-slate-300 leading-relaxed">
              Yönlendirme tabelasında yalnızca bir lamba aktif olur: <strong className="text-white">Y₁</strong> için sola dönüşle açık otoparka, <strong className="text-white">Y₂</strong> için düz devam ederek kapalı rampaya geçilir.
            </p>
          </div>

          <div className="rounded-xl bg-[#14243A] border border-slate-700/70 p-4">
            <div className="text-[13.5px] font-bold text-[#22C55E] mb-2">
              Aktif Örnek Durum
            </div>
            <div className="font-mono-tech text-[13.5px] text-slate-200 space-y-1">
              <div>
                Giriş: A=1, B=1, C=1, D={demoInputs.D ? '1' : '0'}
              </div>
              <div className={demoMode === 'open' ? 'text-[#4ADE80] font-bold' : 'text-slate-400'}>
                Y₁ = {demoMode === 'open' ? '1 (← Açık · Aktif)' : '0 (Açık · Pasif)'}
              </div>
              <div className={demoMode === 'covered' ? 'text-[#4ADE80] font-bold' : 'text-slate-400'}>
                Y₂ = {demoMode === 'covered' ? '1 (↑ Kapalı · Aktif)' : '0 (Kapalı · Pasif)'}
              </div>
            </div>
          </div>

          <p className="text-[12.5px] text-slate-400 leading-relaxed">
            Bu yerleşim proje anlatımı için hazırlanmış kavramsal otopark planıdır.
          </p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 3 — PROBLEM ANALİZİ
============================================================================ */
export const Slide03ProblemAnalysis: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-10 pb-14 flex flex-col gap-7">
      <SlideHeader
        slideNumber={3}
        section="Çalışma Bölümü 1"
        title="Problem Analizi"
        subtitle="Otopark girişinde iki yönlendirme lambasının hangi gerçek hayat koşullarında yanması gerektiğinin incelenmesi."
      />

      <div className="grid grid-cols-2 gap-8 items-stretch">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="text-[13.5px] font-bold text-[#0F766E]">Çıkış 1 · Açık Otopark</div>
                <h3 className="text-[26px] font-display font-bold text-[#0B1628] mt-1">
                  Açık Alana Yönlendir
                </h3>
              </div>
              <div className="w-14 h-14 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center">
                <Y1 className="text-[22px] text-[#0F766E]" />
              </div>
            </div>

            <p className="mt-6 text-[20.5px] leading-[1.6] text-slate-800 font-normal">
              “Açık alanda yer varsa bu alanı gösteriniz. Ancak kapalı alanda da yer varsa, araç oraya sığıyorsa ve sürücü orayı tercih ediyorsa açık alanı göstermeyiniz.”
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-[15px] text-slate-600 flex items-center justify-between">
            <span>Temel koşul: Açık alanda boş yer bulunması</span>
            <span className="font-bold text-[#0F766E]">İstisna: Kapalı öncelikli durum</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="text-[13.5px] font-bold text-[#15803D]">Çıkış 2 · Kapalı Otopark</div>
                <h3 className="text-[26px] font-display font-bold text-[#0B1628] mt-1">
                  Kapalı Alana Yönlendir
                </h3>
              </div>
              <div className="w-14 h-14 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center">
                <Y2 className="text-[22px] text-[#15803D]" />
              </div>
            </div>

            <p className="mt-6 text-[20.5px] leading-[1.6] text-slate-800 font-normal">
              “Kapalı alanda yer varsa ve araç oraya sığıyorsa, sürücü bu alanı tercih ettiğinde veya açık alan dolu olduğunda kapalı alanı gösteriniz.”
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-[15px] text-slate-600 flex items-center justify-between">
            <span>Zorunlu şart: Kapalıda yer + fiziksel uygunluk</span>
            <span className="font-bold text-[#15803D]">Tetikleyici: Tercih veya açık dolu</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 flex-1 min-h-0">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <svg viewBox="0 0 220 96" className="w-full h-24">
            <rect x="8" y="10" width="204" height="76" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="20" y="24" width="44" height="50" rx="4" fill="#CBD5E1" />
            <rect x="28" y="32" width="28" height="34" rx="4" fill="#475569" />
            <rect x="88" y="24" width="44" height="50" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="110" y="53" fill="#0F766E" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Consolas, Source Code Pro, monospace">BOŞ</text>
            <rect x="156" y="24" width="44" height="50" rx="4" fill="#CBD5E1" />
            <rect x="164" y="32" width="28" height="34" rx="4" fill="#475569" />
          </svg>
          <div>
            <div className="font-display font-bold text-[17px] text-[#0B1628]">Açık Alan Kapasitesi</div>
            <div className="text-[14px] text-slate-600 mt-1">Açık otoparkta en az bir boş park yeri bulunması.</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <svg viewBox="0 0 220 96" className="w-full h-24">
            <rect x="8" y="10" width="204" height="76" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <path d="M 22 30 L 110 14 L 198 30" fill="none" stroke="#0B1628" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="34" y1="30" x2="34" y2="78" stroke="#64748B" strokeWidth="2.5" />
            <line x1="186" y1="30" x2="186" y2="78" stroke="#64748B" strokeWidth="2.5" />
            <rect x="54" y="42" width="44" height="34" rx="4" fill="#CBD5E1" />
            <rect x="118" y="42" width="48" height="34" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="142" y="63" fill="#15803D" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Consolas, Source Code Pro, monospace">BOŞ</text>
          </svg>
          <div>
            <div className="font-display font-bold text-[17px] text-[#0B1628]">Kapalı Alan Kapasitesi</div>
            <div className="text-[14px] text-slate-600 mt-1">Kapalı otopark içinde uygun park yerinin bulunması.</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <svg viewBox="0 0 220 96" className="w-full h-24">
            <rect x="8" y="10" width="204" height="76" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <line x1="158" y1="18" x2="158" y2="78" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M 30 62 L 34 44 L 62 32 L 114 32 L 132 46 L 146 49 L 146 62 Z" fill="#1E293B" />
            <circle cx="54" cy="64" r="8" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="122" cy="64" r="8" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
            <line x1="30" y1="78" x2="146" y2="78" stroke="#0F766E" strokeWidth="1.8" />
            <text x="184" y="52" fill="#B45309" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Consolas, Source Code Pro, monospace">SINIR</text>
          </svg>
          <div>
            <div className="font-display font-bold text-[17px] text-[#0B1628]">Fiziksel Uygunluk</div>
            <div className="text-[14px] text-slate-600 mt-1">Gelen aracın boyutlarının kapalı alana sığabilmesi.</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <svg viewBox="0 0 220 96" className="w-full h-24">
            <rect x="8" y="10" width="204" height="76" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="26" y="28" width="76" height="40" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="64" y="52" fill="#64748B" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">AÇIK</text>
            <rect x="118" y="28" width="76" height="40" rx="6" fill="#0B1628" stroke="#2DD4BF" strokeWidth="2" />
            <text x="156" y="52" fill="#2DD4BF" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">KAPALI</text>
          </svg>
          <div>
            <div className="font-display font-bold text-[17px] text-[#0B1628]">Sürücü Tercihi</div>
            <div className="text-[14px] text-slate-600 mt-1">Sürücünün girişte kapalı otoparkı tercih etmesi.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 4 — GİRİŞ VE ÇIKIŞ DEĞİŞKENLERİ
============================================================================ */
export const Slide04VariablesBlockDiagram: React.FC = () => {
  const inputs = [
    { sym: 'A', desc: 'Açık alanda yer var' },
    { sym: 'B', desc: 'Kapalı alanda yer var' },
    { sym: 'C', desc: 'Araç kapalı alana sığar' },
    { sym: 'D', desc: 'Sürücü kapalı alanı tercih ediyor' },
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-10 pb-14 flex flex-col justify-between gap-6">
      <SlideHeader
        slideNumber={4}
        section="Çalışma Bölümü 1"
        title="Giriş ve Çıkış Değişkenleri"
        subtitle="Sistemin dört ikili girişi ve iki ikili çıkışıyla kombinasyonel blok diyagram modeli."
      />

      <div className="flex-1 min-h-0 flex items-center">
        <div className="w-full grid grid-cols-12 items-center gap-0">
          <div className="col-span-4 space-y-4">
            <div className="text-[13.5px] font-bold tracking-wider text-slate-500 uppercase mb-1">
              Giriş Değişkenleri (4 Bit)
            </div>
            {inputs.map((item) => (
              <div
                key={item.sym}
                className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-11 h-11 rounded-lg bg-[#0B1628] text-[#2DD4BF] font-mono-tech font-bold text-[22px] flex items-center justify-center shrink-0">
                    {item.sym}
                  </span>
                  <span className="text-[18px] font-semibold text-[#0B1628] leading-snug">{item.desc}</span>
                </div>
                <span className="font-mono-tech text-[13px] text-slate-400 shrink-0 ml-2">0 / 1</span>
              </div>
            ))}
          </div>

          <div className="col-span-1 h-full flex items-center">
            <svg viewBox="0 0 90 360" className="w-full h-[340px]">
              {[48, 134, 222, 308].map((y, idx) => (
                <g key={`arr-l-${idx}`}>
                  <line x1="0" y1={y} x2="78" y2={y} stroke="#0B1628" strokeWidth="2.5" />
                  <polygon points={`76,${y - 6} 88,${y} 76,${y + 6}`} fill="#0B1628" />
                </g>
              ))}
            </svg>
          </div>

          <div className="col-span-3">
            <div className="h-[340px] rounded-2xl bg-[#0B1628] text-white border border-slate-700 p-7 flex flex-col justify-between items-center text-center shadow-lg">
              <div className="text-[13px] font-mono-tech text-[#2DD4BF] tracking-wider">
                4 GİRİŞ · 2 ÇIKIŞ
              </div>
              <div>
                <div className="font-display font-bold text-[27px] leading-tight">
                  Kombinasyonel Mantık Devresi
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700/80 text-[15px] text-slate-300 font-mono-tech space-y-1">
                  <div>0 = Hayır / Pasif</div>
                  <div>1 = Evet / Aktif</div>
                </div>
              </div>
              <div className="text-[13.5px] text-slate-400 font-medium">
                Hafıza elemanı içermez
              </div>
            </div>
          </div>

          <div className="col-span-1 h-full flex items-center">
            <svg viewBox="0 0 90 360" className="w-full h-[340px]">
              <line x1="0" y1="120" x2="78" y2="120" stroke="#0F766E" strokeWidth="2.8" />
              <polygon points="76,114 88,120 76,126" fill="#0F766E" />
              <line x1="0" y1="240" x2="78" y2="240" stroke="#15803D" strokeWidth="2.8" />
              <polygon points="76,234 88,240 76,246" fill="#15803D" />
            </svg>
          </div>

          <div className="col-span-3 space-y-8">
            <div className="bg-white border border-[#99F6E4] rounded-xl p-6">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-lg bg-[#F0FDFA] border border-[#5EEAD4] text-[#0F766E] flex items-center justify-center">
                  <Y1 className="text-[20px]" />
                </span>
                <span className="font-mono-tech text-[12.5px] text-[#0F766E] font-bold">Çıkış 1 · 0 / 1</span>
              </div>
              <div className="mt-3.5 font-display font-bold text-[19.5px] text-[#0B1628] leading-snug">
                Açık otoparka yönlendir
              </div>
              <div className="mt-1 text-[14px] text-slate-500">Açık otopark yönlendirme lambası</div>
            </div>

            <div className="bg-white border border-[#BBF7D0] rounded-xl p-6">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-lg bg-[#F0FDF4] border border-[#86EFAC] text-[#15803D] flex items-center justify-center">
                  <Y2 className="text-[20px]" />
                </span>
                <span className="font-mono-tech text-[12.5px] text-[#15803D] font-bold">Çıkış 2 · 0 / 1</span>
              </div>
              <div className="mt-3.5 font-display font-bold text-[19.5px] text-[#0B1628] leading-snug">
                Kapalı otoparka yönlendir
              </div>
              <div className="mt-1 text-[14px] text-slate-500">Kapalı otopark yönlendirme lambası</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl px-8 py-5 flex items-center justify-between gap-8">
        <div className="flex items-baseline gap-4 shrink-0">
          <span className="font-mono-tech font-bold text-[28px] text-[#0B1628]">
            2<sup className="text-[0.65em]">4</sup> = 16
          </span>
          <span className="text-[17.5px] font-bold text-slate-700">farklı giriş kombinasyonu</span>
        </div>
        <div className="h-8 w-px bg-slate-200 shrink-0" />
        <p className="text-[16.5px] text-slate-600 leading-snug">
          Kombinasyonel devre hafıza elemanı içermez; <Y1 className="text-[#0F766E]" /> ve <Y2 className="text-[#15803D]" /> çıkışları yalnızca <span className="font-mono-tech font-bold text-[#0B1628]">A, B, C, D</span> girişlerinin o andaki ikili değerlerine bağlıdır.
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 5 — DOĞRULUK TABLOSUNUN OLUŞTURULMASI (BOŞ ÇALIŞMA SLAYTI)
============================================================================ */
interface Slide05Props {
  entries: Record<string, CellEntry>;
  onToggleCell: (key: string) => void;
  onReset: () => void;
}

export const Slide05BlankTruthTable: React.FC<Slide05Props> = ({
  entries,
  onToggleCell,
  onReset,
}) => {
  const leftRows = TRUTH_TABLE.slice(0, 8);
  const rightRows = TRUTH_TABLE.slice(8, 16);

  const renderHalfTable = (rows: typeof TRUTH_TABLE) => (
    <table className="w-full border-collapse bg-white rounded-xl overflow-hidden border border-slate-300">
      <thead>
        <tr className="bg-[#0B1628] text-white font-mono-tech text-[17px]">
          <th className="py-3 px-3 text-center w-[64px] border-r border-slate-700">m</th>
          <th className="py-3 px-3 text-center w-[62px]">A</th>
          <th className="py-3 px-3 text-center w-[62px]">B</th>
          <th className="py-3 px-3 text-center w-[62px]">C</th>
          <th className="py-3 px-3 text-center w-[62px] border-r border-slate-700">D</th>
          <th className="py-3 px-3 text-center text-[#2DD4BF] w-[110px] border-r border-slate-700">
            Y<sub className="text-[0.7em]">1</sub>
          </th>
          <th className="py-3 px-3 text-center text-[#4ADE80] w-[110px]">
            Y<sub className="text-[0.7em]">2</sub>
          </th>
        </tr>
      </thead>
      <tbody className="font-mono-tech text-[21px]">
        {rows.map((row) => {
          const k1 = `${row.m}-Y1`;
          const k2 = `${row.m}-Y2`;
          const v1 = entries[k1] ?? '';
          const v2 = entries[k2] ?? '';
          return (
            <tr key={row.m} className="border-t border-slate-200 hover:bg-slate-50/70">
              <td className="py-2.5 px-3 text-center text-slate-500 font-bold text-[16px] border-r border-slate-200 bg-slate-50/70">
                {row.m}
              </td>
              <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.A}</td>
              <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.B}</td>
              <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.C}</td>
              <td className="py-2.5 px-3 text-center text-[#0B1628] border-r border-slate-300">{row.D}</td>
              <td className="p-1.5 border-r border-slate-200">
                <button
                  type="button"
                  onClick={() => onToggleCell(k1)}
                  aria-label={`m${row.m} Y1 hücresi: ${v1 || 'boş'}`}
                  className={`w-full h-[46px] rounded-lg border transition-colors font-mono-tech text-[22px] font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                    v1 === '1'
                      ? 'bg-[#CCFBF1] border-[#0D9488] text-[#0F766E]'
                      : v1 === '0'
                      ? 'bg-slate-100 border-slate-300 text-slate-600'
                      : 'bg-white border-dashed border-slate-300 text-slate-300 hover:border-[#0D9488] hover:bg-slate-50'
                  }`}
                >
                  {v1}
                </button>
              </td>
              <td className="p-1.5">
                <button
                  type="button"
                  onClick={() => onToggleCell(k2)}
                  aria-label={`m${row.m} Y2 hücresi: ${v2 || 'boş'}`}
                  className={`w-full h-[46px] rounded-lg border transition-colors font-mono-tech text-[22px] font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15803D] ${
                    v2 === '1'
                      ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D]'
                      : v2 === '0'
                      ? 'bg-slate-100 border-slate-300 text-slate-600'
                      : 'bg-white border-dashed border-slate-300 text-slate-300 hover:border-[#16A34A] hover:bg-slate-50'
                  }`}
                >
                  {v2}
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={5}
        section="Çalışma Bölümü 1 · Tahta Çalışma Alanı"
        title="Doğruluk Tablosunun Oluşturulması"
        subtitle="Dört girişin tüm kombinasyonları için açık ve kapalı otopark çıkışlarının belirlenmesi."
        rightSlot={
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Tabloyu Temizle
          </button>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-2 gap-8 items-center">
        {renderHalfTable(leftRows)}
        {renderHalfTable(rightRows)}
      </div>

      <div className="flex items-center justify-between text-[14.5px] text-slate-500 pt-1">
        <span>
          <strong className="text-slate-700">Girişler:</strong> A = Açık yer · B = Kapalı yer · C = Araç sığar · D = Kapalı tercih
        </span>
        <span>Boş çıkış hücrelerine tıklayarak boş → 0 → 1 değerleri arasında geçiş yapılabilir.</span>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 6 — TAMAMLANMIŞ DOĞRULUK TABLOSU
============================================================================ */
export const Slide06CompletedTruthTable: React.FC = () => {
  const leftRows = TRUTH_TABLE.slice(0, 8);
  const rightRows = TRUTH_TABLE.slice(8, 16);

  const renderHalfTable = (rows: typeof TRUTH_TABLE) => (
    <table className="w-full border-collapse bg-white rounded-xl overflow-hidden border border-slate-300">
      <thead>
        <tr className="bg-[#0B1628] text-white font-mono-tech text-[17px]">
          <th className="py-3 px-3 text-center w-[64px] border-r border-slate-700">m</th>
          <th className="py-3 px-3 text-center w-[62px]">A</th>
          <th className="py-3 px-3 text-center w-[62px]">B</th>
          <th className="py-3 px-3 text-center w-[62px]">C</th>
          <th className="py-3 px-3 text-center w-[62px] border-r border-slate-700">D</th>
          <th className="py-3 px-3 text-center text-[#2DD4BF] w-[110px] border-r border-slate-700">
            Y<sub className="text-[0.7em]">1</sub>
          </th>
          <th className="py-3 px-3 text-center text-[#4ADE80] w-[110px]">
            Y<sub className="text-[0.7em]">2</sub>
          </th>
        </tr>
      </thead>
      <tbody className="font-mono-tech text-[21px]">
        {rows.map((row) => (
          <tr
            key={row.m}
            className={`border-t border-slate-200 ${
              row.Y1 === 1
                ? 'bg-[#F0FDFA]/55'
                : row.Y2 === 1
                ? 'bg-[#F0FDF4]/60'
                : 'bg-white'
            }`}
          >
            <td className="py-2.5 px-3 text-center text-slate-500 font-bold text-[16px] border-r border-slate-200 bg-slate-50/70">
              {row.m}
            </td>
            <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.A}</td>
            <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.B}</td>
            <td className="py-2.5 px-3 text-center text-[#0B1628]">{row.C}</td>
            <td className="py-2.5 px-3 text-center text-[#0B1628] border-r border-slate-300">{row.D}</td>
            <td className="p-1.5 border-r border-slate-200">
              <div
                className={`w-full h-[46px] rounded-lg flex items-center justify-center font-mono-tech text-[22px] ${
                  row.Y1 === 1
                    ? 'bg-[#CCFBF1] text-[#0F766E] font-bold border border-[#2DD4BF]'
                    : 'text-slate-400 font-normal'
                }`}
              >
                {row.Y1}
              </div>
            </td>
            <td className="p-1.5">
              <div
                className={`w-full h-[46px] rounded-lg flex items-center justify-center font-mono-tech text-[22px] ${
                  row.Y2 === 1
                    ? 'bg-[#DCFCE7] text-[#15803D] font-bold border border-[#22C55E]'
                    : 'text-slate-400 font-normal'
                }`}
              >
                {row.Y2}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={6}
        section="Çalışma Bölümü 1 · Çözüm"
        title="Tamamlanmış Doğruluk Tablosu"
        subtitle="Tüm 16 giriş kombinasyonu için doğrulanan açık (Y₁) ve kapalı (Y₂) otopark çıkış değerleri."
      />

      <div className="flex-1 min-h-0 grid grid-cols-2 gap-8 items-center">
        {renderHalfTable(leftRows)}
        {renderHalfTable(rightRows)}
      </div>

      <div className="flex items-center justify-between text-[15px] text-slate-600 pt-1">
        <div className="flex items-center gap-6">
          <span>
            <strong className="text-[#0F766E] font-mono-tech">Y₁ = 1</strong> · 7 satır (m8–m14)
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#15803D] font-mono-tech">Y₂ = 1</strong> · 3 satır (m6, m7, m15)
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-slate-700 font-mono-tech">0, 0</strong> · 6 satır (m0–m5)
          </span>
        </div>
        <span className="font-bold text-[#0B1628]">
          Hiçbir giriş kombinasyonunda iki yönlendirme lambası aynı anda 1 olmaz.
        </span>
      </div>
    </div>
  );
};
