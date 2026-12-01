import { useState } from 'react';
import { ChevronRight, Eye, RotateCcw } from 'lucide-react';
import { WORKED_EXAMPLES } from '../../data/curriculumData';
import { MathFormula } from '../MathFormula';
import { TriangleDiagramSvg } from '../TriangleDiagramSvg';

export function ContohSoalSection() {
  const [activeExampleId, setActiveExampleId] = useState<string>(WORKED_EXAMPLES[0].id);
  const [revealedStepsByEx, setRevealedStepsByEx] = useState<Record<string, number>>({
    ex1: 1,
  });

  const activeExample =
    WORKED_EXAMPLES.find((ex) => ex.id === activeExampleId) ?? WORKED_EXAMPLES[0];
  const revealedCount = revealedStepsByEx[activeExample.id] ?? 0;
  const totalSteps = activeExample.steps.length;
  const allRevealed = revealedCount >= totalSteps;

  const handleNextStep = () => {
    setRevealedStepsByEx((prev) => ({
      ...prev,
      [activeExample.id]: Math.min(totalSteps, (prev[activeExample.id] ?? 0) + 1),
    }));
  };

  const handleRevealAll = () => {
    setRevealedStepsByEx((prev) => ({
      ...prev,
      [activeExample.id]: totalSteps,
    }));
  };

  const handleResetSteps = () => {
    setRevealedStepsByEx((prev) => ({
      ...prev,
      [activeExample.id]: 0,
    }));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 05 · Pembahasan Bertahap
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Contoh Soal &amp; Penyelesaian Bertahap
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Pilih salah satu contoh soal mulai dari konsep dasar hingga penerapan dunia kerja SMK, lalu buka penyelesaiannya satu langkah demi satu langkah.
        </p>
      </header>

      {/* Example selector tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Contoh Soal">
        {WORKED_EXAMPLES.map((ex) => {
          const isActive = ex.id === activeExample.id;
          return (
            <button
              key={ex.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveExampleId(ex.id)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Contoh {ex.number}
            </button>
          );
        })}
      </div>

      {/* Active Example Card */}
      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-200 space-y-2">
          <div className="text-xs font-medium text-slate-500">
            Contoh {activeExample.number} · {activeExample.category}
          </div>
          <h2 className="text-xl font-bold text-slate-900">{activeExample.title}</h2>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Problem & Diagram */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Permasalahan
              </div>
              <p className="text-sm sm:text-base text-slate-900 leading-relaxed">
                {activeExample.problem}
              </p>
              {activeExample.contextNote && (
                <p className="text-xs text-slate-600 pt-1 border-t border-slate-200">
                  {activeExample.contextNote}
                </p>
              )}
            </div>

            <div className="border border-slate-200 rounded-xl p-3 bg-white">
              <TriangleDiagramSvg spec={activeExample.diagram} />
            </div>
          </div>

          {/* Progressive Steps */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold text-slate-700 tabular-nums">
                Langkah terbuka: {revealedCount} dari {totalSteps}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={allRevealed}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Langkah berikutnya</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleRevealAll}
                  disabled={allRevealed}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Buka semua</span>
                </button>
                {revealedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSteps}
                    aria-label="Ulangi langkah penyelesaian"
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Ulangi</span>
                  </button>
                )}
              </div>
            </div>

            {revealedCount === 0 ? (
              <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  Coba pikirkan terlebih dahulu sisi mana yang menjadi Depan, Samping, dan Miring.
                </p>
                <p className="text-xs text-slate-500">
                  Klik tombol <strong>Langkah berikutnya</strong> untuk melihat pembahasan bertahap.
                </p>
              </div>
            ) : (
              <div className="space-y-3" data-testid="revealed-steps-list">
                {activeExample.steps.slice(0, revealedCount).map((step, idx) => (
                  <div
                    key={step.title}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2"
                  >
                    <div className="text-sm font-bold text-slate-900">
                      {idx + 1}. {step.title.replace(/^Langkah \d+:\s*/i, '')}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {step.description}
                    </p>
                    {step.latex && (
                      <div className="p-3 bg-white border border-slate-200 rounded-lg overflow-x-auto">
                        <MathFormula latex={step.latex} displayMode />
                      </div>
                    )}
                  </div>
                ))}

                {allRevealed && (
                  <div className="p-4 rounded-xl border border-emerald-300 bg-emerald-50/70 space-y-1">
                    <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                      Kesimpulan Jawaban
                    </div>
                    <p className="text-sm font-semibold text-emerald-950">
                      {activeExample.finalAnswer}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
