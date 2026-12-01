import { useState } from 'react';
import { CheckCircle2, GripVertical, HelpCircle, RotateCcw } from 'lucide-react';
import { PRACTICE_QUESTIONS } from '../../data/questionBank';
import type {
  FillInPractice,
  MatchingSidePractice,
  MultipleChoicePractice,
  PracticeQuestion,
  SideRole,
} from '../../types/mpi';
import { isNumericAnswerCorrect, isSideMatchingCorrect } from '../../utils/trigMath';
import { MathFormula } from '../MathFormula';
import { TriangleDiagramSvg } from '../TriangleDiagramSvg';

interface LatihanSectionProps {
  practiceAnswers: Record<
    string,
    {
      isCorrect: boolean;
      attempts: number;
      userAnswer: string | Record<string, SideRole>;
    }
  >;
  onSaveAnswer: (
    questionId: string,
    isCorrect: boolean,
    userAnswer: string | Record<string, SideRole>
  ) => void;
  onResetAll: () => void;
}

const ROLE_OPTIONS: { role: SideRole; label: string; colorClass: string }[] = [
  { role: 'depan', label: 'Sisi Depan', colorClass: 'border-red-300 bg-red-50 text-red-800' },
  { role: 'samping', label: 'Sisi Samping', colorClass: 'border-emerald-300 bg-emerald-50 text-emerald-800' },
  { role: 'miring', label: 'Sisi Miring', colorClass: 'border-sky-300 bg-sky-50 text-sky-800' },
];

