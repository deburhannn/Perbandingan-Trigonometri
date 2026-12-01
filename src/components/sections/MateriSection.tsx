import { useState } from 'react';
import { getSpecialAnglesTable } from '../../utils/trigMath';
import { InteractiveTriangleLab } from '../InteractiveTriangleLab';
import { MathFormula } from '../MathFormula';

type MateriTab = 'simulasi' | 'definisi' | 'istimewa';

export function MateriSection() {
  const [activeTab, setActiveTab] = useState<MateriTab>('simulasi');
  const [derivationMode, setDerivationMode] = useState<'45' | '30-60'>('30-60');

  const specialAngles = getSpecialAnglesTable();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 04 · Eksplorasi Konsep &amp; Rumus
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Materi Interaktif Trigonometri
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Eksplorasi hubungan sisi dan sudut secara langsung melalui simulasi segitiga dinamis, pelajari 6 perbandingan beserta kebalikannya, dan pahami penurunan sudut istimewa.
        </p>
      </header>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Submateri Trigonometri"
        className="flex items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-full sm:w-fit overflow-x-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'simulasi'}
          onClick={() => setActiveTab('simulasi')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'simulasi'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          1. Simulasi Segitiga (SVG)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'definisi'}
          onClick={() => setActiveTab('definisi')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'definisi'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          2. 6 Perbandingan &amp; Kebalikan
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'istimewa'}
          onClick={() => setActiveTab('istimewa')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'istimewa'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          3. Sudut Istimewa (0°–90°)
        </button>
      </div>

      {/* TAB 1: Simulasi Segitiga SVG */}
      {activeTab === 'simulasi' && (
        <div className="space-y-6">
          <InteractiveTriangleLab />

          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Temuan Penting dari Simulasi
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>
                <strong>Sisi Miring (Hipotenusa)</strong> selalu berada di depan sudut siku-siku 90° (sisi AB). Posisinya tetap meskipun sudut acuan dipindahkan.
              </li>
              <li>
                <strong>Sisi Depan &amp; Sisi Samping bersifat relatif:</strong> Saat sudut acuan dipindah dari Titik A ke Titik B, sisi yang tadinya Sisi Depan (BC) berubah menjadi Sisi Samping, dan sebaliknya (AC menjadi Sisi Depan).
              </li>
              <li>
                Perhatikan nilai <MathFormula latex="\sin \theta" /> dan <MathFormula latex="\cos (90^\circ - \theta)" />: nilainya selalu sama! Contohnya <MathFormula latex="\sin 30^\circ = \cos 60^\circ = 0{,}5" />.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 2: Definisi 6 Perbandingan & Hubungan Kebalikan */}
      {activeTab === 'definisi' && (
        <div className="space-y-6">
          {/* Jembatan Keledai */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Tiga Perbandingan Utama &amp; Jembatan Keledai
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Gunakan singkatan <strong>SinDeMi, CosSaMi, TanDeSa</strong> untuk mengingat rumus perbandingan sisi terhadap sudut lancip θ.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-3">
                <div className="text-xs font-mono font-bold text-blue-700">SinDeMi</div>
                <h3 className="text-lg font-bold text-slate-900">Sinus (sin θ)</h3>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\sin \theta = \frac{\text{Depan}}{\text{Miring}}" displayMode />
                </div>
                <p className="text-xs text-slate-600">
                  Membandingkan panjang <span className="text-red-700 font-semibold">Sisi Depan</span> sudut θ dengan <span className="text-sky-700 font-semibold">Sisi Miring</span>.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-3">
                <div className="text-xs font-mono font-bold text-blue-700">CosSaMi</div>
                <h3 className="text-lg font-bold text-slate-900">Kosinus (cos θ)</h3>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\cos \theta = \frac{\text{Samping}}{\text{Miring}}" displayMode />
                </div>
                <p className="text-xs text-slate-600">
                  Membandingkan panjang <span className="text-emerald-700 font-semibold">Sisi Samping</span> sudut θ dengan <span className="text-sky-700 font-semibold">Sisi Miring</span>.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-3">
                <div className="text-xs font-mono font-bold text-blue-700">TanDeSa</div>
                <h3 className="text-lg font-bold text-slate-900">Tangen (tan θ)</h3>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\tan \theta = \frac{\text{Depan}}{\text{Samping}} = \frac{\sin \theta}{\cos \theta}" displayMode />
                </div>
                <p className="text-xs text-slate-600">
                  Membandingkan panjang <span className="text-red-700 font-semibold">Sisi Depan</span> dengan <span className="text-emerald-700 font-semibold">Sisi Samping</span> sudut θ.
                </p>
              </div>
            </div>
          </section>

          {/* Hubungan Kebalikan */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Tiga Perbandingan Kebalikan (Resiprokal)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Kosekan, sekan, dan kotangen diperoleh dengan membalik pembilang dan penyebut dari sin, cos, dan tan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-slate-200 rounded-xl p-5 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900">Kosekan (csc θ)</h3>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\csc \theta = \frac{1}{\sin \theta} = \frac{\text{Miring}}{\text{Depan}}" displayMode />
                </div>
                <p className="text-xs text-slate-600">Kebalikan dari Sinus (<MathFormula latex="\sin \theta \neq 0" />).</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900">Sekan (sec θ)</h3>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\sec \theta = \frac{1}{\cos \theta} = \frac{\text{Miring}}{\text{Samping}}" displayMode />
                </div>
                <p className="text-xs text-slate-600">Kebalikan dari Kosinus (<MathFormula latex="\cos \theta \neq 0" />).</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900">Kotangen (cot θ)</h3>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-center">
                  <MathFormula latex="\cot \theta = \frac{1}{\tan \theta} = \frac{\text{Samping}}{\text{Depan}}" displayMode />
                </div>
                <p className="text-xs text-slate-600">Kebalikan dari Tangen (<MathFormula latex="\tan \theta \neq 0" />).</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Sudut Istimewa & Penurunannya */}
      {activeTab === 'istimewa' && (
        <div className="space-y-6">
          {/* Tabel Sudut Istimewa */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                Tabel Nilai Eksak Sudut Istimewa (0°, 30°, 45°, 60°, 90°)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Gunakan bentuk eksak di bawah ini untuk perhitungan teknik yang presisi tanpa pembulatan dini.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-3 px-4 font-bold">Sudut (θ)</th>
                    <th className="py-3 px-4 font-bold">sin θ</th>
                    <th className="py-3 px-4 font-bold">cos θ</th>
                    <th className="py-3 px-4 font-bold">tan θ</th>
                    <th className="py-3 px-4 font-bold">csc θ</th>
                    <th className="py-3 px-4 font-bold">sec θ</th>
                    <th className="py-3 px-4 font-bold">cot θ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {specialAngles.map((row) => (
                    <tr key={row.angleDeg} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4 font-mono font-bold text-blue-700">
                        {row.angleDeg}°
                      </td>
                      <td className="py-3.5 px-4">
                        <MathFormula latex={row.sinLatex} />
                        {row.sinApprox.includes('≈') && (
                          <div className="text-xs font-mono text-slate-500 mt-0.5">{row.sinApprox}</div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <MathFormula latex={row.cosLatex} />
                        {row.cosApprox.includes('≈') && (
                          <div className="text-xs font-mono text-slate-500 mt-0.5">{row.cosApprox}</div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {row.angleDeg === 90 ? (
                          <span className="text-xs font-semibold text-red-700">tidak terdefinisi</span>
                        ) : (
                          <>
                            <MathFormula latex={row.tanLatex} />
                            {row.tanApprox.includes('≈') && (
                              <div className="text-xs font-mono text-slate-500 mt-0.5">{row.tanApprox}</div>
                            )}
                          </>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {row.angleDeg === 0 ? (
                          <span className="text-xs text-slate-500">tidak terdefinisi</span>
                        ) : (
                          <MathFormula latex={row.cscLatex} />
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {row.angleDeg === 90 ? (
                          <span className="text-xs text-slate-500">tidak terdefinisi</span>
                        ) : (
                          <MathFormula latex={row.secLatex} />
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {row.angleDeg === 0 ? (
                          <span className="text-xs text-slate-500">tidak terdefinisi</span>
                        ) : (
                          <MathFormula latex={row.cotLatex} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Penurunan Segitiga Khusus */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Dari Mana Nilai Sudut Istimewa Berasal?
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Pilih dua segitiga khusus di bawah untuk melihat penurunan rumusnya secara geometris.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit shrink-0">
                <button
                  type="button"
                  onClick={() => setDerivationMode('30-60')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    derivationMode === '30-60'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Segitiga 30°–60°–90°
                </button>
                <button
                  type="button"
                  onClick={() => setDerivationMode('45')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    derivationMode === '45'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Segitiga 45°–45°–90°
                </button>
              </div>
            </div>

            {derivationMode === '30-60' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <svg viewBox="0 0 320 250" className="w-full h-auto" role="img" aria-label="Penurunan segitiga 30-60-90 dari segitiga sama sisi bersisi 2">
                    {/* Dashed left half of equilateral triangle */}
                    <polygon
                      points="40,210 160,35 160,210"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    {/* Active right half 30-60-90 */}
                    <polygon
                      points="160,210 280,210 160,35"
                      fill="rgba(29, 78, 216, 0.1)"
                      stroke="#1D4ED8"
                      strokeWidth="3"
                    />
                    <path d="M 160 196 L 174 196 L 174 210" fill="none" stroke="#0F172A" strokeWidth="1.8" />
                    <text x="172" y="75" className="fill-blue-700 text-[12px] font-bold font-mono">30°</text>
                    <text x="245" y="200" className="fill-blue-700 text-[12px] font-bold font-mono">60°</text>
                    <text x="220" y="230" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">alas = 1</text>
                    <text x="234" y="118" className="fill-sky-700 text-[13px] font-bold">miring = 2</text>
                    <text x="150" y="130" textAnchor="end" className="fill-red-700 text-[13px] font-bold">tinggi = √3</text>
                  </svg>
                </div>
                <div className="lg:col-span-7 space-y-3 text-sm text-slate-700">
                  <h3 className="text-base font-bold text-slate-900">
                    Membelah Segitiga Sama Sisi Bersisi 2 Satuan
                  </h3>
                  <p>
                    Ambil segitiga sama sisi dengan panjang setiap sisinya <strong>2 satuan</strong> (ketiga sudutnya 60°). Belah tepat di tengah menjadi dua segitiga siku-siku kongruen bersudut <strong>30°–60°–90°</strong>:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-5">
                    <li>Alas terbelah dua menjadi <MathFormula latex="1" /> satuan, sedangkan sisi miring tetap <MathFormula latex="2" /> satuan.</li>
                    <li>Dengan Pythagoras, tinggi segitiga = <MathFormula latex="\sqrt{2^2 - 1^2} = \sqrt{3}" /> satuan.</li>
                  </ul>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="font-bold text-slate-900 mb-1">Untuk Sudut 30°</div>
                      <div className="space-y-1">
                        <div><MathFormula latex="\sin 30^\circ = \frac{1}{2}" /></div>
                        <div><MathFormula latex="\cos 30^\circ = \frac{\sqrt{3}}{2} = \frac{1}{2}\sqrt{3}" /></div>
                        <div><MathFormula latex="\tan 30^\circ = \frac{1}{\sqrt{3}} = \frac{1}{3}\sqrt{3}" /></div>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="font-bold text-slate-900 mb-1">Untuk Sudut 60°</div>
                      <div className="space-y-1">
                        <div><MathFormula latex="\sin 60^\circ = \frac{\sqrt{3}}{2} = \frac{1}{2}\sqrt{3}" /></div>
                        <div><MathFormula latex="\cos 60^\circ = \frac{1}{2}" /></div>
                        <div><MathFormula latex="\tan 60^\circ = \frac{\sqrt{3}}{1} = \sqrt{3}" /></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <svg viewBox="0 0 320 250" className="w-full h-auto" role="img" aria-label="Penurunan segitiga siku-siku sama kaki 45-45-90">
                    <polygon
                      points="70,205 240,205 240,35"
                      fill="rgba(29, 78, 216, 0.1)"
                      stroke="#1D4ED8"
                      strokeWidth="3"
                    />
                    <path d="M 225 205 L 225 190 L 240 190" fill="none" stroke="#0F172A" strokeWidth="1.8" />
                    <text x="108" y="193" className="fill-blue-700 text-[12px] font-bold font-mono">45°</text>
                    <text x="215" y="75" className="fill-blue-700 text-[12px] font-bold font-mono">45°</text>
                    <text x="155" y="226" textAnchor="middle" className="fill-emerald-700 text-[13px] font-bold">samping = 1</text>
                    <text x="250" y="125" className="fill-red-700 text-[13px] font-bold">depan = 1</text>
                    <text x="140" y="110" textAnchor="end" className="fill-sky-700 text-[13px] font-bold">miring = √2</text>
                  </svg>
                </div>
                <div className="lg:col-span-7 space-y-3 text-sm text-slate-700">
                  <h3 className="text-base font-bold text-slate-900">
                    Segitiga Siku-Siku Sama Kaki (1 – 1 – √2)
                  </h3>
                  <p>
                    Sebuah persegi bersisi <strong>1 satuan</strong> yang dibelah diagonalnya membentuk segitiga siku-siku sama kaki dengan kedua sudut lancip sebesar <strong>45°</strong>:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-5">
                    <li>Kedua kaki siku-siku sama panjang: sisi depan = <MathFormula latex="1" /> dan sisi samping = <MathFormula latex="1" />.</li>
                    <li>Dengan Pythagoras, panjang diagonal (sisi miring) = <MathFormula latex="\sqrt{1^2 + 1^2} = \sqrt{2}" />.</li>
                  </ul>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 mt-2">
                    <div className="font-bold text-slate-900">Rasio Sudut 45°</div>
                    <div className="flex flex-wrap gap-6">
                      <MathFormula latex="\sin 45^\circ = \frac{1}{\sqrt{2}} = \frac{1}{2}\sqrt{2}" />
                      <MathFormula latex="\cos 45^\circ = \frac{1}{\sqrt{2}} = \frac{1}{2}\sqrt{2}" />
                      <MathFormula latex="\tan 45^\circ = \frac{1}{1} = 1" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
