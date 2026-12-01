import { useState } from 'react';
import { Award, BookOpen, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../../data/curriculumData';
import { QUIZ_BANK } from '../../data/questionBank';
import type { QuizQuestion, SectionId } from '../../types/mpi';
import {
  gradeQuiz,
  KKTP_THRESHOLD,
  pickRandomQuizQuestions,
  type QuizEvaluationResult,
} from '../../utils/trigMath';
import { MathFormula } from '../MathFormula';
import { TriangleDiagramSvg } from '../TriangleDiagramSvg';

interface KuisSectionProps {
  quizHistory: {
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    dateIso: string;
  }[];
  onRecordQuizResult: (result: {
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => void;
  onNavigate: (section: SectionId) => void;
}

type QuizPhase = 'intro' | 'active' | 'result';

export function KuisSection({
  quizHistory,
  onRecordQuizResult,
  onNavigate,
}: KuisSectionProps) {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evaluation, setEvaluation] = useState<QuizEvaluationResult | null>(null);

  const startQuiz = () => {
    const picked = pickRandomQuizQuestions(QUIZ_BANK, 10);
    setQuestions(picked);
    setCurrentIdx(0);
    setAnswers({});
    setEvaluation(null);
    setPhase('active');
  };

  const handleSubmitQuiz = () => {
    const res = gradeQuiz(questions, answers);
    setEvaluation(res);
    onRecordQuizResult({
      score: res.correctCount,
      total: res.totalQuestions,
      percentage: res.score,
      passed: res.passedKKTP,
    });
    setPhase('result');
  };

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const activeQuestion = questions[currentIdx];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 07 · Evaluasi Sumatif · KKTP {KKTP_THRESHOLD}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Kuis Evaluasi Trigonometri
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Uji penguasaanmu melalui 10 soal acak yang diambil dari bank {QUIZ_BANK.length} soal tervalidasi. Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) adalah <strong>75</strong>.
        </p>
      </header>

      {/* INTRO PHASE */}
      {phase === 'intro' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Jumlah Soal</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                10 Acak
              </div>
              <div className="text-xs text-slate-500 mt-0.5">dari {QUIZ_BANK.length} bank soal</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Batas Ketuntasan (KKTP)</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-blue-700 mt-1">
                {KKTP_THRESHOLD}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Minimal 8 soal benar</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Riwayat Percobaan</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                {quizHistory.length}×
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {quizHistory.length > 0
                  ? `Nilai terakhir: ${quizHistory[quizHistory.length - 1].percentage}`
                  : 'Belum ada percobaan'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-sm text-slate-600">
              Setelah selesai, kamu akan mendapatkan skor akhir, pembahasan lengkap tiap soal, serta rekomendasi remedial atau pengayaan.
            </p>
            <button
              type="button"
              onClick={startQuiz}
              className="px-6 py-3 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Kuis Evaluasi
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE PHASE */}
      {phase === 'active' && activeQuestion && (
        <div className="space-y-6">
          {/* Question Navigator */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5" role="navigation" aria-label="Navigasi nomor kuis">
              {questions.map((q, idx) => {
                const isAnswered = Boolean(answers[q.id]);
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`w-9 h-9 text-xs font-mono font-bold rounded-lg border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-700 text-white border-blue-700'
                        : isAnswered
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
              Terjawab: {answeredCount} / {questions.length}
            </div>
          </div>

          {/* Question Card */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
            <div className="text-xs font-medium text-slate-500">
              Nomor {currentIdx + 1} dari {questions.length} · {activeQuestion.subtopicLabel}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {activeQuestion.diagram && (
                <div className="lg:col-span-5 border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                  <TriangleDiagramSvg spec={activeQuestion.diagram} />
                </div>
              )}

              <div className={`${activeQuestion.diagram ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  {activeQuestion.prompt}
                </p>

                {activeQuestion.formulaLatex && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg w-fit">
                    <MathFormula latex={activeQuestion.formulaLatex} />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeQuestion.options.map((opt) => {
                    const selected = answers[activeQuestion.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [activeQuestion.id]: opt.id }))
                        }
                        className={`p-3.5 text-left rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                          selected
                            ? 'bg-blue-50 border-blue-600 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-md text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                            selected
                              ? 'bg-blue-700 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {opt.id.toUpperCase()}
                        </span>
                        <span className="text-sm font-medium">
                          {opt.latex ? <MathFormula latex={opt.latex} /> : opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Sebelumnya
              </button>

              <div className="flex items-center gap-2">
                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="px-5 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Soal Selanjutnya
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                  >
                    Selesai &amp; Lihat Skor
                  </button>
                )}

                {currentIdx < questions.length - 1 && answeredCount === questions.length && (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                  >
                    Kumpulkan Kuis
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* RESULT PHASE */}
      {phase === 'result' && evaluation && (
        <div className="space-y-6" data-testid="quiz-result-panel">
          {/* Score Summary Card */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  {evaluation.passedKKTP ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <Award className="w-5 h-5" aria-hidden="true" />
                      <span>TUNTAS (Memenuhi KKTP {KKTP_THRESHOLD})</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-amber-700">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                      <span>PERLU REMEDIAL (Di bawah KKTP {KKTP_THRESHOLD})</span>
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 max-w-2xl">
                  {evaluation.recommendationMessage}
                </p>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <div className="text-right">
                  <div className="text-xs text-slate-500">Skor Akhir</div>
                  <div
                    className={`text-4xl font-extrabold font-mono tabular-nums ${
                      evaluation.passedKKTP ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {evaluation.score}
                  </div>
                  <div className="text-xs text-slate-500 tabular-nums">
                    {evaluation.correctCount} benar dari {evaluation.totalQuestions} soal
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Kuis Baru (Acak Ulang)</span>
                </button>
              </div>
            </div>

            {/* Remedial or Pengayaan Box */}
            {!evaluation.passedKKTP && evaluation.weakObjectives.length > 0 ? (
              <div className="p-4 sm:p-5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-3">
                <div className="text-sm font-bold text-amber-950">
                  Rekomendasi Remedial Berdasarkan Hasil Kuis:
                </div>
                <div className="divide-y divide-amber-200/80">
                  {evaluation.weakObjectives.map((item) => {
                    const obj = LEARNING_OBJECTIVES.find((o) => o.id === item.objectiveId);
                    return (
                      <div
                        key={item.objectiveId}
                        className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {obj?.code}: {obj?.title}
                          </div>
                          <div className="text-xs text-slate-600 tabular-nums">
                            Benar {item.correct} dari {item.total} soal
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.recommendedSection)}
                          className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 whitespace-nowrap shrink-0 w-fit cursor-pointer"
                        >
                          Pelajari Ulang
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="text-sm font-bold text-emerald-950">
                  Tantangan Pengayaan (Survei Dua Langkah)
                </div>
                <p className="text-sm text-emerald-900 leading-relaxed">
                  <strong>Coba pikirkan di buku catatanmu:</strong> Sebuah menara telekomunikasi diamati dari titik P dengan sudut elevasi 30°. Pengamat lalu berjalan mendekati menara sejauh 20 meter ke titik Q sehingga sudut elevasi menjadi 60°. Berapa tinggi menara di atas garis mata pengamat? (Petunjuk: gunakan dua persamaan <MathFormula latex="\tan 30^\circ" /> dan <MathFormula latex="\tan 60^\circ" />, jawabannya <MathFormula latex="10\sqrt{3}" /> meter!).
                </p>
              </div>
            )}
          </section>

          {/* Pembahasan Setiap Soal */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Pembahasan Lengkap 10 Soal
            </h2>
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userChoice = answers[q.id];
                const isCorrect = userChoice === q.correctOptionId;
                const userOpt = q.options.find((o) => o.id === userChoice);
                const correctOpt = q.options.find((o) => o.id === q.correctOptionId);

                return (
                  <article
                    key={q.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs font-medium text-slate-500">
                        Soal {idx + 1} · {q.subtopicLabel}
                      </div>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Benar</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 shrink-0">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Salah</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-medium text-slate-900">{q.prompt}</p>

                    <div className="flex flex-wrap gap-4 text-xs">
                      <span>
                        Jawabanmu:{' '}
                        <strong className={isCorrect ? 'text-emerald-700' : 'text-red-700'}>
                          {userOpt ? userOpt.text : 'Tidak dijawab'}
                        </strong>
                      </span>
                      {!isCorrect && correctOpt && (
                        <span>
                          Kunci Jawaban:{' '}
                          <strong className="text-emerald-700">{correctOpt.text}</strong>
                        </span>
                      )}
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong>Pembahasan:</strong> {q.explanation}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
