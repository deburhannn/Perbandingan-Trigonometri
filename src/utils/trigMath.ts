import type { LearningObjectiveId, QuizQuestion, SectionId, SideRole, VertexRef } from '../types/mpi';

export interface TriangleMetrics {
  thetaDeg: number;
  refVertex: VertexRef;
  angleADeg: number;
  angleBDeg: number;
  hypotenuseLength: number; // AB
  sideBCLength: number; // vertical leg
  sideACLength: number; // horizontal leg
  depanLength: number;
  sampingLength: number;
  miringLength: number;
  depanSideName: 'BC' | 'AC';
  sampingSideName: 'AC' | 'BC';
  miringSideName: 'AB';
  sin: number;
  cos: number;
  tan: number;
  csc: number;
  sec: number;
  cot: number;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Menghitung seluruh metrik segitiga siku-siku ABC dengan siku-siku di C.
 * - Sisi AC = alas horizontal
 * - Sisi BC = tinggi vertikal
 * - Sisi AB = sisi miring (hipotenusa)
 * Sudut acuan theta (1° - 89°) berada di vertex `refVertex` ('A' atau 'B').
 */
export function calculateTriangleMetrics(
  thetaDegInput: number,
  hypotenuseInput: number,
  refVertex: VertexRef
): TriangleMetrics {
  const thetaDeg = Math.min(89, Math.max(1, Math.round(thetaDegInput)));
  const hypotenuseLength = Math.max(1, hypotenuseInput);

  const angleADeg = refVertex === 'A' ? thetaDeg : 90 - thetaDeg;
  const angleBDeg = 90 - angleADeg;

  const radA = degToRad(angleADeg);
  const sideBCLength = hypotenuseLength * Math.sin(radA);
  const sideACLength = hypotenuseLength * Math.cos(radA);

  const depanSideName = refVertex === 'A' ? 'BC' : 'AC';
  const sampingSideName = refVertex === 'A' ? 'AC' : 'BC';

  const depanLength = refVertex === 'A' ? sideBCLength : sideACLength;
  const sampingLength = refVertex === 'A' ? sideACLength : sideBCLength;
  const miringLength = hypotenuseLength;

  const radTheta = degToRad(thetaDeg);
  const sin = Math.sin(radTheta);
  const cos = Math.cos(radTheta);
  const tan = Math.tan(radTheta);

  return {
    thetaDeg,
    refVertex,
    angleADeg,
    angleBDeg,
    hypotenuseLength,
    sideBCLength,
    sideACLength,
    depanLength,
    sampingLength,
    miringLength,
    depanSideName,
    sampingSideName,
    miringSideName: 'AB',
    sin,
    cos,
    tan,
    csc: 1 / sin,
    sec: 1 / cos,
    cot: 1 / tan,
  };
}

/**
 * Format angka desimal standar Indonesia (koma sebagai pemisah desimal).
 */
export function formatDecimalId(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return 'tidak terdefinisi';
  const fixed = value.toFixed(decimals);
  return fixed.replace('.', ',');
}

/**
 * Mem-parsing input jawaban numerik siswa (mendukung koma/titik desimal,
 * pecahan seperti "3/5", maupun angka bulat).
 */
export function parseMathInput(rawInput: string): number | null {
  const cleaned = rawInput.trim().replace(/\s+/g, '').replace(/,/g, '.');
  if (!cleaned) return null;

  // Handle fraction a/b
  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const num = Number(numStr);
    const den = Number(denStr);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  // Handle plain number
  if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) {
    const val = Number(cleaned);
    return Number.isFinite(val) ? val : null;
  }

  return null;
}

export function isNumericAnswerCorrect(
  rawInput: string,
  expected: number,
  tolerance = 0.02
): boolean {
  const parsed = parseMathInput(rawInput);
  if (parsed === null) return false;
  return Math.abs(parsed - expected) <= tolerance;
}

export function isSideMatchingCorrect(
  userMapping: Record<string, SideRole>,
  correctMapping: Record<string, SideRole>
): boolean {
  const keys = Object.keys(correctMapping);
  if (keys.length === 0) return false;
  return keys.every((key) => userMapping[key] === correctMapping[key]);
}

export interface SpecialAngleRow {
  angleDeg: 0 | 30 | 45 | 60 | 90;
  sinLatex: string;
  cosLatex: string;
  tanLatex: string;
  cscLatex: string;
  secLatex: string;
  cotLatex: string;
  sinApprox: string;
  cosApprox: string;
  tanApprox: string;
}

