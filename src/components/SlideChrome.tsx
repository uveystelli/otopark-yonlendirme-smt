import React from 'react';

interface SlideHeaderProps {
  slideNumber: number;
  section: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  rightSlot?: React.ReactNode;
}

export const SlideHeader: React.FC<SlideHeaderProps> = ({
  slideNumber,
  section,
  title,
  subtitle,
  dark = false,
  rightSlot,
}) => {
  const numStr = String(slideNumber).padStart(2, '0');
  return (
    <header
      className={`flex items-end justify-between gap-8 pb-4 border-b shrink-0 ${
        dark ? 'border-slate-700/70' : 'border-slate-200'
      }`}
    >
      <div className="min-w-0">
        <div
          className={`flex items-center gap-2.5 text-[13.5px] font-semibold tracking-wide ${
            dark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          <span className={dark ? 'text-[#2DD4BF] font-bold' : 'text-[#0F766E] font-bold'}>
            {section}
          </span>
          <span aria-hidden="true">·</span>
          <span>Otoparkta Yer Yönlendirmesi</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tech">{numStr} / 19</span>
        </div>
        <h2
          className={`mt-1.5 text-[35px] leading-[1.14] font-display font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#0B1628]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-1.5 text-[17px] leading-snug ${
              dark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0 flex items-center gap-3">{rightSlot}</div>}
    </header>
  );
};
