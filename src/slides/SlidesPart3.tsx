import React, { useState } from 'react';
import {
  ExternalLink,
  Play,
  RotateCcw,
  Eye,
  EyeOff,
  FolderGit2,
  FileText,
  Image as ImageIcon,
  FileCode2,
  Lock,
} from 'lucide-react';
import {
  CIRCUITVERSE_REAL_IMAGE,
  GITHUB_REPO_FILES,
  TEAM_MEMBERS,
  computeParkingOutputs,
} from '../data/projectData';
import { SlideHeader } from '../components/SlideChrome';
import {
  Bar,
  Y1,
  Y2,
  Y1SimplifiedExpr,
  Y2SimplifiedExpr,
} from '../components/MathText';
import { LogicCircuitSvg, LogicGateSymbolsTray } from '../components/LogicCircuitSvg';
import { CampusIsometricSvg, type VehicleDispatchState } from '../components/CampusIsometricSvg';
import { VehicleDimensionSvg } from '../components/VehicleDimensionSvg';

export const Slide14BlankCircuitWorkspace: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-5">
      <SlideHeader
        slideNumber={14}
        section="Çalışma Bölümü 3 · Tahta Çalışma Alanı"
        title="Mantık Devresinin Tasarlanması"
        subtitle="Sadeleştirilmiş Boolean denklemlerinin mantık kapıları kullanılarak tek bir devreye dönüştürülmesi."
        rightSlot={
          <div className="flex items-center gap-6 bg-white border border-slate-200 rounded-xl px-5 py-2.5 text-[18px]">
            <Y1SimplifiedExpr className="text-[#0F766E]" />
            <span className="text-slate-300">|</span>
            <Y2SimplifiedExpr className="text-[#15803D]" />
          </div>
        }
      />

      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-300 blueprint-grid px-8 py-6 flex items-stretch justify-between">
        <div className="flex flex-col justify-around py-4 pr-6 border-r border-dashed border-slate-300">
          {['A', 'B', 'C', 'D'].map((pin) => (
            <div key={pin} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#0B1628] text-[#2DD4BF] font-mono-tech font-bold text-[22px] flex items-center justify-center">
                {pin}
              </div>
              <div className="w-8 h-[2.5px] bg-[#0B1628]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#0B1628]" />
            </div>
          ))}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
          <div className="text-[15.5px] font-semibold text-slate-400">
            Ortak girişler (A, B, C, D) ve standart mantık kapıları ile iki çıkışlı devre çizim alanı
          </div>
        </div>

        <div className="flex flex-col justify-around py-10 pl-6 border-l border-dashed border-slate-300">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0F766E]" />
            <div className="w-8 h-[2.5px] bg-[#0F766E]" />
            <div className="px-4 py-2.5 rounded-lg bg-[#F0FDFA] border-2 border-[#0D9488] text-[#0F766E]">
              <Y1 className="text-[22px]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
            <div className="w-8 h-[2.5px] bg-[#15803D]" />
            <div className="px-4 py-2.5 rounded-lg bg-[#F0FDF4] border-2 border-[#16A34A] text-[#15803D]">
              <Y2 className="text-[22px]" />
            </div>
          </div>
        </div>
      </div>

      <LogicGateSymbolsTray />
    </div>
  );
};

interface Slide15Props {
  circuitVerseUrl: string;
}

