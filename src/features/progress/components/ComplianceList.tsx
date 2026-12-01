import type { GoalMetric } from '../../../types/progress';

interface ComplianceListProps {
  goalTitle: string;
  metrics: GoalMetric[];
}

const METER_CLASSES: Record<GoalMetric['tone'], string> = {
  primary: 'bg-primary',
  cyan: 'bg-secondary',
  lime: 'bg-lime-accent',
};

/** Spacious pure-white compliance meters card. */
export const ComplianceList: React.FC<ComplianceListProps> = ({ goalTitle, metrics }) => {
  return (
    <div className="surface-card p-5">
      <p className="m-0 text-xs font-medium text-ink-muted">Cumplimiento</p>
      <h3 className="m-0 mt-0.5 text-sm font-bold text-ink">{goalTitle}</h3>

      <div className="mt-4 space-y-4">
        {metrics.map((metric) => (
          <div key={metric.id}>
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-ink">{metric.label}</span>
              <span className="font-mono font-medium text-ink tabular-nums">{metric.progressPct}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-well">
              <div
                className={`h-full rounded-full transition-all ${METER_CLASSES[metric.tone]}`}
                style={{ width: `${metric.progressPct}%` }}
              />
            </div>
            <p className="m-0 mt-1 text-[11px] text-ink-muted">
              {metric.currentLabel} · {metric.targetLabel}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
