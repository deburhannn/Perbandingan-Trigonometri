import { useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import type { VertexRef } from '../types/mpi';
import { calculateTriangleMetrics, degToRad, formatDecimalId } from '../utils/trigMath';
import { MathFormula } from './MathFormula';

const ANGLE_PRESETS = [30, 37, 45, 53, 60];

export function InteractiveTriangleLab() {
  const [theta, setTheta] = useState<number>(37);
  const [hypotenuse, setHypotenuse] = useState<number>(10);
  const [refVertex, setRefVertex] = useState<VertexRef>('A');

  const metrics = calculateTriangleMetrics(theta, hypotenuse, refVertex);

  const handleToggleRefVertex = () => {
    const nextVertex: VertexRef = refVertex === 'A' ? 'B' : 'A';
    // Pertahankan bentuk segitiga saat memindahkan sudut acuan sehingga siswa melihat sisi Depan & Samping bertukar!
    const complementaryTheta = Math.min(89, Math.max(1, 90 - theta));
    setRefVertex(nextVertex);
    setTheta(complementaryTheta);
  };

  const handleReset = () => {
    setTheta(37);
    setHypotenuse(10);
    setRefVertex('A');
  };

  // Hitung koordinat SVG proporsional berdasarkan angleADeg (agar segitiga stabil di ruang gambar)
  const svgW = 540;
  const svgH = 330;
  const padBottom = 56;
  const maxDrawBase = 260;
  const maxDrawVert = 210;

  const radA = degToRad(metrics.angleADeg);
  const cosA = Math.cos(radA);
  const sinA = Math.sin(radA);
  const drawScale = Math.min(maxDrawBase / Math.max(0.08, cosA), maxDrawVert / Math.max(0.08, sinA));

  const basePx = cosA * drawScale;
  const vertPx = sinA * drawScale;

  // Geser sedikit ke kiri agar sisi kanan memiliki ruang cukup untuk label BC
  const startX = Math.max(92, (svgW - basePx) / 2 - 36);
  const ax = startX;
  const ay = svgH - padBottom;
  const cx = startX + basePx;
  const cy = ay;
  const bx = cx;
  const by = cy - vertPx;

  const colorDepan = '#DC2626'; // Merah koral
  const colorSamping = '#059669'; // Hijau zamrud
  const colorMiring = '#0284C7'; // Biru laut

  const colorBC = refVertex === 'A' ? colorDepan : colorSamping;
  const colorAC = refVertex === 'A' ? colorSamping : colorDepan;

  // Busur sudut aktif θ
  const arcR = Math.min(38, Math.max(18, Math.min(basePx, vertPx) * 0.35));
  let arcFillPath = '';
  let arcStrokePath = '';
  let labelThetaX = ax + 45;
  let labelThetaY = ay - 16;

  if (refVertex === 'A') {
    const sx = ax + arcR;
    const sy = ay;
    const ex = ax + arcR * Math.cos(radA);
    const ey = ay - arcR * Math.sin(radA);
    arcStrokePath = `M ${sx} ${sy} A ${arcR} ${arcR} 0 0 0 ${ex} ${ey}`;
    arcFillPath = `M ${ax} ${ay} L ${sx} ${sy} A ${arcR} ${arcR} 0 0 0 ${ex} ${ey} Z`;
    const mid = radA / 2;
    labelThetaX = ax + (arcR + 22) * Math.cos(mid);
    labelThetaY = ay - (arcR + 18) * Math.sin(mid);
  } else {
    const radB = degToRad(metrics.angleBDeg);
    const sx = bx;
    const sy = by + arcR;
    const ex = bx - arcR * Math.sin(radB);
    const ey = by + arcR * Math.cos(radB);
    arcStrokePath = `M ${sx} ${sy} A ${arcR} ${arcR} 0 0 1 ${ex} ${ey}`;
    arcFillPath = `M ${bx} ${by} L ${sx} ${sy} A ${arcR} ${arcR} 0 0 1 ${ex} ${ey} Z`;
    const mid = radB / 2;
    labelThetaX = bx - (arcR + 24) * Math.sin(mid);
    labelThetaY = by + (arcR + 20) * Math.cos(mid);
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Lab Segitiga Siku-Siku Interaktif
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Geser sudut θ atau pindahkan posisi sudut acuan antara Titik A dan Titik B untuk mengamati perubahan sisi dan rasio trigonometri.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleRefVertex}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            <span>Pindah Sudut Acuan ke Titik {refVertex === 'A' ? 'B' : 'A'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Atur ulang simulasi segitiga"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Two-zone Educational Sandbox: Left Visual Stage (60%), Right Control & Ratio Deck (40%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual SVG Canvas */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs text-slate-600">
            <span className="font-medium text-slate-800">
              Sudut acuan aktif: <strong className="text-blue-700">Titik {refVertex} (θ = {metrics.thetaDeg}°)</strong>
              {' · '}
              <span>∠A = {metrics.angleADeg}°, ∠B = {metrics.angleBDeg}°, ∠C = 90°</span>
            </span>
            <span className="font-mono tabular-nums text-slate-500">
              Skala Miring: {hypotenuse} cm
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-2 sm:p-3">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label={`Segitiga siku-siku ABC dengan sudut acuan theta ${metrics.thetaDeg} derajat di titik ${refVertex}`}
              data-testid="interactive-triangle-svg"
            >
              {/* Subtle drafting grid */}
              <defs>
                <pattern id="lab-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width={svgW} height={svgH} fill="url(#lab-grid)" rx="8" />

              {/* Angle sector fill & stroke */}
              <path d={arcFillPath} fill="rgba(29, 78, 216, 0.14)" />
              <path d={arcStrokePath} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />

              {/* Right angle box at C */}
              <path
                d={`M ${cx - 15} ${cy} L ${cx - 15} ${cy - 15} L ${cx} ${cy - 15}`}
                fill="none"
                stroke="#475569"
                strokeWidth="2"
              />

              {/* Sides */}
              <line
                x1={ax}
                y1={ay}
                x2={cx}
                y2={cy}
                stroke={colorAC}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1={cx}
                y1={cy}
                x2={bx}
                y2={by}
                stroke={colorBC}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1={ax}
                y1={ay}
                x2={bx}
                y2={by}
                stroke={colorMiring}
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* Vertices */}
              <circle
                cx={ax}
                cy={ay}
                r={refVertex === 'A' ? 6 : 4.5}
                fill={refVertex === 'A' ? '#1D4ED8' : '#0F172A'}
              />
              <circle
                cx={bx}
                cy={by}
                r={refVertex === 'B' ? 6 : 4.5}
                fill={refVertex === 'B' ? '#1D4ED8' : '#0F172A'}
              />
              <circle cx={cx} cy={cy} r="4.5" fill="#0F172A" />

              {/* Vertex Names */}
              <text x={ax - 12} y={ay + 22} textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
                A
              </text>
              <text x={bx + 10} y={by - 12} textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
                B
              </text>
              <text x={cx + 14} y={cy + 22} textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
                C (90°)
              </text>

              {/* Angle theta label */}
              <text
                x={labelThetaX}
                y={labelThetaY}
                textAnchor="middle"
                dominantBaseline="middle"
                stroke="#FFFFFF"
                strokeWidth="4"
                paintOrder="stroke"
                className="fill-blue-700 text-[14px] font-bold font-mono"
              >
                θ={metrics.thetaDeg}°
              </text>

              {/* Side role & length labels (always outside triangle with crisp white stroke halo) */}
              {/* AC Label */}
              <text
                x={(ax + cx) / 2}
                y={cy + 28}
                textAnchor="middle"
                fill={colorAC}
                stroke="#FFFFFF"
                strokeWidth="4"
                paintOrder="stroke"
                className="text-[13px] font-bold"
              >
                {refVertex === 'A' ? 'Samping (AC)' : 'Depan (AC)'}: {formatDecimalId(metrics.sideACLength, 2)} cm
              </text>

              {/* BC Label (always strictly to the right of BC) */}
              <text
                x={cx + 14}
                y={(cy + by) / 2}
                textAnchor="start"
                dominantBaseline="middle"
                fill={colorBC}
                stroke="#FFFFFF"
                strokeWidth="4"
                paintOrder="stroke"
                className="text-[13px] font-bold"
              >
                <tspan x={cx + 14} dy="-8">
                  {refVertex === 'A' ? 'Depan (BC)' : 'Samping (BC)'}
                </tspan>
                <tspan x={cx + 14} dy="16" className="font-mono">
                  {formatDecimalId(metrics.sideBCLength, 2)} cm
                </tspan>
              </text>

              {/* AB Label */}
              <text
                x={(ax + bx) / 2 - 12}
                y={(ay + by) / 2 - 14}
                textAnchor="end"
                fill={colorMiring}
                stroke="#FFFFFF"
                strokeWidth="4"
                paintOrder="stroke"
                className="text-[13px] font-bold"
              >
                Miring (AB): {formatDecimalId(metrics.miringLength, 2)} cm
              </text>
            </svg>
          </div>

          {/* Explicit Dual-Coded Legend (Warna + Label Teks) */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-semibold text-red-700">
                <span className="w-3 h-3 rounded-sm bg-red-600 inline-block" aria-hidden="true" />
                Sisi Depan ({metrics.depanSideName})
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {formatDecimalId(metrics.depanLength, 2)} cm
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
                <span className="w-3 h-3 rounded-sm bg-emerald-600 inline-block" aria-hidden="true" />
                Sisi Samping ({metrics.sampingSideName})
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {formatDecimalId(metrics.sampingLength, 2)} cm
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-semibold text-sky-700">
                <span className="w-3 h-3 rounded-sm bg-sky-600 inline-block" aria-hidden="true" />
                Sisi Miring (AB)
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {formatDecimalId(metrics.miringLength, 2)} cm
              </span>
            </div>
          </div>
        </div>

        {/* Control & Live Value Deck */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Theta Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="theta-slider" className="text-sm font-semibold text-slate-900">
                  Sudut Acuan θ di Titik {refVertex}
                </label>
                <span
                  className="font-mono tabular-nums text-base font-bold text-blue-700"
                  data-testid="theta-readout"
                >
                  {metrics.thetaDeg}°
                </span>
              </div>
              <input
                id="theta-slider"
                type="range"
                min={1}
                max={89}
                step={1}
                value={theta}
                onChange={(e) => setTheta(Number(e.target.value))}
                className="w-full trig-slider"
              />
              <div className="flex justify-between text-xs font-mono text-slate-500 mt-1">
                <span>1°</span>
                <span>30°</span>
                <span>45°</span>
                <span>60°</span>
                <span>89°</span>
              </div>

              {/* Quick Angle Presets */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 mr-1">Coba cepat:</span>
                {ANGLE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTheta(preset)}
                    className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      theta === preset
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>

            {/* Hypotenuse Scale Slider */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="hyp-slider" className="text-sm font-semibold text-slate-900">
                  Panjang Sisi Miring (AB)
                </label>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-800">
                  {hypotenuse} cm
                </span>
              </div>
              <input
                id="hyp-slider"
                type="range"
                min={5}
                max={20}
                step={1}
                value={hypotenuse}
                onChange={(e) => setHypotenuse(Number(e.target.value))}
                className="w-full trig-slider"
              />
              <p className="text-xs text-slate-500 mt-1.5">
                Perhatikan: memperbesar sisi miring mengubah panjang sisi, tetapi <strong>nilai sin, cos, dan tan tetap sama</strong> selama θ tidak berubah!
              </p>
            </div>

            {/* Live Trigonometric Values */}
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-sm font-bold text-slate-900 mb-3">
                Nilai Perbandingan Trigonometri Real-Time
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {/* SIN */}
                <div className="border border-slate-200 rounded-lg p-3 bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      <MathFormula latex={`\\sin ${metrics.thetaDeg}^\\circ`} />
                      <span className="text-xs font-normal text-slate-500 ml-2">
                        (<span className="text-red-700">Depan</span> / <span className="text-sky-700">Miring</span>)
                      </span>
                    </span>
                    <span
                      className="font-mono tabular-nums text-sm font-bold text-slate-900"
                      data-testid="live-sin"
                    >
                      ≈ {formatDecimalId(metrics.sin, 4)}
                    </span>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 mt-1">
                    = {formatDecimalId(metrics.depanLength, 2)} / {formatDecimalId(metrics.miringLength, 2)}
                  </div>
                </div>

                {/* COS */}
                <div className="border border-slate-200 rounded-lg p-3 bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      <MathFormula latex={`\\cos ${metrics.thetaDeg}^\\circ`} />
                      <span className="text-xs font-normal text-slate-500 ml-2">
                        (<span className="text-emerald-700">Samping</span> / <span className="text-sky-700">Miring</span>)
                      </span>
                    </span>
                    <span
                      className="font-mono tabular-nums text-sm font-bold text-slate-900"
                      data-testid="live-cos"
                    >
                      ≈ {formatDecimalId(metrics.cos, 4)}
                    </span>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 mt-1">
                    = {formatDecimalId(metrics.sampingLength, 2)} / {formatDecimalId(metrics.miringLength, 2)}
                  </div>
                </div>

                {/* TAN */}
                <div className="border border-slate-200 rounded-lg p-3 bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      <MathFormula latex={`\\tan ${metrics.thetaDeg}^\\circ`} />
                      <span className="text-xs font-normal text-slate-500 ml-2">
                        (<span className="text-red-700">Depan</span> / <span className="text-emerald-700">Samping</span>)
                      </span>
                    </span>
                    <span
                      className="font-mono tabular-nums text-sm font-bold text-slate-900"
                      data-testid="live-tan"
                    >
                      ≈ {formatDecimalId(metrics.tan, 4)}
                    </span>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 mt-1">
                    = {formatDecimalId(metrics.depanLength, 2)} / {formatDecimalId(metrics.sampingLength, 2)}
                  </div>
                </div>
              </div>

              {/* Reciprocal summary row */}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center border border-slate-200 rounded-lg p-2.5 bg-white">
                <div>
                  <div className="text-xs text-slate-500">csc {metrics.thetaDeg}°</div>
                  <div className="text-xs font-mono tabular-nums font-bold text-slate-900 mt-0.5">
                    ≈ {formatDecimalId(metrics.csc, 3)}
                  </div>
                </div>
                <div className="border-x border-slate-200">
                  <div className="text-xs text-slate-500">sec {metrics.thetaDeg}°</div>
                  <div className="text-xs font-mono tabular-nums font-bold text-slate-900 mt-0.5">
                    ≈ {formatDecimalId(metrics.sec, 3)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">cot {metrics.thetaDeg}°</div>
                  <div className="text-xs font-mono tabular-nums font-bold text-slate-900 mt-0.5">
                    ≈ {formatDecimalId(metrics.cot, 3)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
