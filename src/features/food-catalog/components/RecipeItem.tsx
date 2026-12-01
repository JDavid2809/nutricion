import { IonIcon } from '@ionic/react';
import { timeOutline } from 'ionicons/icons';

import type { Recipe } from '../../../types/food';

interface RecipeItemProps {
  recipe: Recipe;
}

/** Spacious floating recipe card with prep time pill and concise ingredient pills. */
export const RecipeItem: React.FC<RecipeItemProps> = ({ recipe }) => {
  const topIngredients = recipe.ingredients.slice(0, 3);
  const extraCount = recipe.ingredients.length - topIngredients.length;

  return (
    <article className="surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 text-sm font-bold text-ink">{recipe.title}</h3>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-well px-2.5 py-1 text-[11px] font-semibold text-secondary">
          <IonIcon icon={timeOutline} className="text-xs" aria-hidden="true" />
          {recipe.prepMinutes} min
        </span>
      </div>

      <p className="m-0 mt-2 font-mono text-xs text-ink-muted tabular-nums">
        <strong className="font-medium text-ink">{recipe.kcal} kcal</strong> · {recipe.proteinG}P · {recipe.carbsG}C ·{' '}
        {recipe.fatG}G
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {topIngredients.map((ingredient) => (
          <span key={ingredient} className="rounded-full bg-well px-3 py-1 text-[11px] text-ink-muted">
            {ingredient}
          </span>
        ))}
        {extraCount > 0 ? (
          <span className="rounded-full bg-well px-2.5 py-1 font-mono text-[11px] text-ink-muted">+{extraCount}</span>
        ) : null}
      </div>
    </article>
  );
};
