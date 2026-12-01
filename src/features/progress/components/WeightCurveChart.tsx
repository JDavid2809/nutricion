import type { WeightPoint } from '../../../types/progress';

interface WeightCurveChartProps {
  points: WeightPoint[];
  startWeightKg: number;
  currentWeightKg: number;
  targetWeightKg: number;
}

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) {
    return '';
  }
  return coords.reduce((acc, point, idx, arr) => {
    if (idx === 0) {
      return `M ${point.x} ${point.y}`;
    }
    const prev = arr[idx - 1];
    const midX = (prev.x + point.x) / 2;
    return `${acc} C ${midX} ${prev.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, '');
}

/** Smooth cubic-Bézier SVG weight curve styled in #007200 and #B85600. */
export const WeightCurveChart: React.FC<WeightCurveChartProps> = ({
  points,
  startWeightKg,
  currentWeightKg,
  targetWeightKg,
}) => {
  const width = 320;
  const height = 148;
  const padX = 16;
  const padY = 20;

  const weights = points.map((p) => p.weightKg);
  const minW = Math.min(...weights, targetWeightKg) - 0.6;
  const maxW = Math.max(...weights) + 0.6;
  const range = Math.max(maxW - minW, 1);

  const coords = points.map((point, index) => {
    const x = padX + (index / Math.max(points.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - ((point.weightKg - minW) / range) * (height - padY * 2);
    return { x, y, ...point };
  });

  const targetY = height - padY - ((targetWeightKg - minW) / range) * (height - padY * 2);
  const linePath = buildSmoothPath(coords);
  const first = coords[0];
  const last = coords[coords.length - 1];
  const areaPath = `${linePath} L ${last.x} ${height - padY} L ${first.x} ${height - padY} Z`;
  const delta = Math.round((currentWeightKg - startWeightKg) * 10) / 10;

  return (
    <div className="surface-card p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-medium text-ink-muted">Evolución ponderal</span>
          <div className="mt-1 flex items-baseline gap-2.5">
            <strong className="font-mono text-[24px] leading-none font-medium text-ink tabular-nums">
              {currentWeightKg.toFixed(1)} kg
            </strong>
            <span className="rounded-full bg-well px-2.5 py-0.5 font-mono text-xs font-medium text-primary tabular-nums">
              {delta > 0 ? `+${delta}` : delta} kg
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-[11px] text-ink-muted">Meta</span>
          <strong className="font-mono text-xs font-medium text-secondary tabular-nums">
            {targetWeightKg.toFixed(1)} kg
          </strong>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-4 h-36 w-full overflow-visible"
        role="img"
        aria-label="Curva de peso semanal"
      >
        <defs>
          <linearGradient id="smoothWeightFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#007200" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#007200" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line
          x1={padX}
          y1={targetY}
          x2={width - padX}
          y2={targetY}
          stroke="#b85600"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.55"
        />

        <path d={areaPath} fill="url(#smoothWeightFill)" />
        <path d={linePath} fill="none" stroke="#007200" strokeWidth="2.6" strokeLinecap="round" />

        {coords.map((coord, idx) => {
          const isLast = idx === coords.length - 1;
          return (
            <g key={coord.weekLabel}>
              {isLast ? <circle cx={coord.x} cy={coord.y} r={9} fill="#b85600" opacity="0.22" /> : null}
              <circle
                cx={coord.x}
                cy={coord.y}
                r={isLast ? 4.5 : 3}
                fill={isLast ? '#b85600' : '#ffffff'}
                stroke={isLast ? '#b85600' : '#007200'}
                strokeWidth="2"
              />
              <text
                x={coord.x}
                y={height - 2}
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
                fontFamily="DM Mono, monospace"
              >
                {coord.weekLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
