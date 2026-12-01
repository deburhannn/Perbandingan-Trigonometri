import { CheckSquare, Square, Target } from 'lucide-react';
import { CAPAIAN_PEMBELAJARAN, LEARNING_OBJECTIVES } from '../../data/curriculumData';

interface TujuanSectionProps {
  selectedTargets: string[];
  customTarget: string;
  onToggleTarget: (targetId: string) => void;
  onChangeCustomTarget: (value: string) => void;
}

export function TujuanSection({
  selectedTargets,
  customTarget,
  onToggleTarget,
  onChangeCustomTarget,
}: TujuanSectionProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 02 · Kurikulum Merdeka Fase E
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Capaian &amp; Tujuan Pembelajaran
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Pahami kompetensi yang akan kamu capai pada pertemuan ini, lalu tentukan fokus target belajarmu sendiri.
        </p>
      </header>

      {/* Capaian Pembelajaran */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2">
        <h2 className="text-sm font-bold text-blue-700 uppercase tracking-wide">
          Capaian Pembelajaran (Fase E)
        </h2>
        <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
          {CAPAIAN_PEMBELAJARAN}
        </p>
      </section>

      {/* Daftar 4 Tujuan Pembelajaran */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Empat Tujuan Pembelajaran</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LEARNING_OBJECTIVES.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
            >
              <div className="text-xs font-mono font-semibold text-blue-700">
                {item.code}
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Target Belajarku */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">Target Belajarku</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Pilih satu atau lebih target yang ingin kamu kuasai hari ini. Pilihan ini akan ditampilkan kembali saat <strong>Refleksi Diri</strong> di akhir pembelajaran.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {LEARNING_OBJECTIVES.map((obj) => {
            const isSelected = selectedTargets.includes(obj.id);
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => onToggleTarget(obj.id)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {isSelected ? (
                  <CheckSquare className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <div className="text-sm font-semibold">{obj.targetStatement}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {obj.code} · {obj.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-200">
          <label htmlFor="custom-target-input" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Target Pribadi Tambahan (Opsional)
          </label>
          <input
            id="custom-target-input"
            type="text"
            value={customTarget}
            onChange={(e) => onChangeCustomTarget(e.target.value)}
            placeholder="Contoh: Saya ingin mendapat nilai minimal 85 di kuis evaluasi."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
          <p className="text-xs text-slate-500 mt-1.5">
            {selectedTargets.length > 0 || customTarget.trim()
              ? `Tersimpan otomatis (${selectedTargets.length} target dipilih).`
              : 'Pilih minimal satu target di atas untuk membantu fokus belajarmu.'}
          </p>
        </div>
      </section>
    </div>
  );
}
