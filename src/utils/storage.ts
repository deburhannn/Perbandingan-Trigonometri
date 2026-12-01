import type { MpiProgressState, SectionId } from '../types/mpi';

const STORAGE_KEY = 'trigo_smk_mpi_progress_v1';

export const DEFAULT_PROGRESS_STATE: MpiProgressState = {
  currentSection: 'beranda',
  visitedSections: ['beranda'],
  completedSections: [],
  selectedTargets: [],
  customTarget: '',
  apersepsiNotes: {},
  practiceAnswers: {},
  quizHistory: [],
  reflection: {
    ratings: {
      tp1: 0,
      tp2: 0,
      tp3: 0,
      tp4: 0,
    },
    hardestPart: '',
    nextActionPlan: '',
  },
};

export function loadProgressState(): MpiProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS_STATE;
    const parsed = JSON.parse(raw) as Partial<MpiProgressState>;
    return {
      ...DEFAULT_PROGRESS_STATE,
      ...parsed,
      reflection: {
        ...DEFAULT_PROGRESS_STATE.reflection,
        ...(parsed.reflection ?? {}),
        ratings: {
          ...DEFAULT_PROGRESS_STATE.reflection.ratings,
          ...(parsed.reflection?.ratings ?? {}),
        },
      },
    };
  } catch {
    return DEFAULT_PROGRESS_STATE;
  }
}

export function saveProgressState(state: MpiProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika storage penuh / mode privat
  }
}

export function clearProgressState(): MpiProgressState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  }
  return DEFAULT_PROGRESS_STATE;
}

export function getInitialSectionFromUrl(fallback: SectionId): SectionId {
  if (typeof window === 'undefined') return fallback;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return 'materi';
  }
  const sec = params.get('section') as SectionId | null;
  const valid: SectionId[] = [
    'beranda',
    'tujuan',
    'apersepsi',
    'materi',
    'contoh',
    'latihan',
    'kuis',
    'refleksi',
    'glosarium',
    'profil',
  ];
  if (sec && valid.includes(sec)) {
    return sec;
  }
  return fallback;
}
