import React, { useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { TRUTH_TABLE, Y1_MINTERMS, Y2_MINTERMS } from '../data/projectData';
import { SlideHeader } from '../components/SlideChrome';
import {
  Bar,
  MintermExpr,
  Y1,
  Y2,
  Y1SimplifiedExpr,
  Y2SimplifiedExpr,
} from '../components/MathText';
import { KarnaughMap, type CellEntry } from '../components/KarnaughMap';

const CompactTruthTable: React.FC<{
  hoveredM?: number | null;
  onHoverM?: (m: number | null) => void;
}> = ({ hoveredM = null, onHoverM }) => (
  <table className="w-full border-collapse bg-white rounded-xl overflow-hidden border border-slate-300 text-[13.5px] font-mono-tech">
    <thead>
      <tr className="bg-[#0B1628] text-white">
        <th className="py-1.5 px-2 text-center border-r border-slate-700">m</th>
        <th className="py-1.5 px-2 text-center">A</th>
        <th className="py-1.5 px-2 text-center">B</th>
        <th className="py-1.5 px-2 text-center">C</th>
        <th className="py-1.5 px-2 text-center border-r border-slate-700">D</th>
        <th className="py-1.5 px-2 text-center text-[#2DD4BF] border-r border-slate-700">Y₁</th>
        <th className="py-1.5 px-2 text-center text-[#4ADE80]">Y₂</th>
      </tr>
    </thead>
    <tbody>
      {TRUTH_TABLE.map((row) => {
        const isHovered = hoveredM === row.m;
        const rowBg = isHovered
          ? 'bg-amber-100/80'
          : row.Y1 === 1
          ? 'bg-[#F0FDFA]'
          : row.Y2 === 1
          ? 'bg-[#F0FDF4]'
          : 'bg-white';
        return (
          <tr
            key={row.m}
            onMouseEnter={onHoverM ? () => onHoverM(row.m) : undefined}
            onMouseLeave={onHoverM ? () => onHoverM(null) : undefined}
            className={`border-t border-slate-200 transition-colors ${rowBg} ${
              onHoverM ? 'cursor-pointer' : ''
            }`}
          >
            <td className="py-[5px] px-2 text-center text-slate-500 font-bold border-r border-slate-200">
              {row.m}
            </td>
            <td className="py-[5px] px-2 text-center">{row.A}</td>
            <td className="py-[5px] px-2 text-center">{row.B}</td>
            <td className="py-[5px] px-2 text-center">{row.C}</td>
            <td className="py-[5px] px-2 text-center border-r border-slate-300">{row.D}</td>
            <td
              className={`py-[5px] px-2 text-center border-r border-slate-200 ${
                row.Y1 === 1 ? 'text-[#0F766E] font-bold' : 'text-slate-400'
              }`}
            >
              {row.Y1}
            </td>
            <td
              className={`py-[5px] px-2 text-center ${
                row.Y2 === 1 ? 'text-[#15803D] font-bold' : 'text-slate-400'
              }`}
            >
              {row.Y2}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

export const Slide07BlankBooleanWorkspace: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={7}
        section="Çalışma Bölümü 2 · Tahta Çalışma Alanı"
        title="Boolean Denklemlerinin Oluşturulması"
        subtitle="Çıkışların 1 olduğu satırlardan minterm ifadelerinin ve kanonik Boolean denklemlerinin elde edilmesi."
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
        <div className="col-span-4 flex flex-col justify-center">
          <div className="text-[13px] font-bold text-slate-500 mb-2">
            Referans Doğruluk Tablosu (m0 – m15)
          </div>
          <CompactTruthTable />
        </div>

        <div className="col-span-8 flex flex-col justify-between gap-5">
          <div className="flex-1 bg-white rounded-2xl border border-slate-300 p-7 blueprint-grid flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[14.5px] font-bold text-[#0F766E]">
                Açık Otopark Çıkışı · Kanonik İfade Çalışma Alanı
              </span>
              <span className="font-mono-tech text-[13px] text-slate-400">Y₁ = 1 satırları</span>
            </div>
            <div className="space-y-6 my-auto py-2">
              <div className="font-mono-tech text-[24px] text-[#0B1628] flex items-center gap-3">
                <Y1 className="text-[#0F766E]" />
                <span>= Σm(</span>
                <span className="flex-1 border-b-2 border-dashed border-slate-300 h-7" />
                <span>)</span>
              </div>
              <div className="font-mono-tech text-[24px] text-[#0B1628] flex items-center gap-3">
                <Y1 className="text-[#0F766E]" />
                <span>=</span>
                <span className="flex-1 border-b-2 border-dashed border-slate-300 h-7" />
              </div>
              <div className="border-b-2 border-dashed border-slate-200 h-7 ml-14" />
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl border border-slate-300 p-7 blueprint-grid flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[14.5px] font-bold text-[#15803D]">
                Kapalı Otopark Çıkışı · Kanonik İfade Çalışma Alanı
              </span>
              <span className="font-mono-tech text-[13px] text-slate-400">Y₂ = 1 satırları</span>
            </div>
            <div className="space-y-6 my-auto py-2">
              <div className="font-mono-tech text-[24px] text-[#0B1628] flex items-center gap-3">
                <Y2 className="text-[#15803D]" />
                <span>= Σm(</span>
                <span className="flex-1 border-b-2 border-dashed border-slate-300 h-7" />
                <span>)</span>
              </div>
              <div className="font-mono-tech text-[24px] text-[#0B1628] flex items-center gap-3">
                <Y2 className="text-[#15803D]" />
                <span>=</span>
                <span className="flex-1 border-b-2 border-dashed border-slate-300 h-7" />
              </div>
            </div>
          </div>

          <div className="bg-slate-100/90 border border-slate-200 rounded-xl px-6 py-3.5 grid grid-cols-2 gap-x-8 gap-y-1 text-[14.5px] text-slate-700">
            <div>1. Değeri <strong className="font-mono-tech">0</strong> olan değişken terslenir (<Bar small>X</Bar>).</div>
            <div>3. Aynı satırdaki değişkenler <strong>AND</strong> ile birleştirilir.</div>
            <div>2. Değeri <strong className="font-mono-tech">1</strong> olan değişken olduğu gibi yazılır (X).</div>
            <div>4. Farklı mintermler <strong>OR</strong> (+) ile birleştirilir.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide08BooleanSolution: React.FC = () => {
  const [hoveredM, setHoveredM] = useState<number | null>(null);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={8}
        section="Çalışma Bölümü 2 · Çözüm"
        title="Boolean Denklemlerinin Çözümü"
        subtitle="Doğruluk tablosundan elde edilen minterm indisleri ve kanonik çarpımların toplamı (SOP) ifadeleri."
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
        <div className="col-span-4 flex flex-col justify-center">
          <div className="text-[13px] font-bold text-slate-500 mb-2">
            Satır üzerine gelerek ilgili mintermi vurgulayın
          </div>
          <CompactTruthTable hoveredM={hoveredM} onHoverM={setHoveredM} />
        </div>

        <div className="col-span-8 flex flex-col justify-between gap-5">
          <div className="bg-white rounded-2xl border border-[#99F6E4] p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-display font-bold text-[19.5px] text-[#0F766E]">
                Açık Otopark Çıkışı (Y₁)
              </span>
              <span className="font-mono-tech text-[15px] font-bold text-[#0F766E]">
                Y₁ = Σm(8, 9, 10, 11, 12, 13, 14)
              </span>
            </div>

            <div className="mt-5 font-mono-tech text-[22px] leading-[1.9] text-[#0B1628]">
              <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-2">
                <Y1 className="text-[#0F766E] mr-1" />
                <span className="text-slate-400">=</span>
                {Y1_MINTERMS.slice(0, 4).map((m, idx) => (
                  <React.Fragment key={m}>
                    <span
                      onMouseEnter={() => setHoveredM(m)}
                      onMouseLeave={() => setHoveredM(null)}
                      className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                        hoveredM === m ? 'bg-amber-200 text-[#0B1628]' : 'bg-[#F0FDFA] text-[#0B1628]'
                      }`}
                    >
                      <MintermExpr m={m} />
                    </span>
                    {idx < 3 && <span className="text-slate-400">+</span>}
                  </React.Fragment>
                ))}
              </div>
              <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-2 pl-12 mt-2">
                <span className="text-slate-400">+</span>
                {Y1_MINTERMS.slice(4).map((m, idx) => (
                  <React.Fragment key={m}>
                    <span
                      onMouseEnter={() => setHoveredM(m)}
                      onMouseLeave={() => setHoveredM(null)}
                      className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                        hoveredM === m ? 'bg-amber-200 text-[#0B1628]' : 'bg-[#F0FDFA] text-[#0B1628]'
                      }`}
                    >
                      <MintermExpr m={m} />
                    </span>
                    {idx < 2 && <span className="text-slate-400">+</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#BBF7D0] p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-display font-bold text-[19.5px] text-[#15803D]">
                Kapalı Otopark Çıkışı (Y₂)
              </span>
              <span className="font-mono-tech text-[15px] font-bold text-[#15803D]">
                Y₂ = Σm(6, 7, 15)
              </span>
            </div>

            <div className="mt-5 font-mono-tech text-[24px] leading-relaxed text-[#0B1628] flex items-baseline flex-wrap gap-x-3">
              <Y2 className="text-[#15803D] mr-1" />
              <span className="text-slate-400">=</span>
              {Y2_MINTERMS.map((m, idx) => (
                <React.Fragment key={m}>
                  <span
                    onMouseEnter={() => setHoveredM(m)}
                    onMouseLeave={() => setHoveredM(null)}
                    className={`px-2.5 py-0.5 rounded-md transition-colors cursor-pointer ${
                      hoveredM === m ? 'bg-amber-200 text-[#0B1628]' : 'bg-[#F0FDF4] text-[#0B1628]'
                    }`}
                  >
                    <MintermExpr m={m} />
                  </span>
                  {idx < Y2_MINTERMS.length - 1 && <span className="text-slate-400">+</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="bg-[#0B1628] text-white rounded-2xl px-7 py-5 flex items-center justify-between gap-6">
            <div>
              <div className="text-[13px] font-bold text-[#2DD4BF] tracking-wide">
                Örnek Minterm Dönüşümü · m8 Satırı
              </div>
              <div className="text-[15px] text-slate-300 mt-1">
                Satırdaki 1 değerleri doğrudan, 0 değerleri tümleyen (NOT) olarak yazılır.
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {[
                { v: 'A', b: '1', out: <span>A</span> },
                { v: 'B', b: '0', out: <Bar>B</Bar> },
                { v: 'C', b: '0', out: <Bar>C</Bar> },
                { v: 'D', b: '0', out: <Bar>D</Bar> },
              ].map((item) => (
                <div key={item.v} className="flex flex-col items-center bg-[#14243A] border border-slate-700 rounded-lg px-3.5 py-2 min-w-[54px]">
                  <span className="font-mono-tech text-[11px] text-slate-400">{item.v}={item.b}</span>
                  <span className="text-slate-500 text-[10px] leading-none my-0.5">↓</span>
                  <span className="font-mono-tech text-[19px] font-bold text-[#2DD4BF]">{item.out}</span>
                </div>
              ))}
              <ArrowRight className="w-5 h-5 text-slate-400" />
              <div className="px-4 py-2.5 rounded-lg bg-[#0F766E]/30 border border-[#2DD4BF]/60 font-mono-tech text-[22px] font-bold text-white">
                <MintermExpr m={8} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BlankKmapProps {
  values: Record<number, CellEntry>;
  onToggle: (m: number) => void;
  onReset: () => void;
}

export const Slide09BlankKmapY1: React.FC<BlankKmapProps> = ({ values, onToggle, onReset }) => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={9}
        section="Çalışma Bölümü 2 · Tahta Çalışma Alanı"
        title="Açık Otopark Karnaugh Haritasının Oluşturulması"
        subtitle="Y₁ çıkışının dört değişkenli Karnaugh haritasına aktarılması ve uygun grupların oluşturulması."
        rightSlot={
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Haritayı Temizle
          </button>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 py-5 px-4 h-full">
          <KarnaughMap outputKey="Y1" mode="blank" userValues={values} onCellToggle={onToggle} />
          <div className="text-[13.5px] text-slate-500 mt-1">
            Hücrelere tıklayarak boş → 0 → 1 değerleri arasında geçiş yapılabilir (Gray kod sırası: 00, 01, 11, 10).
          </div>
        </div>

        <div className="col-span-5 h-full flex flex-col justify-between gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-[14px] font-bold text-[#0F766E]">
              Önceki Aşamadan Elde Edilen Mintermler
            </div>
            <div className="mt-3 font-mono-tech text-[20px] font-bold text-[#0B1628]">
              Y₁ = Σm(8, 9, 10, 11, 12, 13, 14)
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono-tech text-[15px] text-slate-700">
              {Y1_MINTERMS.map((m) => (
                <div key={m} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <span className="text-slate-500">m{m}</span>
                  <span className="font-bold text-[#0B1628]">
                    <MintermExpr m={m} small />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl border border-slate-300 p-6 blueprint-grid flex flex-col justify-between">
            <div className="text-[14.5px] font-bold text-slate-600">
              Gruplandırma Sonucu Sadeleştirilmiş Denklem Alanı
            </div>
            <div className="my-auto font-mono-tech text-[26px] text-[#0B1628] flex items-center gap-3">
              <Y1 className="text-[#0F766E]" />
              <span>=</span>
              <span className="flex-1 border-b-2 border-dashed border-slate-300 h-8" />
            </div>
            <div className="text-[13.5px] text-slate-500">
              Komşu 1 hücreleri 2ⁿ (2, 4, 8) boyutlu en büyük dikdörtgen gruplar hâlinde birleştirilir.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide10SolvedKmapY1: React.FC = () => {
  const [stepCount, setStepCount] = useState<number>(3);
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);

  const visibleGroups = Array.from({ length: stepCount }, (_, i) => i + 1);

  const groups = [
    {
      id: 1,
      title: 'Grup 1 · Dörtlü Satır Grubu',
      minterms: 'm(8, 9, 10, 11)',
      fixed: 'A = 1, B = 0 sabit',
      eliminated: 'C ve D değişir → elenir',
      color: '#0D9488',
      bg: '#F0FDFA',
      border: '#99F6E4',
      term: (
        <>
          A<Bar>B</Bar>
        </>
      ),
    },
    {
      id: 2,
      title: 'Grup 2 · Dörtlü Blok Grubu',
      minterms: 'm(8, 9, 12, 13)',
      fixed: 'A = 1, C = 0 sabit',
      eliminated: 'B ve D değişir → elenir',
      color: '#2563EB',
      bg: '#EFF6FF',
      border: '#BFDBFE',
      term: (
        <>
          A<Bar>C</Bar>
        </>
      ),
    },
    {
      id: 3,
      title: 'Grup 3 · Kenar Komşuluğu (Sol ↔ Sağ)',
      minterms: 'm(8, 10, 12, 14)',
      fixed: 'A = 1, D = 0 sabit',
      eliminated: 'B ve C değişir → elenir',
      color: '#D97706',
      bg: '#FFFBEB',
      border: '#FDE68A',
      term: (
        <>
          A<Bar>D</Bar>
        </>
      ),
    },
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={10}
        section="Çalışma Bölümü 2 · Çözüm"
        title="Açık Otopark Karnaugh Haritasının Çözümü"
        subtitle="Üç adet dörtlü grup (kenar komşuluğu ve ortak hücre kesişimi dahil) ile Y₁ denkleminin sadeleştirilmesi."
        rightSlot={
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
            {[
              { label: '0', val: 0 },
              { label: 'G1', val: 1 },
              { label: 'G1–G2', val: 2 },
              { label: 'Tümü', val: 3 },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => setStepCount(btn.val)}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  stepCount === btn.val
                    ? 'bg-white text-[#0B1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1628]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 py-5 px-4 h-full">
          <KarnaughMap
            outputKey="Y1"
            mode="solution"
            visibleGroups={visibleGroups}
            highlightedGroup={hoveredGroup}
          />
          <div className="text-[13.5px] text-slate-500 mt-1">
            Ortak 1 hücreleri (m8, m9, m10, m12) birden fazla dörtlü gruba dahil edilebilir.
          </div>
        </div>

        <div className="col-span-5 h-full flex flex-col justify-between gap-3.5">
          <div className="space-y-3">
            {groups.map((g) => {
              const active = stepCount >= g.id;
              return (
                <div
                  key={g.id}
                  onMouseEnter={() => active && setHoveredGroup(g.id)}
                  onMouseLeave={() => setHoveredGroup(null)}
                  style={{
                    backgroundColor: active ? g.bg : '#FFFFFF',
                    borderColor: active ? g.border : '#E2E8F0',
                  }}
                  className={`rounded-xl border p-4 transition-all cursor-pointer ${
                    active ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display font-bold text-[15.5px]" style={{ color: g.color }}>
                        {g.title}
                      </div>
                      <div className="font-mono-tech text-[13px] text-slate-600 mt-0.5">
                        {g.minterms} · {g.fixed}
                      </div>
                      <div className="text-[13.5px] text-slate-500 mt-0.5">{g.eliminated}</div>
                    </div>
                    <div
                      className="font-mono-tech font-bold text-[26px] px-3.5 py-1.5 rounded-lg bg-white border"
                      style={{ color: g.color, borderColor: g.border }}
                    >
                      {g.term}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#0B1628] text-white rounded-2xl px-6 py-5 flex items-center justify-between">
            <div>
              <div className="text-[12.5px] font-bold text-[#2DD4BF] tracking-wide">
                NİHAİ SADELEŞTİRİLMİŞ DENKLEM
              </div>
              <div className="mt-1.5 text-[30px] text-white">
                <Y1SimplifiedExpr />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide11BlankKmapY2: React.FC<BlankKmapProps> = ({ values, onToggle, onReset }) => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={11}
        section="Çalışma Bölümü 3 · Tahta Çalışma Alanı"
        title="Kapalı Otopark Karnaugh Haritasının Oluşturulması"
        subtitle="Y₂ çıkışının dört değişkenli Karnaugh haritasına aktarılması ve uygun grupların oluşturulması."
        rightSlot={
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Haritayı Temizle
          </button>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 py-5 px-4 h-full">
          <KarnaughMap outputKey="Y2" mode="blank" userValues={values} onCellToggle={onToggle} />
          <div className="text-[13.5px] text-slate-500 mt-1">
            Hücrelere tıklayarak boş → 0 → 1 değerleri arasında geçiş yapılabilir (Gray kod sırası: 00, 01, 11, 10).
          </div>
        </div>

        <div className="col-span-5 h-full flex flex-col justify-between gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-[14px] font-bold text-[#15803D]">
              Önceki Aşamadan Elde Edilen Mintermler
            </div>
            <div className="mt-3 font-mono-tech text-[22px] font-bold text-[#0B1628]">
              Y₂ = Σm(6, 7, 15)
            </div>
            <div className="mt-5 space-y-2.5 font-mono-tech text-[17px] text-slate-700">
              {Y2_MINTERMS.map((m) => (
                <div key={m} className="px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <span className="text-slate-500 font-bold">m{m}</span>
                  <span className="font-bold text-[#0B1628]">
                    <MintermExpr m={m} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl border border-slate-300 p-6 blueprint-grid flex flex-col justify-between">
            <div className="text-[14.5px] font-bold text-slate-600">
              Gruplandırma Sonucu Sadeleştirilmiş Denklem Alanı
            </div>
            <div className="my-auto font-mono-tech text-[26px] text-[#0B1628] flex items-center gap-3">
              <Y2 className="text-[#15803D]" />
              <span>=</span>
              <span className="flex-1 border-b-2 border-dashed border-slate-300 h-8" />
            </div>
            <div className="text-[13.5px] text-slate-500">
              Ortak 1 hücresi komşu gruplarla paylaşılabilir; en az sayıda sade çarpım terimi hedeflenir.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide12SolvedKmapY2: React.FC = () => {
  const [stepCount, setStepCount] = useState<number>(2);
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);

  const visibleGroups = Array.from({ length: stepCount }, (_, i) => i + 1);

  const groups = [
    {
      id: 1,
      title: 'Grup 1 · Yatay İkili Grup',
      minterms: 'm(6, 7)',
      fixed: 'A = 0, B = 1, C = 1 sabit kalır',
      eliminated: 'D değişkeni (0 → 1) değiştiği için elenir',
      color: '#16A34A',
      bg: '#F0FDF4',
      border: '#BBF7D0',
      term: (
        <>
          <Bar>A</Bar>BC
        </>
      ),
    },
    {
      id: 2,
      title: 'Grup 2 · Dikey İkili Grup',
      minterms: 'm(7, 15)',
      fixed: 'B = 1, C = 1, D = 1 sabit kalır',
      eliminated: 'A değişkeni (0 → 1) değiştiği için elenir',
      color: '#4F46E5',
      bg: '#EEF2FF',
      border: '#C7D2FE',
      term: <>BCD</>,
    },
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={12}
        section="Çalışma Bölümü 3 · Çözüm"
        title="Kapalı Otopark Karnaugh Haritasının Çözümü"
        subtitle="İki adet kesişen ikili grup (m7 ortak hücresi) ile Y₂ denkleminin sadeleştirilmesi."
        rightSlot={
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
            {[
              { label: '0', val: 0 },
              { label: 'G1', val: 1 },
              { label: 'Tümü', val: 2 },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => setStepCount(btn.val)}
                className={`px-3.5 py-1.5 text-[13px] font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  stepCount === btn.val
                    ? 'bg-white text-[#0B1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1628]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 py-5 px-4 h-full">
          <KarnaughMap
            outputKey="Y2"
            mode="solution"
            visibleGroups={visibleGroups}
            highlightedGroup={hoveredGroup}
          />
          <div className="text-[13.5px] text-slate-500 mt-1">
            m7 hücresi (0111) hem yatay hem dikey ikili grubun kesişiminde yer alır.
          </div>
        </div>

        <div className="col-span-5 h-full flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {groups.map((g) => {
              const active = stepCount >= g.id;
              return (
                <div
                  key={g.id}
                  onMouseEnter={() => active && setHoveredGroup(g.id)}
                  onMouseLeave={() => setHoveredGroup(null)}
                  style={{
                    backgroundColor: active ? g.bg : '#FFFFFF',
                    borderColor: active ? g.border : '#E2E8F0',
                  }}
                  className={`rounded-xl border p-5 transition-all cursor-pointer ${
                    active ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-display font-bold text-[16.5px]" style={{ color: g.color }}>
                        {g.title}
                      </div>
                      <div className="font-mono-tech text-[14px] text-slate-700 font-bold mt-1">
                        {g.minterms}
                      </div>
                      <div className="text-[14.5px] text-slate-700 mt-1">{g.fixed}</div>
                      <div className="text-[13.5px] text-slate-500 mt-0.5">{g.eliminated}</div>
                    </div>
                    <div
                      className="font-mono-tech font-bold text-[28px] px-4 py-2 rounded-lg bg-white border shrink-0"
                      style={{ color: g.color, borderColor: g.border }}
                    >
                      {g.term}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#0B1628] text-white rounded-2xl px-6 py-5">
            <div className="text-[12.5px] font-bold text-[#4ADE80] tracking-wide">
              NİHAİ SADELEŞTİRİLMİŞ DENKLEM
            </div>
            <div className="mt-1.5 text-[32px] text-white">
              <Y2SimplifiedExpr />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide13FinalMathModel: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col justify-between gap-6">
      <SlideHeader
        slideNumber={13}
        section="Çalışma Bölümü 3 · Model Özeti"
        title="Nihai Matematiksel Model"
        subtitle="Karnaugh haritalarıyla elde edilen iki sadeleştirilmiş Boolean denklemi ve sistemin üç temel karar durumu."
      />

      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <span className="text-[14.5px] font-bold text-[#0F766E] tracking-wide">
              AÇIK OTOPARK YÖNLENDİRMESİ
            </span>
            <span className="font-mono-tech text-[13.5px] text-slate-500">3 çarpım terimi</span>
          </div>
          <div className="py-4 px-6 rounded-xl bg-[#0B1628] text-white text-center text-[36px]">
            <Y1SimplifiedExpr />
          </div>
          <svg viewBox="0 0 560 110" className="w-full h-[108px] rounded-lg bg-[#0F1E33]">
            <rect width="560" height="110" rx="8" fill="#0F1E33" />
            <line x1="20" y1="86" x2="540" y2="86" stroke="#334155" strokeWidth="2" />
            <rect x="44" y="34" width="76" height="46" rx="5" fill="#1E293B" stroke="#475569" />
            <rect x="54" y="46" width="56" height="22" rx="6" fill="#94A3B8" />
            <rect x="138" y="34" width="76" height="46" rx="5" fill="#0F382A" stroke="#2DD4BF" strokeWidth="2" strokeDasharray="5 3" />
            <text x="176" y="61" fill="#2DD4BF" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Consolas, Source Code Pro, monospace">BOŞ</text>
            <rect x="232" y="34" width="76" height="46" rx="5" fill="#1E293B" stroke="#475569" />
            <rect x="242" y="46" width="56" height="22" rx="6" fill="#CBD5E1" />
            <rect x="352" y="26" width="176" height="46" rx="8" fill="#064E3B" stroke="#22C55E" strokeWidth="2" />
            <circle cx="376" cy="49" r="8" fill="#22C55E" />
            <text x="396" y="45" fill="#ECFDF5" fontSize="14" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">Y₁ = 1 · AKTİF</text>
            <text x="396" y="61" fill="#A7F3D0" fontSize="11.5" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">Açık Otoparka Yönlendir</text>
          </svg>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <span className="text-[14.5px] font-bold text-[#15803D] tracking-wide">
              KAPALI OTOPARK YÖNLENDİRMESİ
            </span>
            <span className="font-mono-tech text-[13.5px] text-slate-500">2 çarpım terimi</span>
          </div>
          <div className="py-4 px-6 rounded-xl bg-[#0B1628] text-white text-center text-[36px]">
            <Y2SimplifiedExpr />
          </div>
          <svg viewBox="0 0 560 110" className="w-full h-[108px] rounded-lg bg-[#0F1E33]">
            <rect width="560" height="110" rx="8" fill="#0F1E33" />
            <polygon points="34,26 176,12 318,26 318,36 34,36" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="46" y1="36" x2="46" y2="86" stroke="#64748B" strokeWidth="4" />
            <line x1="306" y1="36" x2="306" y2="86" stroke="#64748B" strokeWidth="4" />
            <line x1="20" y1="86" x2="540" y2="86" stroke="#334155" strokeWidth="2" />
            <rect x="68" y="48" width="96" height="32" rx="4" fill="#1E293B" stroke="#475569" />
            <rect x="82" y="54" width="68" height="20" rx="5" fill="#CBD5E1" />
            <rect x="184" y="48" width="102" height="32" rx="4" fill="#0F382A" stroke="#22C55E" strokeWidth="2" strokeDasharray="5 3" />
            <text x="235" y="68" fill="#4ADE80" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Consolas, Source Code Pro, monospace">BOŞ</text>
            <rect x="352" y="26" width="176" height="46" rx="8" fill="#064E3B" stroke="#22C55E" strokeWidth="2" />
            <circle cx="376" cy="49" r="8" fill="#22C55E" />
            <text x="396" y="45" fill="#ECFDF5" fontSize="14" fontWeight="700" fontFamily="Consolas, Source Code Pro, monospace">Y₂ = 1 · AKTİF</text>
            <text x="396" y="61" fill="#A7F3D0" fontSize="11.5" fontFamily="Calibri, Carlito, Segoe UI, Arial, sans-serif">Kapalı Otoparka Yönlendir</text>
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[14.5px] font-bold text-[#0F766E]">Y₁ = 1 · Y₂ = 0</div>
            <div className="font-display font-bold text-[17.5px] text-[#0B1628] mt-1">Açık Otoparka Yönlendirme</div>
            <div className="text-[14px] text-slate-600 mt-0.5">7 giriş kombinasyonu (m8–m14)</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-[#CCFBF1] border border-[#2DD4BF] text-[#0F766E] font-mono-tech font-bold text-[15px] flex items-center justify-center shrink-0">
            1 / 0
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[14.5px] font-bold text-[#15803D]">Y₁ = 0 · Y₂ = 1</div>
            <div className="font-display font-bold text-[17.5px] text-[#0B1628] mt-1">Kapalı Otoparka Yönlendirme</div>
            <div className="text-[14px] text-slate-600 mt-0.5">3 giriş kombinasyonu (m6, m7, m15)</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-[#DCFCE7] border border-[#22C55E] text-[#15803D] font-mono-tech font-bold text-[15px] flex items-center justify-center shrink-0">
            0 / 1
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[14.5px] font-bold text-slate-500">Y₁ = 0 · Y₂ = 0</div>
            <div className="font-display font-bold text-[17.5px] text-[#0B1628] mt-1">Uygun Otopark Bulunmaması</div>
            <div className="text-[14px] text-slate-600 mt-0.5">6 giriş kombinasyonu (m0–m5)</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-300 text-slate-600 font-mono-tech font-bold text-[15px] flex items-center justify-center shrink-0">
            0 / 0
          </div>
        </div>
      </div>

      <div className="text-center text-[16px] font-bold text-[#0B1628] pt-1">
        Karşılıklı Dışlama Özelliği: İki yönlendirme lambası hiçbir giriş kombinasyonunda aynı anda aktif olamaz (<span className="font-mono-tech text-[#0F766E]">Y₁ · Y₂ = 0</span>).
      </div>
    </div>
  );
};