export function LatihanSection({
  practiceAnswers,
  onSaveAnswer,
  onResetAll,
}: LatihanSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Local draft states per question before submitting
  const [mcDrafts, setMcDrafts] = useState<Record<string, string>>({});
  const [fillDrafts, setFillDrafts] = useState<Record<string, string>>({});
  const [matchDrafts, setMatchDrafts] = useState<Record<string, Record<string, SideRole>>>({});
  const [selectedRoleToken, setSelectedRoleToken] = useState<SideRole | null>(null);
  const [feedbackByQ, setFeedbackByQ] = useState<
    Record<string, { status: 'correct' | 'wrong'; message: string }>
  >({});

  const currentQ: PracticeQuestion = PRACTICE_QUESTIONS[activeIndex];
  const savedRecord = practiceAnswers[currentQ.id];
  const currentFeedback = feedbackByQ[currentQ.id];

  const correctCount = PRACTICE_QUESTIONS.filter(
    (q) => practiceAnswers[q.id]?.isCorrect
  ).length;

  const handleCheckMc = (q: MultipleChoicePractice) => {
    const chosen = mcDrafts[q.id];
    if (!chosen) return;
    const isCorrect = chosen === q.correctOptionId;
    onSaveAnswer(q.id, isCorrect, chosen);
    setFeedbackByQ((prev) => ({
      ...prev,
      [q.id]: isCorrect
        ? { status: 'correct', message: q.reinforcement }
        : { status: 'wrong', message: q.hint },
    }));
  };

  const handleCheckFill = (q: FillInPractice) => {
    const raw = (fillDrafts[q.id] ?? '').trim();
    if (!raw) return;
    const isCorrect = isNumericAnswerCorrect(raw, q.acceptedNumericValue, q.tolerance ?? 0.02);
    onSaveAnswer(q.id, isCorrect, raw);
    setFeedbackByQ((prev) => ({
      ...prev,
      [q.id]: isCorrect
        ? { status: 'correct', message: q.reinforcement }
        : { status: 'wrong', message: q.hint },
    }));
  };

  const handleAssignMatchRole = (qId: string, sideId: string, role: SideRole) => {
    setMatchDrafts((prev) => {
      const existing = { ...(prev[qId] ?? {}) };
      // If another side already had this role, unassign it so mapping stays 1-to-1
      for (const key of Object.keys(existing)) {
        if (existing[key] === role) {
          delete existing[key];
        }
      }
      existing[sideId] = role;
      return { ...prev, [qId]: existing };
    });
    setSelectedRoleToken(null);
  };

  const handleCheckMatch = (q: MatchingSidePractice) => {
    const mapping = matchDrafts[q.id] ?? {};
    if (Object.keys(mapping).length < q.sides.length) return;
    const isCorrect = isSideMatchingCorrect(mapping, q.correctMapping);
    onSaveAnswer(q.id, isCorrect, mapping);
    setFeedbackByQ((prev) => ({
      ...prev,
      [q.id]: isCorrect
        ? { status: 'correct', message: q.reinforcement }
        : { status: 'wrong', message: q.hint },
    }));
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            Bagian 06 · 10 Soal Bervariasi dengan Petunjuk Otomatis
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Latihan Interaktif
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Jika jawabanmu belum tepat, sistem akan memberi <strong>petunjuk</strong> agar kamu bisa mencoba lagi sebelum melangkah ke kuis evaluasi.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-sm font-semibold text-slate-800 tabular-nums bg-white border border-slate-200 rounded-lg px-3.5 py-2">
            Selesai Benar: <span className="text-blue-700">{correctCount} / 10</span>
          </div>
          {Object.keys(practiceAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setFeedbackByQ({});
                setMcDrafts({});
                setFillDrafts({});
                setMatchDrafts({});
              }}
              aria-label="Reset semua jawaban latihan"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* Number Selector Strip */}
      <nav aria-label="Nomor Soal Latihan" className="flex flex-wrap gap-2">
        {PRACTICE_QUESTIONS.map((q, idx) => {
          const rec = practiceAnswers[q.id];
          const isActive = idx === activeIndex;
          let style = 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50';
          if (isActive) {
            style = 'bg-blue-700 text-white border-blue-700';
          } else if (rec?.isCorrect) {
            style = 'bg-emerald-50 text-emerald-800 border-emerald-300';
          } else if (rec && !rec.isCorrect) {
            style = 'bg-amber-50 text-amber-800 border-amber-300';
          }
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`min-w-[44px] h-10 px-3 text-sm font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${style}`}
            >
              {q.number}
            </button>
          );
        })}
      </nav>

      {/* Active Question Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div className="text-xs font-medium text-slate-500">
            Soal {currentQ.number} dari {PRACTICE_QUESTIONS.length} ·{' '}
            {currentQ.type === 'mc'
              ? 'Pilihan Ganda'
              : currentQ.type === 'fill'
              ? 'Isian Singkat'
              : 'Pencocokan Sisi (Drag & Drop / Ketuk)'}
          </div>
          {savedRecord?.isCorrect && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Sudah Terjawab Benar</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Diagram if present */}
          {currentQ.diagram && (
            <div className="lg:col-span-5 border border-slate-200 rounded-xl p-3 bg-slate-50/50">
              <TriangleDiagramSvg
                spec={currentQ.diagram}
                highlightRoles={currentQ.type !== 'match'}
              />
            </div>
          )}

          {/* Prompt & Interaction Area */}
          <div className={`${currentQ.diagram ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
            <div className="space-y-3">
              <p className="text-base font-medium text-slate-900 leading-relaxed">
                {currentQ.prompt}
              </p>
              {currentQ.formulaLatex && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg w-fit">
                  <MathFormula latex={currentQ.formulaLatex} />
                </div>
              )}
            </div>

            {/* TYPE 1: Multiple Choice */}
            {currentQ.type === 'mc' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((opt) => {
                    const selected = mcDrafts[currentQ.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setMcDrafts((prev) => ({ ...prev, [currentQ.id]: opt.id }))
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
                <button
                  type="button"
                  onClick={() => handleCheckMc(currentQ)}
                  disabled={!mcDrafts[currentQ.id]}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  Periksa Jawaban
                </button>
              </div>
            )}

            {/* TYPE 2: Fill In */}
            {currentQ.type === 'fill' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCheckFill(currentQ);
                }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor={`fill-${currentQ.id}`} className="sr-only">
                    Jawaban untuk soal {currentQ.number}
                  </label>
                  <input
                    id={`fill-${currentQ.id}`}
                    type="text"
                    value={fillDrafts[currentQ.id] ?? ''}
                    onChange={(e) =>
                      setFillDrafts((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                    }
                    placeholder={currentQ.placeholder}
                    className="w-full sm:w-64 px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                  />
                  {currentQ.unitLabel && (
                    <span className="text-sm font-medium text-slate-600">
                      {currentQ.unitLabel}
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!(fillDrafts[currentQ.id] ?? '').trim()}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  Periksa Jawaban
                </button>
              </form>
            )}

            {/* TYPE 3: Drag-and-Drop / Tap-to-Match Sides */}
            {currentQ.type === 'match' && (
              <div className="space-y-4">
                <div className="text-xs text-slate-600">
                  <strong>Cara mengisi:</strong> Seret kartu label ke kotak sisi yang sesuai, atau ketuk kartu label lalu ketuk kotak sisi (dapat juga memilih lewat dropdown).
                </div>

                {/* Draggable / Clickable Role Tokens */}
                <div className="flex flex-wrap gap-2">
                  {ROLE_OPTIONS.map((item) => {
                    const isSelected = selectedRoleToken === item.role;
                    return (
                      <button
                        key={item.role}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', item.role);
                          setSelectedRoleToken(item.role);
                        }}
                        onClick={() =>
                          setSelectedRoleToken(isSelected ? null : item.role)
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border cursor-grab active:cursor-grabbing transition-transform ${
                          item.colorClass
                        } ${isSelected ? 'ring-2 ring-blue-700 scale-[1.02]' : ''}`}
                      >
                        <GripVertical className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Target Side Drop Zones + Accessible Select */}
                <div className="space-y-2.5">
                  {currentQ.sides.map((side) => {
                    const currentMapping = matchDrafts[currentQ.id] ?? {};
                    const assignedRole = currentMapping[side.id];
                    const roleMeta = ROLE_OPTIONS.find((r) => r.role === assignedRole);

                    return (
                      <div
                        key={side.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const droppedRole = e.dataTransfer.getData('text/plain') as SideRole;
                          if (droppedRole === 'depan' || droppedRole === 'samping' || droppedRole === 'miring') {
                            handleAssignMatchRole(currentQ.id, side.id, droppedRole);
                          }
                        }}
                        className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <span className="text-sm font-semibold text-slate-900">
                          {side.label}
                        </span>

                        <div className="flex items-center gap-2">
                          {selectedRoleToken && (
                            <button
                              type="button"
                              onClick={() =>
                                handleAssignMatchRole(currentQ.id, side.id, selectedRoleToken)
                              }
                              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                            >
                              Pasang ke sini
                            </button>
                          )}

                          <label htmlFor={`select-${currentQ.id}-${side.id}`} className="sr-only">
                            Pilih peran untuk {side.label}
                          </label>
                          <select
                            id={`select-${currentQ.id}-${side.id}`}
                            value={assignedRole ?? ''}
                            onChange={(e) => {
                              const val = e.target.value as SideRole;
                              if (val) handleAssignMatchRole(currentQ.id, side.id, val);
                            }}
                            className={`px-3 py-2 text-xs font-semibold rounded-lg border min-w-[155px] cursor-pointer ${
                              roleMeta
                                ? roleMeta.colorClass
                                : 'bg-white border-slate-300 text-slate-600'
                            }`}
                          >
                            <option value="">-- Pilih / Letakkan --</option>
                            <option value="depan">Sisi Depan</option>
                            <option value="samping">Sisi Samping</option>
                            <option value="miring">Sisi Miring</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleCheckMatch(currentQ)}
                  disabled={
                    Object.keys(matchDrafts[currentQ.id] ?? {}).length <
                    currentQ.sides.length
                  }
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  Periksa Pencocokan
                </button>
              </div>
            )}

            {/* Immediate Feedback (Hint on wrong, Reinforcement on right) */}
            {currentFeedback && (
              <div
                role="status"
                data-testid="practice-feedback"
                className={`p-4 rounded-xl border space-y-1 ${
                  currentFeedback.status === 'correct'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {currentFeedback.status === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>Benar!</span>
                    </>
                  ) : (
                    <>
                      <HelpCircle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      <span>Belum tepat — coba periksa kembali</span>
                    </>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{currentFeedback.message}</p>
              </div>
            )}

            {/* Next / Prev Question controls */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Soal Sebelumnya
              </button>
              <button
                type="button"
                disabled={activeIndex === PRACTICE_QUESTIONS.length - 1}
                onClick={() =>
                  setActiveIndex((i) => Math.min(PRACTICE_QUESTIONS.length - 1, i + 1))
                }
                className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Soal Berikutnya
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