export const Slide15CompletedCircuit: React.FC<Slide15Props> = ({ circuitVerseUrl }) => {
  const [viewMode, setViewMode] = useState<'real' | 'vector'>('real');
  const [imgFailed, setImgFailed] = useState(false);
  const [traceInputs, setTraceInputs] = useState({ A: true, B: true, C: false, D: true });

  const handleTogglePin = (key: 'A' | 'B' | 'C' | 'D') => {
    setTraceInputs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-8 pb-14 flex flex-col gap-4">
      <SlideHeader
        slideNumber={15}
        section="Çalışma Bölümü 3 · Gerçek CircuitVerse Devresi"
        title="Tamamlanmış Mantık Devresi"
        subtitle="CircuitVerse üzerinde gerçekleştirilen dört ortak girişli, iki çıkışlı ve 11 mantık kapılı kombinasyonel devre."
        rightSlot={
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'real' ? 'vector' : 'real'))}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {viewMode === 'real' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              {viewMode === 'real' ? 'İnteraktif Sinyal Şeması' : 'CircuitVerse Görseline Dön'}
            </button>

            <a
              href={circuitVerseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1628] text-[#2DD4BF] font-display font-bold text-[14px] hover:bg-[#14243A] transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              CircuitVerse Devresini Aç
            </a>
          </div>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
        {viewMode === 'real' && !imgFailed ? (
          <>
            <div className="col-span-9 bg-white rounded-2xl border border-slate-300 p-4 flex items-center justify-center overflow-hidden">
              <img
                src={CIRCUITVERSE_REAL_IMAGE}
                alt="CircuitVerse üzerinde tasarlanan 4 girişli, 4 NOT, 5 AND, 2 OR kapılı ve 2 çıkışlı gerçek mantık devresi"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="col-span-3 h-full">
              <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-6">
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-[13px] font-bold text-[#0F766E] tracking-wide">
                    NİHAİ DENKLEMLER
                  </div>
                  <div className="mt-3.5 space-y-4">
                    <div className="px-4 py-4 rounded-xl bg-[#F0FDFA] border border-[#99F6E4]">
                      <div className="text-[12.5px] font-semibold text-[#0F766E] mb-1.5">
                        Açık Otopark Çıkışı
                      </div>
                      <div className="text-[21px]">
                        <Y1SimplifiedExpr className="text-[#0B1628]" />
                      </div>
                    </div>
                    <div className="px-4 py-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0]">
                      <div className="text-[12.5px] font-semibold text-[#15803D] mb-1.5">
                        Kapalı Otopark Çıkışı
                      </div>
                      <div className="text-[21px]">
                        <Y2SimplifiedExpr className="text-[#0B1628]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200/80">
                  <div className="text-[13px] font-bold text-slate-500 tracking-wide mb-3.5">
                    DEVRE BİLEŞENLERİ
                  </div>
                  <ul className="space-y-2.5 text-[15px] font-mono-tech text-slate-700">
                    <li className="flex justify-between">
                      <span>Ortak Giriş</span>
                      <strong className="text-[#0B1628]">4 (A, B, C, D)</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>NOT Kapısı</span>
                      <strong className="text-[#0B1628]">4 adet</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>AND Kapısı</span>
                      <strong className="text-[#0B1628]">5 adet</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>OR Kapısı</span>
                      <strong className="text-[#0B1628]">2 adet</strong>
                    </li>
                    <li className="flex justify-between pt-2.5 border-t border-slate-100">
                      <span>Çıkış Lambası</span>
                      <strong className="text-[#0F766E]">2 (Y₁, Y₂)</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="col-span-12 h-full">
            <LogicCircuitSvg
              traceMode={true}
              inputs={traceInputs}
              onToggleInput={handleTogglePin}
            />
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl px-6 py-3 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4 font-mono-tech text-[14px] font-bold text-[#0B1628] shrink-0">
          <span>4 Giriş</span>
          <span className="text-slate-300">·</span>
          <span>4 NOT</span>
          <span className="text-slate-300">·</span>
          <span>5 AND</span>
          <span className="text-slate-300">·</span>
          <span>2 OR</span>
          <span className="text-slate-300">·</span>
          <span className="text-[#0F766E]">2 Çıkış (Toplam 11 Kapı)</span>
        </div>
        <p className="text-[13px] text-slate-600 text-right leading-snug">
          Bu kapı sayısı seçilen iki seviyeli çarpımların toplamı (SOP) doğrudan gerçekleştirme yöntemine aittir; tüm olası devreler için en az kapı sayısı olduğu iddia edilmemektedir.
        </p>
      </div>
    </div>
  );
};

interface Slide16Props {
  circuitVerseUrl: string;
}

export const Slide16LiveSimulation: React.FC<Slide16Props> = ({ circuitVerseUrl }) => {
  const [A, setA] = useState<boolean>(true);
  const [B, setB] = useState<boolean>(true);
  const [C, setC] = useState<boolean>(true);
  const [D, setD] = useState<boolean>(false);
  const [dispatchState, setDispatchState] = useState<VehicleDispatchState>('idle');
  const [runId, setRunId] = useState<number>(0);

  const isDriving = dispatchState === 'driving';
  const { Y1: y1Active, Y2: y2Active } = computeParkingOutputs(A, B, C, D);
  const mintermIndex = (A ? 8 : 0) + (B ? 4 : 0) + (C ? 2 : 0) + (D ? 1 : 0);

  const toggleSwitch = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    if (isDriving) return;
    setter((v) => !v);
    if (dispatchState === 'arrived') {
      setDispatchState('idle');
    }
  };

  const handleDispatch = () => {
    if (isDriving) return;
    setDispatchState('driving');
    setRunId((r) => r + 1);
  };

  const handleReset = () => {
    setDispatchState('idle');
    setRunId((r) => r + 1);
  };

  const switches = [
    { key: 'A', label: 'Açık alanda yer var', value: A, setter: setA },
    { key: 'B', label: 'Kapalı alanda yer var', value: B, setter: setB },
    { key: 'C', label: 'Araç kapalı alana sığar', value: C, setter: setC },
    { key: 'D', label: 'Sürücü kapalıyı tercih ediyor', value: D, setter: setD },
  ];

  const decisionText = y1Active
    ? 'AÇIK OTOPARKA YÖNLENDİR (←)'
    : y2Active
    ? 'KAPALI OTOPARKA YÖNLENDİR (↑)'
    : 'UYGUN PARK YERİ BULUNAMADI';

  return (
    <div className="w-full h-full bg-[#0B1628] text-white px-14 pt-8 pb-14 flex flex-col gap-4">
      <SlideHeader
        slideNumber={16}
        section="Uygulama ve Doğrulama"
        title="İnteraktif Canlı Otopark Simülasyonu"
        subtitle="Önce giriş değerlerini belirleyip çıkış lambalarını inceleyin, ardından Aracı Gönder butonuyla yönlendirmeyi başlatın."
        dark
        rightSlot={
          <a
            href={circuitVerseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2DD4BF] text-[#0B1628] font-display font-bold text-[14px] hover:bg-[#5EEAD4] transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
            CircuitVerse Devresini Aç
          </a>
        }
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-9 rounded-2xl border border-slate-700/80 bg-[#091322] p-2.5 flex flex-col justify-between">
          <div className="flex-1 min-h-0">
            <CampusIsometricSvg
              A={A}
              B={B}
              C={C}
              D={D}
              dispatchState={dispatchState}
              runId={runId}
              onDriveComplete={() => setDispatchState('arrived')}
            />
          </div>
          <div className="px-3 pt-1.5 flex items-center justify-between text-[12.5px] text-slate-400">
            <span>
              Durum: <strong className="font-mono-tech text-slate-200">m{mintermIndex}</strong> (
              <span className="font-mono-tech text-[#2DD4BF]">
                {A ? 1 : 0}
                {B ? 1 : 0}
                {C ? 1 : 0}
                {D ? 1 : 0}
              </span>
              ) · {dispatchState === 'idle' ? 'Araç girişte hazır' : dispatchState === 'driving' ? 'Araç güzergâhta ilerliyor' : 'Araç konumlandı'}
            </span>
            <span>
              Öğretici görsel temsil · Gerçek mantık devresi CircuitVerse bağlantısındadır.
            </span>
          </div>
        </div>

        <div className="col-span-3 flex flex-col justify-between gap-3">
          <div className="rounded-xl bg-[#14243A] border border-slate-700/80 p-3.5 space-y-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px] font-bold text-[#2DD4BF] tracking-wide">
                GİRİŞLER (A, B, C, D)
              </span>
              {isDriving && (
                <span className="inline-flex items-center gap-1 text-[11.5px] text-amber-300 font-bold">
                  <Lock className="w-3 h-3" />
                  Kilitli
                </span>
              )}
            </div>

            {switches.map((sw) => (
              <button
                key={sw.key}
                type="button"
                disabled={isDriving}
                onClick={() => toggleSwitch(sw.setter)}
                aria-pressed={sw.value}
                className={`w-full text-left rounded-lg border px-3 py-2 flex items-center justify-between gap-2 transition-colors ${
                  isDriving
                    ? 'opacity-60 cursor-not-allowed bg-[#0E1A2E] border-slate-700 text-slate-400'
                    : sw.value
                    ? 'bg-[#0B1628] border-[#2DD4BF]/70 text-white cursor-pointer'
                    : 'bg-[#0E1A2E] border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech font-bold text-[14.5px] text-[#2DD4BF]">{sw.key}</span>
                    <span className="text-[13.5px] font-semibold truncate">{sw.label}</span>
                  </div>
                </div>
                <span
                  className={`font-mono-tech font-bold text-[15px] w-8 h-7 rounded flex items-center justify-center shrink-0 ${
                    sw.value
                      ? 'bg-[#2DD4BF] text-[#0B1628]'
                      : 'bg-slate-800 text-slate-400 border border-slate-600'
                  }`}
                >
                  {sw.value ? '1' : '0'}
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#14243A] border border-slate-700/80 p-3.5 space-y-2.5">
            <div className="text-[12.5px] font-bold text-slate-400 tracking-wide">
              ANLIK ÇIKIŞLAR (Y₁, Y₂)
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div
                className={`rounded-lg border px-2.5 py-2 text-center ${
                  y1Active
                    ? 'bg-[#064E3B] border-[#22C55E] text-white'
                    : 'bg-[#0B1628] border-slate-700 text-slate-400'
                }`}
              >
                <div className="font-mono-tech text-[18px] font-bold">Y₁ = {y1Active ? '1' : '0'}</div>
                <div className="text-[11.5px] font-semibold">
                  {y1Active ? 'Açık · AKTİF' : 'Açık · Pasif'}
                </div>
              </div>
              <div
                className={`rounded-lg border px-2.5 py-2 text-center ${
                  y2Active
                    ? 'bg-[#064E3B] border-[#22C55E] text-white'
                    : 'bg-[#0B1628] border-slate-700 text-slate-400'
                }`}
              >
                <div className="font-mono-tech text-[18px] font-bold">Y₂ = {y2Active ? '1' : '0'}</div>
                <div className="text-[11.5px] font-semibold">
                  {y2Active ? 'Kapalı · AKTİF' : 'Kapalı · Pasif'}
                </div>
              </div>
            </div>

            <div
              className={`rounded-lg px-2.5 py-2 text-center font-display font-bold text-[12.5px] tracking-wide ${
                y1Active || y2Active
                  ? 'bg-[#22C55E]/15 text-[#4ADE80] border border-[#22C55E]/40'
                  : 'bg-[#F59E0B]/15 text-[#FCD34D] border border-[#F59E0B]/40'
              }`}
            >
              {decisionText}
            </div>
          </div>

          <div className="rounded-xl bg-[#14243A] border border-slate-700/80 p-3.5 space-y-2.5">
            <button
              type="button"
              disabled={isDriving}
              onClick={handleDispatch}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 px-4 font-display font-bold text-[15px] transition-colors whitespace-nowrap ${
                isDriving
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-[#22C55E] text-[#0B1628] hover:bg-[#4ADE80] cursor-pointer'
              }`}
            >
              <Play className="w-4 h-4" />
              {isDriving ? 'Araç Yönlendiriliyor...' : 'Aracı Gönder'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-[#0B1628] py-2 px-4 font-display font-bold text-[14px] text-slate-200 hover:border-[#2DD4BF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Sıfırla
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide17LongVehicleScenario: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [dispatchState, setDispatchState] = useState<VehicleDispatchState>('idle');
  const [runId, setRunId] = useState(0);

  const handleToggleDecision = () => {
    if (!revealed) {
      setRevealed(true);
      setDispatchState('driving');
      setRunId((r) => r + 1);
    } else {
      setRevealed(false);
      setDispatchState('idle');
    }
  };

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-8 pb-14 flex flex-col justify-between gap-4">
      <SlideHeader
        slideNumber={17}
        section="Uygulama ve Doğrulama · Örnek Senaryo"
        title="Araç Uygunluğunun Yönlendirme Kararına Etkisi"
        subtitle="Kapalı otoparkta yer bulunmasına ve sürücünün kapalı alanı tercih etmesine rağmen fiziksel sınır aşımında C değişkeninin rolü."
        rightSlot={
          <button
            type="button"
            onClick={handleToggleDecision}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-[14.5px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              revealed
                ? 'bg-slate-200 text-[#0B1628] hover:bg-slate-300'
                : 'bg-[#0B1628] text-[#2DD4BF] hover:bg-[#14243A]'
            }`}
          >
            {revealed ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {revealed ? 'Senaryoyu Sıfırla' : 'Sistem kararını göster'}
          </button>
        }
      />

      <div className="grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 flex flex-col gap-2">
          <div className="h-[282px]">
            <VehicleDimensionSvg />
          </div>
          <div className="flex items-center justify-between px-1 text-[13.5px] font-mono-tech text-slate-700">
            <span>
              Örnek kapalı sınır: <strong>4,50 m</strong>
            </span>
            <span className="text-[#B45309] font-bold">
              5,20 − 4,50 = 0,70 m (70 cm sınırı aşmaktadır)
            </span>
          </div>
        </div>

        <div className="col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-display font-bold text-[18.5px] text-[#0B1628]">
                Senaryo Giriş Değerleri
              </span>
              <span className="font-mono-tech font-bold text-[15px] text-[#0F766E]">
                m13 · (1101)
              </span>
            </div>

            <div className="mt-4 space-y-2.5 text-[15.5px]">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-700">Açık otoparkta yer vardır</span>
                <span className="font-mono-tech font-bold text-[#0F766E]">A = 1</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-700">Kapalı otoparkta yer vardır</span>
                <span className="font-mono-tech font-bold text-[#0F766E]">B = 1</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100 bg-amber-50/90 -mx-2 px-2 rounded-md">
                <span className="text-[#92400E] font-bold">Uzun araç kapalı otoparka sığmamaktadır</span>
                <span className="font-mono-tech font-bold text-[#B45309]">C = 0</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-700">Sürücü kapalı otoparkı tercih etmektedir</span>
                <span className="font-mono-tech font-bold text-[#0F766E]">D = 1</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 text-[13.5px] text-slate-500">
            Doğruluk tablosunda bu giriş kombinasyonu <strong>m13</strong> satırına karşılık gelir.
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between">
          {!revealed ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3">
              <div className="font-display font-bold text-[19.5px] text-[#0B1628]">
                m13 (A=1, B=1, C=0, D=1) İçin Matematiksel Hesaplama Hazır
              </div>
              <p className="text-[15.5px] text-slate-600 max-w-lg">
                Sadeleştirilmiş denklemlerde değerlerin yerine konulması ve aracın açık otoparka yönlendirilmesini görmek için <strong className="text-[#0B1628]">“Sistem kararını göster”</strong> butonuna basın.
              </p>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-between gap-3 animate-slide-enter">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-4">
                  <div className="text-[13px] font-bold text-[#0F766E]">AÇIK OTOPARK HESABI</div>
                  <div className="mt-2 font-mono-tech text-[17px] text-[#0B1628] space-y-1">
                    <div>
                      Y₁ = A<Bar small>B</Bar> + A<Bar small>C</Bar> + A<Bar small>D</Bar>
                    </div>
                    <div>Y₁ = 1·0 + 1·1 + 1·0</div>
                    <div className="text-[22px] font-bold text-[#0F766E]">Y₁ = 1</div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                  <div className="text-[13px] font-bold text-slate-600">KAPALI OTOPARK HESABI</div>
                  <div className="mt-2 font-mono-tech text-[17px] text-[#0B1628] space-y-1">
                    <div>
                      Y₂ = <Bar small>A</Bar>BC + BCD
                    </div>
                    <div>Y₂ = 0·1·0 + 1·0·1</div>
                    <div className="text-[22px] font-bold text-slate-500">Y₂ = 0</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#0B1628] text-white px-5 py-3.5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] font-bold text-[#2DD4BF] tracking-wider">
                    NİHAİ SİSTEM KARARI
                  </div>
                  <div className="font-display font-bold text-[19px] text-[#4ADE80]">
                    ARAÇ AÇIK OTOPARKA YÖNLENDİRİLİR.
                  </div>
                </div>
                <p className="text-[13px] text-slate-300 max-w-[330px] leading-snug">
                  “Kapalı otoparkta boş yer bulunması ve sürücünün bu alanı tercih etmesi tek başına yeterli değildir. Araç fiziksel olarak uygun olmalıdır.”
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="col-span-5 rounded-2xl border border-slate-300 bg-[#091322] p-2 overflow-hidden">
          <CampusIsometricSvg
            A={true}
            B={true}
            C={false}
            D={true}
            dispatchState={dispatchState}
            runId={runId}
            onDriveComplete={() => setDispatchState('arrived')}
            compact={true}
            revealDecisionAtGantry={true}
            showClearanceTag={true}
          />
        </div>
      </div>

      <div className="text-[12.5px] text-slate-500">
        Belirtilen araç ve otopark ölçüleri örnek senaryo amacıyla oluşturulmuştur.
      </div>
    </div>
  );
};

interface Slide18Props {
  githubUrl: string;
  circuitVerseUrl: string;
}

export const Slide18GithubDeliverables: React.FC<Slide18Props> = ({
  githubUrl,
  circuitVerseUrl,
}) => {

  const fileIcon = (name: string) => {
    if (name.endsWith('.md')) return <FileText className="w-4 h-4 text-[#0F766E]" />;
    if (name.endsWith('.png')) return <ImageIcon className="w-4 h-4 text-[#15803D]" />;
    return <FileCode2 className="w-4 h-4 text-[#2563EB]" />;
  };

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#0B1628] px-14 pt-9 pb-14 flex flex-col gap-6">
      <SlideHeader
        slideNumber={18}
        section="Teslim ve Belgeler"
        title="GitHub ve Proje Dosyaları"
        subtitle="Projenin tüm matematiksel çözümlerini, devre görsellerini ve bu sunumu içeren sade depo yapısı."
      />

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
        <div className="col-span-7 bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-5 h-5 text-[#0F766E]" />
              <h3 className="font-display font-bold text-[19.5px] text-[#0B1628]">
                Depo Dosya İçerikleri
              </h3>
            </div>
            <span className="font-mono-tech text-[13.5px] text-slate-500">5 dosya</span>
          </div>

          <div className="space-y-3.5 my-auto py-3">
            {GITHUB_REPO_FILES.map((file) => (
              <div
                key={file.name}
                className="flex items-start gap-4 p-4 rounded-xl bg-slate-50/90 border border-slate-200"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                  {fileIcon(file.name)}
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech font-bold text-[16px] text-[#0B1628]">
                    {file.name}
                  </div>
                  <p className="text-[14.5px] text-slate-600 leading-relaxed mt-0.5">
                    {file.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-5">
          <div className="bg-[#0B1628] text-white rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/80">
                <span className="text-[#2DD4BF] font-mono-tech text-[14.5px] font-bold">
                  otopark-yonlendirme-smt/
                </span>
                <span className="text-[12.5px] text-slate-400">Proje Yapısı</span>
              </div>

              <pre className="mt-5 font-mono-tech text-[16.5px] leading-[1.95] text-slate-100 select-text">
{`otopark-yonlendirme-smt/
├── README.md
├── devre.png
├── karnaugh-y1.png
├── karnaugh-y2.png
└── index.html`}
              </pre>
            </div>

            <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between gap-3">
              <span className="text-[13.5px] text-slate-300">CircuitVerse devresi hazır:</span>
              <a
                href={circuitVerseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#2DD4BF] hover:underline whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Devreyi Aç
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div>
              <div className="font-display font-bold text-[16.5px] text-[#0B1628]">
                GitHub Proje Deposu
              </div>
              <p className="text-[13.5px] text-slate-500 mt-1">
                Projenin README belgesi, devre görselleri ve kaynak dosyalarına doğrudan erişebilirsiniz.
              </p>
            </div>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1628] text-white font-display font-bold text-[15px] py-3 px-4 hover:bg-[#14243A] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 text-[#2DD4BF]" />
              GitHub Projesini Aç
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide19Closing: React.FC = () => {
  return (
    <div
      className="relative w-full h-full text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 85% 90% at 50% 42%, #1C3557 0%, #12243D 46%, #0B1628 84%, #08101E 100%)',
      }}
    >
      <div className="absolute inset-0 blueprint-grid-dark opacity-60" />

      <div className="relative z-10 h-full px-16 pt-12 pb-16 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[14.5px] text-slate-300">
          <span>
            <strong className="text-[#2DD4BF] font-bold">İstanbul Kent Üniversitesi</strong> / Bilgisayar Mühendisliği Bölümü · Sayısal Mantık Devreleri · Proje 1
          </span>
          <span className="font-mono-tech text-slate-400">19 / 19</span>
        </div>

        <div className="my-auto flex flex-col items-center justify-center text-center">
          <div className="w-16 h-[3px] bg-[#2DD4BF] mb-7" />
          <h2 className="font-display font-bold text-[84px] leading-none tracking-tight text-white">
            Teşekkür ederiz.
          </h2>
        </div>

        <div className="pt-5 border-t border-white/15 flex items-center justify-center gap-4 text-[14px] text-slate-300">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {TEAM_MEMBERS.map((member, idx) => (
              <React.Fragment key={member}>
                <span>{member}</span>
                {idx < TEAM_MEMBERS.length - 1 && (
                  <span className="text-slate-500" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