export function getSpecialAnglesTable(): SpecialAngleRow[] {
  return [
    {
      angleDeg: 0,
      sinLatex: '0',
      cosLatex: '1',
      tanLatex: '0',
      cscLatex: '\\text{tidak terdefinisi}',
      secLatex: '1',
      cotLatex: '\\text{tidak terdefinisi}',
      sinApprox: '0',
      cosApprox: '1',
      tanApprox: '0',
    },
    {
      angleDeg: 30,
      sinLatex: '\\frac{1}{2}',
      cosLatex: '\\frac{1}{2}\\sqrt{3}',
      tanLatex: '\\frac{1}{3}\\sqrt{3}',
      cscLatex: '2',
      secLatex: '\\frac{2}{3}\\sqrt{3}',
      cotLatex: '\\sqrt{3}',
      sinApprox: '0,5',
      cosApprox: '≈ 0,8660',
      tanApprox: '≈ 0,5774',
    },
    {
      angleDeg: 45,
      sinLatex: '\\frac{1}{2}\\sqrt{2}',
      cosLatex: '\\frac{1}{2}\\sqrt{2}',
      tanLatex: '1',
      cscLatex: '\\sqrt{2}',
      secLatex: '\\sqrt{2}',
      cotLatex: '1',
      sinApprox: '≈ 0,7071',
      cosApprox: '≈ 0,7071',
      tanApprox: '1',
    },
    {
      angleDeg: 60,
      sinLatex: '\\frac{1}{2}\\sqrt{3}',
      cosLatex: '\\frac{1}{2}',
      tanLatex: '\\sqrt{3}',
      cscLatex: '\\frac{2}{3}\\sqrt{3}',
      secLatex: '2',
      cotLatex: '\\frac{1}{3}\\sqrt{3}',
      sinApprox: '≈ 0,8660',
      cosApprox: '0,5',
      tanApprox: '≈ 1,7321',
    },
    {
      angleDeg: 90,
      sinLatex: '1',
      cosLatex: '0',
      tanLatex: '\\text{tidak terdefinisi}',
      cscLatex: '1',
      secLatex: '\\text{tidak terdefinisi}',
      cotLatex: '0',
      sinApprox: '1',
      cosApprox: '0',
      tanApprox: 'tidak terdefinisi',
    },
  ];
}

/**
 * Mengambil N soal acak dari bank soal menggunakan Fisher-Yates shuffle.
 */
export function pickRandomQuizQuestions(
  bank: QuizQuestion[],
  count = 10,
  rng: () => number = Math.random
): QuizQuestion[] {
  const copy = [...bank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export interface QuizEvaluationResult {
  correctCount: number;
  totalQuestions: number;
  score: number; // 0 - 100
  passedKKTP: boolean; // KKTP >= 75
  weakObjectives: {
    objectiveId: LearningObjectiveId;
    correct: number;
    total: number;
    recommendedSection: SectionId;
  }[];
  recommendationType: 'pengayaan' | 'remedial';
  recommendationMessage: string;
}

export const KKTP_THRESHOLD = 75;

export function gradeQuiz(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, string>
): QuizEvaluationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;

  const stats: Record<
    LearningObjectiveId,
    { correct: number; total: number; recommendedSection: SectionId }
  > = {
    tp1: { correct: 0, total: 0, recommendedSection: 'materi' },
    tp2: { correct: 0, total: 0, recommendedSection: 'materi' },
    tp3: { correct: 0, total: 0, recommendedSection: 'materi' },
    tp4: { correct: 0, total: 0, recommendedSection: 'contoh' },
  };

  for (const q of questions) {
    stats[q.objectiveId].total += 1;
    stats[q.objectiveId].recommendedSection = q.remedialSection;
    if (selectedAnswers[q.id] === q.correctOptionId) {
      correctCount += 1;
      stats[q.objectiveId].correct += 1;
    }
  }

  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passedKKTP = score >= KKTP_THRESHOLD;

  const weakObjectives = (Object.keys(stats) as LearningObjectiveId[])
    .filter((tp) => stats[tp].total > 0 && stats[tp].correct < stats[tp].total)
    .map((tp) => ({
      objectiveId: tp,
      correct: stats[tp].correct,
      total: stats[tp].total,
      recommendedSection: stats[tp].recommendedSection,
    }))
    .sort((a, b) => a.correct / a.total - b.correct / b.total);

  if (passedKKTP) {
    return {
      correctCount,
      totalQuestions,
      score,
      passedKKTP: true,
      weakObjectives,
      recommendationType: 'pengayaan',
      recommendationMessage:
        'Selamat! Nilai kamu telah mencapai KKTP (≥ 75). Kamu dapat melanjutkan ke tantangan pengayaan aplikasi survei dua tahap atau mengisi Refleksi Diri.',
    };
  }

  return {
    correctCount,
    totalQuestions,
    score,
    passedKKTP: false,
    weakObjectives,
    recommendationType: 'remedial',
    recommendationMessage:
      'Nilai kamu belum mencapai KKTP 75. Pelajari kembali submateri yang direkomendasikan di bawah, lalu coba kuis ulang untuk melihat peningkatanmu.',
  };
}
