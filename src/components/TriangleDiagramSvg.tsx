import type { TriangleDiagramSpec } from '../types/mpi';
import { degToRad } from '../utils/trigMath';

interface TriangleDiagramSvgProps {
  spec: TriangleDiagramSpec;
  highlightRoles?: boolean;
  compact?: boolean;
}

export function TriangleDiagramSvg({
  spec,
  highlightRoles = true,
  compact = false,
}: TriangleDiagramSvgProps) {
  const angleDeg = Math.min(72, Math.max(18, spec.angleA ?? 36));
  const rad = degToRad(angleDeg);

  // Canvas coordinates
  const width = 360;
  const height = compact ? 210 : 240;
  const maxBase = 210;
  const maxVert = compact ? 135 : 155;

  // Compute proportional leg lengths fitting cleanly in viewBox
  const rawBase = Math.cos(rad);
  const rawVert = Math.sin(rad);
  const scale = Math.min(maxBase / rawBase, maxVert / rawVert);

  const basePx = rawBase * scale;
  const vertPx = rawVert * scale;

  const cx = 80 + basePx;
  const cy = height - 42;
  const ax = 80;
  const ay = cy;
  const bx = cx;
  const by = cy - vertPx;

  const isRefA = spec.refAngleVertex === 'A';
  const colorDepan = highlightRoles ? '#DC2626' : '#334155';
  const colorSamping = highlightRoles ? '#059669' : '#334155';
  const colorMiring = highlightRoles ? '#0284C7' : '#334155';

  const colorBC = isRefA ? colorDepan : colorSamping;
  const colorAC = isRefA ? colorSamping : colorDepan;

  // Arc path for reference angle
  const arcR = 30;
  let arcPath = '';
  let thetaPos = { x: ax + 44, y: ay - 14 };

  if (isRefA) {
    const startX = ax + arcR;
    const startY = ay;
    const endX = ax + arcR * Math.cos(rad);
    const endY = ay - arcR * Math.sin(rad);
    arcPath = `M ${startX} ${startY} A ${arcR} ${arcR} 0 0 0 ${endX} ${endY}`;
    const midRad = rad / 2;
    thetaPos = {
      x: ax + (arcR + 16) * Math.cos(midRad),
      y: ay - (arcR + 14) * Math.sin(midRad),
    };
  } else {
    // Reference angle at B (top-right)
    const startX = bx;
    const startY = by + arcR;
    const angleFromDown = Math.PI / 2 - rad;
    const endX = bx - arcR * Math.sin(angleFromDown);
    const endY = by + arcR * Math.cos(angleFromDown);
    arcPath = `M ${startX} ${startY} A ${arcR} ${arcR} 0 0 1 ${endX} ${endY}`;
    const midFromDown = angleFromDown / 2;
    thetaPos = {
      x: bx - (arcR + 16) * Math.sin(midFromDown),
      y: by + (arcR + 18) * Math.cos(midFromDown),
    };
  }

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[360px] h-auto mx-auto select-none"
        role="img"
        aria-label={`Diagram segitiga siku-siku ${spec.vertexA}${spec.vertexB}${spec.vertexC} siku-siku di ${spec.vertexC}`}
      >
        {/* Subtle technical grid background */}
        <rect x="0" y="0" width={width} height={height} rx="12" fill="#F8FAFC" stroke="#E2E8F0" />

        {/* Right angle marker at C */}
        <path
          d={`M ${cx - 14} ${cy} L ${cx - 14} ${cy - 14} L ${cx} ${cy - 14}`}
          fill="none"
          stroke="#475569"
          strokeWidth="1.75"
        />

        {/* Reference angle sector highlight */}
        <path d={arcPath} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />

        {/* Triangle sides */}
        {/* AC (Horizontal) */}
        <line x1={ax} y1={ay} x2={cx} y2={cy} stroke={colorAC} strokeWidth="3.5" strokeLinecap="round" />
        {/* BC (Vertical) */}
        <line x1={cx} y1={cy} x2={bx} y2={by} stroke={colorBC} strokeWidth="3.5" strokeLinecap="round" />
        {/* AB (Hypotenuse) */}
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={colorMiring} strokeWidth="3.5" strokeLinecap="round" />

        {/* Vertices dots */}
        <circle cx={ax} cy={ay} r="4" fill="#0F172A" />
        <circle cx={bx} cy={by} r="4" fill="#0F172A" />
        <circle cx={cx} cy={cy} r="4" fill="#0F172A" />

        {/* Vertex Labels */}
        <text x={ax - 10} y={ay + 18} textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          {spec.vertexA}
        </text>
        <text x={bx + 8} y={by - 10} textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          {spec.vertexB}
        </text>
        <text x={cx + 12} y={cy + 18} textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          {spec.vertexC}
        </text>

        {/* Reference angle label */}
        <text
          x={thetaPos.x}
          y={thetaPos.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-blue-700 text-[13px] font-bold font-mono"
        >
          {spec.thetaLabel ?? 'θ'}
        </text>

        {/* Side labels */}
        {spec.sideACLabel && (
          <text
            x={(ax + cx) / 2}
            y={cy + 20}
            textAnchor="middle"
            fill={colorAC}
            className="text-[12px] font-semibold"
          >
            {spec.sideACLabel}
          </text>
        )}
        {spec.sideBCLabel && (
          <text
            x={cx + 12}
            y={(cy + by) / 2}
            textAnchor="start"
            dominantBaseline="middle"
            fill={colorBC}
            className="text-[12px] font-semibold"
          >
            {spec.sideBCLabel}
          </text>
        )}
        {spec.sideABLabel && (
          <text
            x={(ax + bx) / 2 - 12}
            y={(ay + by) / 2 - 10}
            textAnchor="end"
            fill={colorMiring}
            className="text-[12px] font-semibold"
          >
            {spec.sideABLabel}
          </text>
        )}
      </svg>

      {highlightRoles && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 rounded-full bg-red-600 inline-block" aria-hidden="true" />
            <span>Depan ({isRefA ? spec.vertexC === 'Q' ? 'QR' : `${spec.vertexB}${spec.vertexC}` : `${spec.vertexA}${spec.vertexC}`})</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 rounded-full bg-emerald-600 inline-block" aria-hidden="true" />
            <span>Samping</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 rounded-full bg-sky-600 inline-block" aria-hidden="true" />
            <span>Miring</span>
          </span>
        </div>
      )}
    </div>
  );
}
