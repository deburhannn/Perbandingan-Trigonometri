import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Target } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../../data/curriculumData';
import type { LearningObjectiveId, ReflectionState, SectionId } from '../../types/mpi';

interface RefleksiSectionProps {
  reflection: ReflectionState;
  selectedTargets: string[];
  customTarget: string;
  latestQuizPercentage: number | null;
  practiceCorrectCount: number;
  onUpdateReflection: (updated: ReflectionState) => void;
  onNavigate: (section: SectionId) => void;
}

const SCALE_LABELS = [
  { value: 1, label: '1 · Belum Paham' },
  { value: 2, label: '2 · Mulai Paham' },
  { value: 3, label: '3 · Paham' },
  { value: 4, label: '4 · Sangat Paham' },
];

export function RefleksiSection({
  reflection,
  selectedTargets,
  customTarget,
  latestQuizPercentage,
  practiceCorrectCount,
  onUpdateReflection,
  onNavigate,
}: RefleksiSectionProps) {
  const [savedNotice, setSavedNotice] = useState(false);

  const handleRatingChange = (tpId: LearningObjectiveId, val: number) => {
    onUpdateReflection({
      ...reflection,
      ratings: {
        ...reflection.ratings,
        [tpId]: val,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateReflection({
      ...reflection,
      updatedAt: new Date().toISOString(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const ratedValues = Object.values(reflection.ratings).filter((v) => v > 0);
  const averageRating =
    ratedValues.length > 0
      ? (ratedValues.reduce((a, b) => a + b, 0) / ratedValues.length).toFixed(1)
      : '—';

  const targetObjects = LEARNING_OBJECTIVES.filter((o) =>
    selectedTargets.includes(o.id)
  );

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 08 · Evaluasi Diri &amp; Tindak Lanjut
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Refleksi Diri
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Nilai tingkat pemahamanmu untuk setiap tujuan pembelajaran (skala 1–4), catat bagian yang masih terasa sulit, dan bandingkan pencapaianmu dengan <strong>Target Belajarku</strong> di awal.
        </p>
      </header>

      {/* Perbandingan dengan Target Belajarku */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Perbandingan dengan &ldquo;Target Belajarku&rdquo;
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ringkasan target awal yang kamu pilih dibandingkan hasil latihan &amp; kuis evaluasi.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              <div className="text-slate-500">Latihan Benar</div>
              <div className="text-sm font-bold text-slate-900">{practiceCorrectCount} / 10</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              <div className="text-slate-500">Skor Kuis Terakhir</div>
              <div className="text-sm font-bold text-blue-700">
                {latestQuizPercentage !== null ? `${latestQuizPercentage}` : 'Belum ada'}
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              <div className="text-slate-500">Rata-rata Diri</div>
              <div className="text-sm font-bold text-slate-900">{averageRating} / 4</div>
            </div>
          </div>
        </div>

        {targetObjects.length === 0 && !customTarget.trim() ? (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Kamu belum memilih target di halaman Tujuan Pembelajaran.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('tujuan')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pilih Target Belajarku
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {targetObjects.map((obj) => {
              const myRating = reflection.ratings[obj.id] ?? 0;
              return (
                <div
                  key={obj.id}
                  className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {obj.targetStatement}
                    </div>
                    <div className="text-xs text-slate-500">
                      {obj.code} · {obj.title}
                    </div>
                  </div>
                  <div className="text-xs font-semibold shrink-0">
                    {myRating === 0 ? (
                      <span className="text-slate-500">Belum dinilai di bawah</span>
                    ) : myRating >= 3 ? (
                      <span className="text-emerald-700">
                        Tercapai (Skala {myRating}/4)
                      </span>
                    ) : (
                      <span className="text-amber-700">
                        Perlu Penguatan (Skala {myRating}/4)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            {customTarget.trim() && (
              <div className="p-3.5 rounded-lg border border-slate-200 bg-blue-50/40 text-sm text-slate-800">
                <strong>Target Pribadi:</strong> {customTarget}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Penilaian Skala 1-4 per Tujuan */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Penilaian Pemahaman Mandiri (Skala 1–4)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Jujurlah pada diri sendiri agar kamu tahu materi mana yang sudah mantap dan mana yang perlu diulang.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {LEARNING_OBJECTIVES.map((obj) => {
            const currentRating = reflection.ratings[obj.id] ?? 0;
            return (
              <div
                key={obj.id}
                className="p-4 rounded-xl border border-slate-200 space-y-3"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-blue-700">
                    {obj.code}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {obj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    {obj.description}
                  </p>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="group"
                  aria-label={`Skala pemahaman untuk ${obj.title}`}
                >
                  {SCALE_LABELS.map((item) => {
                    const active = currentRating === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleRatingChange(obj.id, item.value)}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Catatan Bagian Sulit */}
      <form
        onSubmit={handleSaveNotes}
        className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-slate-900">
          Catatan Refleksi Tertulis
        </h2>

        <div className="space-y-1.5">
          <label htmlFor="hardest-part" className="block text-sm font-semibold text-slate-900">
            Bagian materi mana yang masih terasa sulit atau membingungkan?
          </label>
          <textarea
            id="hardest-part"
            rows={3}
            value={reflection.hardestPart}
            onChange={(e) =>
              onUpdateReflection({ ...reflection, hardestPart: e.target.value })
            }
            placeholder="Contoh: Saya masih sering tertukar antara tan 30° dan tan 60°, serta cara menentukan tinggi mata pada soal sudut elevasi."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="next-plan" className="block text-sm font-semibold text-slate-900">
            Langkah perbaikan yang akan saya lakukan berikutnya:
          </label>
          <textarea
            id="next-plan"
            rows={2}
            value={reflection.nextActionPlan}
            onChange={(e) =>
              onUpdateReflection({ ...reflection, nextActionPlan: e.target.value })
            }
            placeholder="Contoh: Mengulang kembali tabel penurunan segitiga 30°-60°-90° dan mengerjakan ulang kuis evaluasi."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
          >
            Simpan Refleksi
          </button>

          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700" role="status">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Refleksi tersimpan di perangkat ini.</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
