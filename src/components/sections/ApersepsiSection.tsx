import { useState } from 'react';
import { HelpCircle, Lightbulb, Wrench } from 'lucide-react';
import { APERSEPSI_CASES } from '../../data/curriculumData';
import ladderImg from '../../assets/images/apersepsi_electrician_ladder_1796131387305.jpg';
import solarImg from '../../assets/images/apersepsi_solar_roof_1796131387817.jpg';
import rampImg from '../../assets/images/apersepsi_wheelchair_ramp_1796131388069.jpg';

const APERSEPSI_IMAGE_MAP: Record<string, string> = {
  tangga: ladderImg,
  'panel-surya': solarImg,
  ramp: rampImg,
};

interface ApersepsiSectionProps {
  apersepsiNotes: Record<string, string>;
  onUpdateNote: (caseId: string, note: string) => void;
  onGoToMateri: () => void;
}

function RoofTrussSvg() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full bg-slate-50"
      role="img"
      aria-label="Diagram rangka kuda-kuda atap segitiga siku-siku dengan kemiringan 30 derajat"
    >
      <defs>
        <pattern id="roof-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#roof-grid)" />
      {/* Symmetric roof outline */}
      <polygon
        points="40,220 200,115 360,220"
        fill="rgba(2, 132, 199, 0.08)"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Highlighted right-triangle half */}
      <polygon
        points="40,220 200,115 200,220"
        fill="rgba(29, 78, 216, 0.14)"
        stroke="#1D4ED8"
        strokeWidth="3"
      />
      {/* Right angle box */}
      <path d="M 186 220 L 186 206 L 200 206" fill="none" stroke="#0F172A" strokeWidth="2" />
      {/* Angle arc */}
      <path d="M 85 220 A 45 45 0 0 0 77 196" fill="none" stroke="#DC2626" strokeWidth="2.5" />
      <text x="95" y="208" className="fill-red-700 text-[13px] font-bold font-mono">
        30°
      </text>
      <text x="120" y="242" textAnchor="middle" className="fill-emerald-700 text-[12px] font-bold">
        Setengah bentang = 6 m
      </text>
      <text x="210" y="172" className="fill-red-700 text-[12px] font-bold">
        Tinggi = ?
      </text>
      <text x="108" y="152" textAnchor="end" className="fill-blue-700 text-[12px] font-bold">
        Kaso miring = ?
      </text>
    </svg>
  );
}

export function ApersepsiSection({
  apersepsiNotes,
  onUpdateNote,
  onGoToMateri,
}: ApersepsiSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [selectedPrediction, setSelectedPrediction] = useState<string>('');

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 03 · Masalah Pemantik Kontekstual SMK
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Mengapa Teknisi SMK Membutuhkan Trigonometri?
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Di lapangan kerja, teknisi sering hanya dapat mengukur satu sisi dan satu sudut kemiringan. Perhatikan 4 situasi kejuruan berikut dan tuliskan dugaan awalmu.
        </p>
      </header>

      {/* 4 Vocational Case Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {APERSEPSI_CASES.map((item, idx) => {
          const resolvedImageSrc = APERSEPSI_IMAGE_MAP[item.id] ?? item.imagePath;
          return (
          <article
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden flex items-center justify-center">
              {item.svgType === 'atap' ? (
                <RoofTrussSvg />
              ) : resolvedImageSrc && !imgErrors[item.id] ? (
                <img
                  src={resolvedImageSrc}
                  alt={item.imageAlt ?? item.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-6 text-center space-y-2">
                  <Wrench className="w-10 h-10 text-blue-700 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                </div>
              )}
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-slate-500">
                  Kasus 0{idx + 1} · {item.field} · {item.highlightAngle}
                </div>
                <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-2">
                <div className="flex items-start gap-2 text-sm font-semibold text-slate-900">
                  <HelpCircle className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item.question}</span>
                </div>
                <label className="sr-only" htmlFor={`note-${item.id}`}>
                  Jawaban sementara untuk {item.title}
                </label>
                <input
                  id={`note-${item.id}`}
                  type="text"
                  value={apersepsiNotes[item.id] ?? ''}
                  onChange={(e) => onUpdateNote(item.id, e.target.value)}
                  placeholder="Tulis dugaan atau ide caramu di sini..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>
            </div>
          </article>
          );
        })}
      </div>

      {/* Pertanyaan Pemantik Sebelum Masuk Materi */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Pertanyaan Pemantik Sebelum Masuk Materi
            </h2>
            <p className="text-sm text-slate-600">
              Jika sebuah segitiga siku-siku diperbesar 2 kali lipat panjang sisi-sisinya, tetapi sudut lancipnya tetap 30°, apakah perbandingan antara sisi depan dan sisi miringnya ikut berubah?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              id: 'tetap',
              label: 'Tetap sama (konstan)',
              feedback:
                'Prediksimu tepat! Segitiga yang memiliki sudut sama bersifat sebangun, sehingga perbandingan sisi-sisinya selalu tetap. Inilah dasar dari sin, cos, dan tan!',
            },
            {
              id: 'dua-kali',
              label: 'Menjadi dua kali lipat',
              feedback:
                'Coba kita buktikan nanti! Jika pembilang dan penyebut sama-sama dikali 2, misalnya (2×3)/(2×6), hasil baginya justru tetap 1/2.',
            },
            {
              id: 'setengah',
              label: 'Menjadi setengahnya',
              feedback:
                'Menarik! Mari kita uji langsung dugaanmu menggunakan Lab Segitiga Siku-Siku Interaktif pada bagian Materi.',
            },
          ].map((opt) => {
            const active = selectedPrediction === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedPrediction(opt.id)}
                className={`p-3.5 text-left rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selectedPrediction && (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-700">
              {selectedPrediction === 'tetap'
                ? 'Prediksimu tepat! Karena segitiga-segitiga tersebut sebangun, rasio panjang sisinya selalu tetap. Mari uji langsung dengan slider di Materi Interaktif.'
                : 'Ayo buktikan langsung dugaanmu dengan menggeser slider Panjang Sisi Miring pada Lab Segitiga di Materi Interaktif!'}
            </p>
            <button
              type="button"
              onClick={onGoToMateri}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Uji di Materi Interaktif
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
