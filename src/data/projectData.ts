import circuitVerseRealImg from '../assets/images/circuitverse_real_circuit.jpg';

export interface TruthRow {
  m: number;
  A: 0 | 1;
  B: 0 | 1;
  C: 0 | 1;
  D: 0 | 1;
  Y1: 0 | 1;
  Y2: 0 | 1;
}

export const TEAM_MEMBERS: readonly string[] = [
  'Uveys TELLİ',
  'Adel ABDULRAZZAQ',
  'Abdulazım ALHAMEDI',
  'Adham Mahmoud Hussein MOHAMED',
  'Mohamed Elnabawi Saad Ahmed SEWILAM',
];

export const CIRCUITVERSE_REAL_IMAGE = circuitVerseRealImg;

export const CIRCUITVERSE_PROJECT_URL =
  'https://circuitverse.org/users/495576/projects/sayisal-mantik-devreleri-otopark-yonlendirme-devresi-85081b60-1d61-4eae-969a-50c5be592941';

export const GITHUB_PROJECT_URL = 'https://github.com/uveystelli/otopark-yonlendirme-smt';

export function computeParkingOutputs(A: boolean, B: boolean, C: boolean, D: boolean): { Y1: boolean; Y2: boolean } {
  const Y1 = A && !(B && C && D);
  const Y2 = B && C && (!A || D);
  return { Y1, Y2 };
}

export const TRUTH_TABLE: readonly TruthRow[] = Array.from({ length: 16 }, (_, m) => {
  const A = ((m >> 3) & 1) as 0 | 1;
  const B = ((m >> 2) & 1) as 0 | 1;
  const C = ((m >> 1) & 1) as 0 | 1;
  const D = (m & 1) as 0 | 1;
  const { Y1, Y2 } = computeParkingOutputs(Boolean(A), Boolean(B), Boolean(C), Boolean(D));
  return {
    m,
    A,
    B,
    C,
    D,
    Y1: Y1 ? 1 : 0,
    Y2: Y2 ? 1 : 0,
  };
});

export const Y1_MINTERMS = [8, 9, 10, 11, 12, 13, 14] as const;
export const Y2_MINTERMS = [6, 7, 15] as const;

// Gray code ordering for 4-variable K-Map: rows = AB, cols = CD
export const GRAY_CODES = ['00', '01', '11', '10'] as const;

export const KMAP_MINTERM_GRID: readonly (readonly number[])[] = [
  [0, 1, 3, 2],
  [4, 5, 7, 6],
  [12, 13, 15, 14],
  [8, 9, 11, 10],
];

export interface SlideMeta {
  number: number;
  title: string;
  section: string;
  theme: 'dark' | 'light';
  isWorkspace?: boolean;
}

export const SLIDES_META: readonly SlideMeta[] = [
  { number: 1, title: 'Kapak', section: 'Giriş', theme: 'dark' },
  { number: 2, title: 'Sistemin Gerçek Hayattaki Karşılığı', section: 'Giriş', theme: 'dark' },
  { number: 3, title: 'Problem Analizi', section: 'Çalışma Bölümü 1', theme: 'light' },
  { number: 4, title: 'Giriş ve Çıkış Değişkenleri', section: 'Çalışma Bölümü 1', theme: 'light' },
  { number: 5, title: 'Doğruluk Tablosunun Oluşturulması', section: 'Çalışma Bölümü 1', theme: 'light', isWorkspace: true },
  { number: 6, title: 'Tamamlanmış Doğruluk Tablosu', section: 'Çalışma Bölümü 1', theme: 'light' },
  { number: 7, title: 'Boolean Denklemlerinin Oluşturulması', section: 'Çalışma Bölümü 2', theme: 'light', isWorkspace: true },
  { number: 8, title: 'Boolean Denklemlerinin Çözümü', section: 'Çalışma Bölümü 2', theme: 'light' },
  { number: 9, title: 'Açık Otopark Karnaugh Haritası (Çalışma)', section: 'Çalışma Bölümü 2', theme: 'light', isWorkspace: true },
  { number: 10, title: 'Açık Otopark Karnaugh Haritasının Çözümü', section: 'Çalışma Bölümü 2', theme: 'light' },
  { number: 11, title: 'Kapalı Otopark Karnaugh Haritası (Çalışma)', section: 'Çalışma Bölümü 3', theme: 'light', isWorkspace: true },
  { number: 12, title: 'Kapalı Otopark Karnaugh Haritasının Çözümü', section: 'Çalışma Bölümü 3', theme: 'light' },
  { number: 13, title: 'Nihai Matematiksel Model', section: 'Çalışma Bölümü 3', theme: 'light' },
  { number: 14, title: 'Mantık Devresinin Tasarlanması', section: 'Çalışma Bölümü 3', theme: 'light', isWorkspace: true },
  { number: 15, title: 'Tamamlanmış Mantık Devresi (CircuitVerse)', section: 'Çalışma Bölümü 3', theme: 'light' },
  { number: 16, title: 'İnteraktif Canlı Otopark Simülasyonu', section: 'Uygulama ve Doğrulama', theme: 'dark' },
  { number: 17, title: 'Gerçek Hayat Senaryosu: Uzun Araç', section: 'Uygulama ve Doğrulama', theme: 'light' },
  { number: 18, title: 'GitHub ve Proje Dosyaları', section: 'Teslim ve Belgeler', theme: 'light' },
  { number: 19, title: 'Kapanış', section: 'Kapanış', theme: 'dark' },
];

export const GITHUB_REPO_FILES: readonly { name: string; description: string }[] = [
  {
    name: 'README.md',
    description:
      'Problem analizi, giriş ve çıkış değişkenleri, doğruluk tablosu, Boolean denklemleri, Karnaugh gruplandırmaları ve CircuitVerse bağlantısı.',
  },
  {
    name: 'devre.png',
    description: 'Gerçek CircuitVerse devresinin ekran görüntüsü.',
  },
  {
    name: 'karnaugh-y1.png',
    description: 'Açık otopark Karnaugh haritası.',
  },
  {
    name: 'karnaugh-y2.png',
    description: 'Kapalı otopark Karnaugh haritası.',
  },
  {
    name: 'index.html',
    description: 'Bu interaktif proje sunumunun çalışır hâli.',
  },
];
