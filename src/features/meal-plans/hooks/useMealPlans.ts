import { useState } from 'react';

import { INITIAL_MEAL_PLANS } from '../../../data/mealPlans.data';
import type { MealPlan, MealPlanFormInput } from '../../../types/mealPlan';

export interface UseMealPlansResult {
  plans: MealPlan[];
  savePlan: (input: MealPlanFormInput) => void;
}

/** Manages creation, editing, and patient assignment for meal plans. */
export function useMealPlans(): UseMealPlansResult {
  const [plans, setPlans] = useState<MealPlan[]>(INITIAL_MEAL_PLANS);

  const savePlan = (input: MealPlanFormInput) => {
    if (input.id) {
      setPlans((prev) =>
        prev.map((plan) =>
          plan.id === input.id
            ? {
                ...plan,
                name: input.name.trim(),
                assignedPatient: input.assignedPatient,
                dailyCalories: input.dailyCalories,
                macros: input.macros,
                notes: input.notes.trim(),
              }
            : plan,
        ),
      );
      return;
    }

    const created: MealPlan = {
      id: `plan-${Date.now()}`,
      name: input.name.trim(),
      assignedPatient: input.assignedPatient,
      dailyCalories: input.dailyCalories,
      macros: input.macros,
      slots: [
        { timeLabel: 'Desayuno', title: 'Base proteica + cereal integral', itemsSummary: '450 kcal' },
        { timeLabel: 'Comida', title: 'Proteína magra + vegetales + grasa saludable', itemsSummary: '680 kcal' },
        { timeLabel: 'Cena', title: 'Plato ligero de fácil digestión', itemsSummary: '480 kcal' },
      ],
      notes: input.notes.trim() || 'Plan personalizado desde consulta.',
    };
    setPlans((prev) => [created, ...prev]);
  };

  return { plans, savePlan };
}
