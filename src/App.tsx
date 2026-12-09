import React, { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  X,
} from 'lucide-react';
import { CIRCUITVERSE_PROJECT_URL, GITHUB_PROJECT_URL, SLIDES_META } from './data/projectData';
import type { CellEntry } from './components/KarnaughMap';
import {
  Slide01Cover,
  Slide02RealLifeSystem,
  Slide03ProblemAnalysis,
  Slide04VariablesBlockDiagram,
  Slide05BlankTruthTable,
  Slide06CompletedTruthTable,
} from './slides/SlidesPart1';
import {
  Slide07BlankBooleanWorkspace,
  Slide08BooleanSolution,
  Slide09BlankKmapY1,
  Slide10SolvedKmapY1,
  Slide11BlankKmapY2,
  Slide12SolvedKmapY2,
  Slide13FinalMathModel,
} from './slides/SlidesPart2';
import {
  Slide14BlankCircuitWorkspace,
  Slide15CompletedCircuit,
  Slide16LiveSimulation,
  Slide17LongVehicleScenario,
  Slide18GithubDeliverables,
  Slide19Closing,
} from './slides/SlidesPart3';

const STAGE_WIDTH = 1600;
const STAGE_HEIGHT = 900;
const TOTAL_SLIDES = 19;

function cycleCellEntry(current?: CellEntry): CellEntry {
  if (!current) return '0';
  if (current === '0') return '1';
  return '';
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const [truthEntries, setTruthEntries] = useState<Record<string, CellEntry>>({});
  const [kmapY1Entries, setKmapY1Entries] = useState<Record<number, CellEntry>>({});
  const [kmapY2Entries, setKmapY2Entries] = useState<Record<number, CellEntry>>({});

  const circuitVerseUrl = CIRCUITVERSE_PROJECT_URL;
  const githubUrl = GITHUB_PROJECT_URL;

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextScale = Math.min(vw / STAGE_WIDTH, vh / STAGE_HEIGHT);
      setScale(nextScale);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in some embedded iframe contexts
    }
  }, []);

  const goPrev = useCallback(() => {
    setSlideIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setSlideIndex((i) => Math.min(TOTAL_SLIDES - 1, i + 1));
  }, []);

  const goFirst = useCallback(() => setSlideIndex(0), []);
  const goLast = useCallback(() => setSlideIndex(TOTAL_SLIDES - 1), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (drawerOpen) {
          setDrawerOpen(false);
        }
        return;
      }

      if (isInput) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goFirst();
      } else if (e.key === 'End') {
        e.preventDefault();
        goLast();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, goFirst, goLast, goNext, goPrev, toggleFullscreen]);

  const currentMeta = SLIDES_META[slideIndex];
  const isDarkSlide = currentMeta.theme === 'dark';
  const progressPct = ((slideIndex + 1) / TOTAL_SLIDES) * 100;

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return <Slide01Cover />;
      case 1:
        return <Slide02RealLifeSystem />;
      case 2:
        return <Slide03ProblemAnalysis />;
      case 3:
        return <Slide04VariablesBlockDiagram />;
      case 4:
        return (
          <Slide05BlankTruthTable
            entries={truthEntries}
            onToggleCell={(key) =>
              setTruthEntries((prev) => ({
                ...prev,
                [key]: cycleCellEntry(prev[key]),
              }))
            }
            onReset={() => setTruthEntries({})}
          />
        );
      case 5:
        return <Slide06CompletedTruthTable />;
      case 6:
        return <Slide07BlankBooleanWorkspace />;
      case 7:
        return <Slide08BooleanSolution />;
      case 8:
        return (
          <Slide09BlankKmapY1
            values={kmapY1Entries}
            onToggle={(m) =>
              setKmapY1Entries((prev) => ({
                ...prev,
                [m]: cycleCellEntry(prev[m]),
              }))
            }
            onReset={() => setKmapY1Entries({})}
          />
        );
      case 9:
        return <Slide10SolvedKmapY1 />;
      case 10:
        return (
          <Slide11BlankKmapY2
            values={kmapY2Entries}
            onToggle={(m) =>
              setKmapY2Entries((prev) => ({
                ...prev,
                [m]: cycleCellEntry(prev[m]),
              }))
            }
            onReset={() => setKmapY2Entries({})}
          />
        );
      case 11:
        return <Slide12SolvedKmapY2 />;
      case 12:
        return <Slide13FinalMathModel />;
      case 13:
        return <Slide14BlankCircuitWorkspace />;
      case 14:
        return <Slide15CompletedCircuit circuitVerseUrl={circuitVerseUrl} />;
      case 15:
        return <Slide16LiveSimulation circuitVerseUrl={circuitVerseUrl} />;
      case 16:
        return <Slide17LongVehicleScenario />;
      case 17:
        return (
          <Slide18GithubDeliverables
            githubUrl={githubUrl}
            circuitVerseUrl={circuitVerseUrl}
          />
        );
      case 18:
        return <Slide19Closing />;
      default:
        return <Slide01Cover />;
    }
  };

  return (
    <div className="relative w-screen h-screen bg-[#0B1628] flex items-center justify-center overflow-hidden select-none">
      <main
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0 shadow-2xl overflow-hidden bg-[#0B1628]"
        aria-live="polite"
      >
        <div key={slideIndex} className="w-full h-full animate-slide-enter">
          {renderSlide()}
        </div>

        <nav
          aria-label="Sunum gezinme çubuğu"
          className={`absolute bottom-0 left-0 right-0 z-30 h-[44px] px-8 flex items-center justify-between transition-colors ${
            isDarkSlide
              ? 'bg-[#0B1628]/82 text-slate-300 border-t border-white/10'
              : 'bg-white/92 text-slate-700 border-t border-slate-200/90'
          } backdrop-blur-sm`}
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`inline-flex items-center gap-2 text-[13.5px] font-mono-tech font-bold px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDarkSlide
                  ? 'hover:bg-white/10 text-slate-200'
                  : 'hover:bg-slate-100 text-[#0B1628]'
              }`}
              title="Tüm slaytları görüntüle"
            >
              <LayoutGrid className="w-4 h-4 text-[#2DD4BF]" />
              <span>
                {String(slideIndex + 1).padStart(2, '0')} / {TOTAL_SLIDES}
              </span>
            </button>
            <span
              className={`text-[13.5px] font-semibold truncate max-w-[420px] ${
                isDarkSlide ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {currentMeta.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={slideIndex === 0}
              aria-label="Önceki slayt"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-[13.5px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                slideIndex === 0
                  ? 'opacity-35 cursor-not-allowed'
                  : isDarkSlide
                  ? 'hover:bg-white/10 text-white cursor-pointer'
                  : 'hover:bg-slate-100 text-[#0B1628] cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Geri
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={slideIndex === TOTAL_SLIDES - 1}
              aria-label="Sonraki slayt"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-[13.5px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                slideIndex === TOTAL_SLIDES - 1
                  ? 'opacity-35 cursor-not-allowed'
                  : isDarkSlide
                  ? 'hover:bg-white/10 text-white cursor-pointer'
                  : 'hover:bg-slate-100 text-[#0B1628] cursor-pointer'
              }`}
            >
              İleri
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran modu'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDarkSlide
                  ? 'hover:bg-white/10 text-slate-200'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
              title="Tam ekran (F)"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
              <span>{isFullscreen ? 'Çık' : 'Tam Ekran (F)'}</span>
            </button>
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-slate-700/30 z-40">
          <div
            className="h-full bg-[#2DD4BF] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {drawerOpen && (
          <div
            className="absolute inset-0 z-50 bg-[#0B1628]/88 backdrop-blur-md p-12 flex flex-col justify-between text-white animate-slide-enter"
            role="dialog"
            aria-label="Slayt dizini"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <div className="text-[13.5px] font-bold text-[#2DD4BF]">
                  İstanbul Kent Üniversitesi / Bilgisayar Mühendisliği Bölümü · Sayısal Mantık Devreleri
                </div>
                <h2 className="font-display font-bold text-[28px] mt-0.5">
                  Sunum Akışı ve Slayt Dizini (19 Slayt)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold cursor-pointer"
              >
                <X className="w-4 h-4" />
                Kapat (Esc)
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3.5 my-auto py-4">
              {SLIDES_META.map((s, idx) => {
                const isCurrent = idx === slideIndex;
                return (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => {
                      setSlideIndex(idx);
                      setDrawerOpen(false);
                    }}
                    className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#14243A] border-[#2DD4BF] text-white'
                        : 'bg-[#0F1E33]/80 border-slate-700/80 text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[12px]">
                      <span className="text-[#2DD4BF] font-bold">
                        {String(s.number).padStart(2, '0')}
                      </span>
                      <span className="text-slate-400">
                        {s.isWorkspace ? 'Çalışma Alanı' : s.section}
                      </span>
                    </div>
                    <div className="mt-1.5 font-display font-bold text-[15px] leading-snug">
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-700/70 flex items-center justify-between text-[13.5px] text-slate-400">
              <span>Klavye kısayolları: ← / → Slayt değiştir · Home İlk slayt · End Son slayt · F Tam ekran</span>
              <span>Üç çalışma bölümü ekip üyeleri arasında serbestçe paylaştırılabilir.</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
