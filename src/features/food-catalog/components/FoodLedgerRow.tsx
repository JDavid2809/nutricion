import type { FoodItem } from '../../../types/food';

interface FoodLedgerRowProps {
  food: FoodItem;
}

/** Clean two-line food row inside the catalog floating card. */
export const FoodLedgerRow: React.FC<FoodLedgerRowProps> = ({ food }) => {
  return (
    <article className="flex items-center justify-between gap-3 py-4">
      <div className="min-w-0">
        <h3 className="m-0 truncate text-sm font-semibold text-ink">{food.name}</h3>
        <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">
          {food.portion} · <span className="font-medium text-secondary">{food.equivalence}</span>
        </p>
      </div>

      <div className="shrink-0 text-right">
        <strong className="font-mono text-sm font-medium text-ink tabular-nums">{food.kcal} kcal</strong>
        <p className="m-0 mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
          {food.proteinG}P · {food.carbsG}C · {food.fatG}G
        </p>
      </div>
    </article>
  );
};
