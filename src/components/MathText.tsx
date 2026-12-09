import React from 'react';

export function Bar({ children, small = false }: { children: React.ReactNode; small?: boolean }) {
  return <span className={small ? 'math-bar-sm' : 'math-bar'}>{children}</span>;
}

export function BarGroup({ children }: { children: React.ReactNode }) {
  return <span className="math-bar-group">{children}</span>;
}

export function Y1({ className = '' }: { className?: string }) {
  return (
    <span className={`font-mono-tech font-bold ${className}`}>
      Y<sub className="text-[0.68em] ml-[1px]">1</sub>
    </span>
  );
}

export function Y2({ className = '' }: { className?: string }) {
  return (
    <span className={`font-mono-tech font-bold ${className}`}>
      Y<sub className="text-[0.68em] ml-[1px]">2</sub>
    </span>
  );
}

export function MintermExpr({ m, small = false }: { m: number; small?: boolean }) {
  const a = (m >> 3) & 1;
  const b = (m >> 2) & 1;
  const c = (m >> 1) & 1;
  const d = m & 1;
  return (
    <span className="font-mono-tech inline-flex items-baseline gap-[1px]">
      {a ? <span>A</span> : <Bar small={small}>A</Bar>}
      {b ? <span>B</span> : <Bar small={small}>B</Bar>}
      {c ? <span>C</span> : <Bar small={small}>C</Bar>}
      {d ? <span>D</span> : <Bar small={small}>D</Bar>}
    </span>
  );
}

export function Y1SimplifiedExpr({ className = '' }: { className?: string }) {
  return (
    <span className={`font-mono-tech font-semibold inline-flex items-baseline flex-wrap gap-x-2 ${className}`}>
      <span>
        Y<sub className="text-[0.68em]">1</sub>
      </span>
      <span className="opacity-65">=</span>
      <span>
        A<Bar>B</Bar>
      </span>
      <span className="opacity-65">+</span>
      <span>
        A<Bar>C</Bar>
      </span>
      <span className="opacity-65">+</span>
      <span>
        A<Bar>D</Bar>
      </span>
    </span>
  );
}

export function Y2SimplifiedExpr({ className = '' }: { className?: string }) {
  return (
    <span className={`font-mono-tech font-semibold inline-flex items-baseline flex-wrap gap-x-2 ${className}`}>
      <span>
        Y<sub className="text-[0.68em]">2</sub>
      </span>
      <span className="opacity-65">=</span>
      <span>
        <Bar>A</Bar>BC
      </span>
      <span className="opacity-65">+</span>
      <span>BCD</span>
    </span>
  );
}
