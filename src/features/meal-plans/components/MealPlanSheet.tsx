import { useState } from 'react';

import type { MealPlan } from '../../../types/mealPlan';

import { MacroStrip } from './MacroStrip';

interface MealPlanSheetProps {
  plan: MealPlan;
  featured?: boolean;
  onEdit: (plan: MealPlan) => void;
}

/** Diet plan card supporting a crisp #007200 featured highlight or pure-white surface. */
export const MealPlanSheet: React.FC<MealPlanSheetProps> = ({ plan, featured = false, onEdit }) => {
  const [expanded, setExpanded] = useState(false);

  if (featured) {
    return (
      <article className="relative overflow-hidden rounded-[22px] bg-primary p-5 text-white shadow-[0_12px_26px_-8px_rgba(0,114,0,0.32)]">
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-block text-[10px] font-semibold tracking-wider text-white/75 uppercase">
              Plan destacado
            </span>
            <h3 className="m-0 mt-0.5 truncate text-base font-bold text-white">{plan.name}</h3>
            <p className="m-0 mt-0.5 text-xs text-white/80">{plan.assignedPatient.split(' ')[0]}</p>
          </div>
          <span className="shrink-0 rounded-full bg-secondary px-3 py-1 font-mono text-xs font-medium text-white tabular-nums">
            {plan.dailyCalories} kcal
          </span>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-white/85 tabular-nums">
          <span>P {plan.macros.proteinPct}%</span>
          <span>·</span>
          <span>C {plan.macros.carbsPct}%</span>
          <span>·</span>
          <span>G {plan.macros.fatPct}%</span>
        </div>

        {expanded ? (
          <div className="relative z-10 mt-4 divide-y divide-white/15 border-t border-white/15">
            {plan.slots.map((slot) => (
              <div
                key={`${plan.id}-${slot.timeLabel}`}
                className="flex items-center justify-between gap-3 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-semibold text-white">{slot.timeLabel} · </span>
                  <span className="text-white/85">{slot.title}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-white/75 tabular-nums">{slot.itemsSummary}</span>
              </div>
            ))}
          </div>
        ) : null}

        <div className="relative z-10 mt-4 flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="tap-transparent cursor-pointer rounded-full border-0 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white active:opacity-75"
          >
            {expanded ? 'Ocultar comidas' : `Ver comidas (${plan.slots.length})`}
          </button>
          <button
            type="button"
            onClick={() => onEdit(plan)}
            className="tap-transparent cursor-pointer rounded-full border-0 bg-white px-4 py-1.5 text-xs font-semibold text-primary active:opacity-85"
          >
            Editar
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="m-0 truncate text-sm font-bold text-ink">{plan.name}</h3>
          <p className="m-0 mt-0.5 text-xs text-ink-muted">{plan.assignedPatient.split(' ')[0]}</p>
        </div>
        <span className="shrink-0 rounded-full bg-well px-3 py-1 font-mono text-xs font-medium text-primary tabular-nums">
          {plan.dailyCalories} kcal
        </span>
      </div>

      <div className="mt-4">
        <MacroStrip macros={plan.macros} />
      </div>

      {expanded ? (
        <div className="mt-4 divide-y divide-hairline border-t border-hairline">
          {plan.slots.map((slot) => (
            <div
              key={`${plan.id}-${slot.timeLabel}`}
              className="flex items-center justify-between gap-3 py-2.5 text-xs"
            >
              <div className="min-w-0">
                <span className="font-semibold text-primary">{slot.timeLabel} · </span>
                <span className="text-ink">{slot.title}</span>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-ink-muted tabular-nums">{slot.itemsSummary}</span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="tap-transparent cursor-pointer rounded-full border-0 bg-well px-3.5 py-1.5 text-xs font-semibold text-ink-muted active:opacity-75"
        >
          {expanded ? 'Ocultar comidas' : `Ver comidas (${plan.slots.length})`}
        </button>
        <button
          type="button"
          onClick={() => onEdit(plan)}
          className="tap-transparent cursor-pointer rounded-full border-0 bg-well px-3.5 py-1.5 text-xs font-semibold text-primary active:opacity-75"
        >
          Editar
        </button>
      </div>
    </article>
  );
};
