import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers, Target } from 'lucide-react';
import type { SectionId } from '../../types/mpi';
import { DEVELOPER_PROFILE } from '../../data/curriculumData';
import heroTrigonometryImg from '../../assets/images/hero_smk_trigonometry_1796131387180.jpg';

interface BerandaSectionProps {
  onStartLearning: () => void;
  onNavigate: (section: SectionId) => void;
  hasStarted: boolean;
  lastSectionTitle: string;
}

export function BerandaSection({
  onStartLearning,
  onNavigate,
  hasStarted,
  lastSectionTitle,
}: BerandaSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Copy */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>{DEVELOPER_PROFILE.subject}</span>
                <span aria-hidden="true">·</span>
                <span>{DEVELOPER_PROFILE.duration}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Perbandingan Trigonometri pada Segitiga Siku-Siku
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Pahami hubungan sudut dan sisi segitiga siku-siku secara visual, kuasai nilai sudut istimewa, dan terapkan langsung untuk menyelesaikan pekerjaan lapangan di bidang kejuruan SMK.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{hasStarted ? `Lanjutkan: ${lastSectionTitle}` : 'Mulai Belajar'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>Buka Simulasi Segitiga</span>
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 min-h-[240px] flex items-center justify-center relative overflow-hidden">
            {!heroImgError ? (
              <img
                src={heroTrigonometryImg}
                alt="Ilustrasi penerapan trigonometri SMK: teodolit survei, panel surya miring, dan gambar teknik atap bangunan."
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="p-8 text-center space-y-2">
                <Compass className="w-12 h-12 text-blue-700 mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-800">
                  Ilustrasi Geometri &amp; Vokasi SMK
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ringkasan Alur & Petunjuk Penggunaan */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Petunjuk Penggunaan MPI</h2>
          <p className="text-sm text-slate-600 mt-1">
            Ikuti empat tahapan utama berikut agar hasil belajar optimal dalam 2 × 45 menit. Semua progres, skor kuis, dan catatanmu tersimpan otomatis di perangkat ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>01</span>
              <Target className="w-4 h-4 text-blue-700" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Tetapkan Target</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Baca Tujuan Pembelajaran lalu pilih fokus pada fitur <strong>Target Belajarku</strong> sebelum masuk ke materi.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>02</span>
              <Compass className="w-4 h-4 text-blue-700" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Eksplorasi Visual</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Amati kasus nyata SMK di <strong>Apersepsi</strong>, lalu uji coba slider sudut &amp; perpindahan titik acuan di <strong>Materi Interaktif</strong>.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>03</span>
              <Layers className="w-4 h-4 text-blue-700" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Berlatih Bertahap</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pelajari <strong>Contoh Soal</strong> langkah demi langkah, kemudian uji pemahamanmu lewat 10 soal <strong>Latihan</strong> berumpan balik.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>04</span>
              <CheckCircle2 className="w-4 h-4 text-blue-700" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Evaluasi &amp; Refleksi</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kerjakan <strong>Kuis Evaluasi</strong> (KKTP 75) dan isi <strong>Refleksi Diri</strong> untuk mengecek ketercapaian target belajarmu.
            </p>
          </div>
        </div>
      </section>

      {/* Shortcut Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Navigasi Fleksibel</h3>
            <p className="text-sm text-slate-600">
              Gunakan menu di samping/atas atau tombol <strong>Sebelumnya / Berikutnya</strong> di bagian bawah setiap halaman.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('tujuan')}
          className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Lihat Tujuan Pembelajaran
        </button>
      </section>
    </div>
  );
}
