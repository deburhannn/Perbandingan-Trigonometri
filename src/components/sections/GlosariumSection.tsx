import { useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../../data/curriculumData';
import { MathFormula } from '../MathFormula';

export function GlosariumSection() {
  const [query, setQuery] = useState('');

  const filteredGlossary = GLOSSARY_ITEMS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.term.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q) ||
      (item.symbol ?? '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-medium text-slate-500">
          Bagian 09 · Ringkasan Cepat &amp; Istilah Kunci
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Glosarium &amp; Rangkuman Rumus
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Gunakan halaman ini sebagai lembar contekan resmi saat mengulang rumus atau mencari arti istilah trigonometri.
        </p>
      </header>

      {/* Rangkuman Rumus Utama */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">Rangkuman Rumus Inti</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900">
              1. Perbandingan Utama (SinDeMi · CosSaMi · TanDeSa)
            </h3>
            <div className="space-y-1.5 text-sm">
              <div><MathFormula latex="\sin \theta = \frac{\text{Depan}}{\text{Miring}}" /></div>
              <div><MathFormula latex="\cos \theta = \frac{\text{Samping}}{\text{Miring}}" /></div>
              <div><MathFormula latex="\tan \theta = \frac{\text{Depan}}{\text{Samping}} = \frac{\sin \theta}{\cos \theta}" /></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900">
              2. Perbandingan Kebalikan (Resiprokal)
            </h3>
            <div className="space-y-1.5 text-sm">
              <div><MathFormula latex="\csc \theta = \frac{1}{\sin \theta} = \frac{\text{Miring}}{\text{Depan}}" /></div>
              <div><MathFormula latex="\sec \theta = \frac{1}{\cos \theta} = \frac{\text{Miring}}{\text{Samping}}" /></div>
              <div><MathFormula latex="\cot \theta = \frac{1}{\tan \theta} = \frac{\text{Samping}}{\text{Depan}}" /></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900">
              3. Teorema Pythagoras &amp; Sudut Komplemen
            </h3>
            <div className="space-y-1.5 text-sm">
              <div><MathFormula latex="\text{Miring}^2 = \text{Depan}^2 + \text{Samping}^2" /></div>
              <div><MathFormula latex="\sin(90^\circ - \theta) = \cos \theta" /></div>
              <div><MathFormula latex="\cos(90^\circ - \theta) = \sin \theta" /></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900">
              4. Trik Cepat Menghitung Panjang Sisi Vokasi
            </h3>
            <div className="space-y-1.5 text-sm">
              <div><MathFormula latex="\text{Sisi Depan} = \text{Miring} \times \sin \theta" /></div>
              <div><MathFormula latex="\text{Sisi Samping} = \text{Miring} \times \cos \theta" /></div>
              <div><MathFormula latex="\text{Sisi Depan} = \text{Samping} \times \tan \theta" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Glosarium dengan Pencarian */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">Glosarium Istilah</h2>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="glossary-search" className="sr-only">
              Cari istilah glosarium
            </label>
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari istilah (mis. hipotenusa)..."
              className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        {filteredGlossary.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-lg">
            Istilah &ldquo;{query}&rdquo; tidak ditemukan. Coba kata kunci lain.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredGlossary.map((item) => (
              <div key={item.term} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.term}
                  </h3>
                  {item.symbol && (
                    <span className="text-xs font-mono text-blue-700 font-semibold">
                      {item.symbol}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
