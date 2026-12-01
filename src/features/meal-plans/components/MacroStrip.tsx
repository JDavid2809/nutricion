import type { MacroDistribution } from '../../../types/mealPlan';

interface MacroStripProps {
  macros: MacroDistribution;
}

/** Smooth 6px 3-segment macronutrient distribution bar with monospace legend. */
export const MacroStrip: React.FC<MacroStripProps> = ({ macros }) => {
  return (
    <div>
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-well">
        <div className="bg-primary" style={{ width: `${macros.proteinPct}%` }} />
        <div className="bg-secondary" style={{ width: `${macros.carbsPct}%` }} />
        <div className="bg-lime-accent" style={{ width: `${macros.fatPct}%` }} />
      </div>
      <div className="mt-2.5 flex flex-wrap gap-4 font-mono text-[11px] text-ink-muted tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />P {macros.proteinPct}%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" />C {macros.carbsPct}%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-accent" />G {macros.fatPct}%
        </span>
      </div>
    </div>
  );
};
