import { BookMarked, GraduationCap, RotateCcw, School, User } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/curriculumData';

interface ProfilSectionProps {
  onResetAllProgress: () => void;
}

export function ProfilSection({ onResetAllProgress }: ProfilSectionProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 10 · Identitas &amp; Sumber Referensi
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Profil Pengembang &amp; Referensi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Informasi pengembang Multimedia Pembelajaran Interaktif (MPI) serta daftar sumber rujukan kurikulum.
        </p>
      </header>

      {/* Kartu Identitas Pengembang */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-blue-700" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Nama Pengembang</div>
              <div className="text-base font-bold text-slate-900">
                {DEVELOPER_PROFILE.developerName}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                {DEVELOPER_PROFILE.developerRole}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <School className="w-5 h-5 text-slate-700" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Sekolah / Instansi</div>
              <div className="text-base font-bold text-slate-900">
                {DEVELOPER_PROFILE.schoolName}
              </div>
              <div className="text-xs font-mono text-slate-600 mt-0.5">
                {DEVELOPER_PROFILE.email}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-slate-700" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Mata Pelajaran &amp; Jenjang</div>
              <div className="text-sm font-bold text-slate-900">
                {DEVELOPER_PROFILE.subject}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Alokasi Waktu: {DEVELOPER_PROFILE.duration} · Tahun {DEVELOPER_PROFILE.year}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Referensi */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <BookMarked className="w-5 h-5 text-blue-700" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900">Sumber Referensi</h2>
        </div>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
          {DEVELOPER_PROFILE.references.map((ref) => (
            <li key={ref}>{ref}</li>
          ))}
        </ol>
      </section>

      {/* Pengelolaan Data Lokal */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Kelola Data Belajar di Perangkat Ini
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Progres kunjungan, target belajar, nilai kuis, dan catatan refleksi disimpan secara lokal di browser (localStorage).
          </p>
        </div>
        <button
          type="button"
          onClick={onResetAllProgress}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-red-300 bg-red-50 text-red-800 hover:bg-red-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Hapus Semua Progres</span>
        </button>
      </section>
    </div>
  );
}
