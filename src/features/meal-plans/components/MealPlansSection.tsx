import { IonIcon } from '@ionic/react';
import { addOutline } from 'ionicons/icons';
import { useState } from 'react';

import type { MealPlan } from '../../../types/mealPlan';
import { useMealPlans } from '../hooks/useMealPlans';

import { MealPlanFormModal } from './MealPlanFormModal';
import { MealPlanSheet } from './MealPlanSheet';

/** Meal plans section with floating cards, pill actions, and creation/editing modal. */
export const MealPlansSection: React.FC = () => {
  const { plans, savePlan } = useMealPlans();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<MealPlan | null>(null);

  const handleOpenNew = () => {
    setEditingPlan(null);
    setModalOpen(true);
  };

  const handleEdit = (plan: MealPlan) => {
    setEditingPlan(plan);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingPlan(null);
  };

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-2 px-1">
        <p className="m-0 text-xs font-medium text-ink-muted">{plans.length} dietas activas</p>
        <button
          type="button"
          onClick={handleOpenNew}
          className="tap-transparent inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border-0 bg-primary px-4 text-xs font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,114,0,0.3)] active:scale-95"
        >
          <IonIcon icon={addOutline} className="text-sm" aria-hidden="true" />
          Crear dieta
        </button>
      </div>

      <div className="space-y-4">
        {plans.map((plan, index) => (
          <MealPlanSheet key={plan.id} plan={plan} featured={index === 0} onEdit={handleEdit} />
        ))}
      </div>

      <MealPlanFormModal
        key={editingPlan?.id ?? (modalOpen ? 'new' : 'closed')}
        isOpen={modalOpen}
        editingPlan={editingPlan}
        onClose={handleClose}
        onSave={savePlan}
      />
    </section>
  );
};
