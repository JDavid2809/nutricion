import { IonIcon } from '@ionic/react';
import { addOutline } from 'ionicons/icons';
import { useMemo, useState } from 'react';

import { FilterPills, type FilterPillOption } from '../../../components/ui/FilterPills';
import { useAssessments } from '../hooks/useAssessments';

import { AssessmentFormModal } from './AssessmentFormModal';
import { AssessmentSpecCard } from './AssessmentSpecCard';

/** Airy anthropometric evaluations section with filter pills and pill CTA. */
export const AssessmentsSection: React.FC = () => {
  const { filteredAssessments, patientNames, selectedPatient, setSelectedPatient, addAssessment } = useAssessments();
  const [modalOpen, setModalOpen] = useState(false);

  const filterOptions: FilterPillOption<string>[] = useMemo(
    () =>
      patientNames.map((name) => ({
        value: name,
        label: name === 'todos' ? 'Todos' : name.split(' ')[0],
      })),
    [patientNames],
  );

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <FilterPills value={selectedPatient} options={filterOptions} onChange={setSelectedPatient} />
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="tap-transparent inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-full border-0 bg-primary px-4 text-xs font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,114,0,0.3)] active:scale-95"
        >
          <IonIcon icon={addOutline} className="text-sm" aria-hidden="true" />
          Evaluar
        </button>
      </div>

      <div className="space-y-4">
        {filteredAssessments.map((assessment) => (
          <AssessmentSpecCard key={assessment.id} assessment={assessment} />
        ))}
      </div>

      <AssessmentFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSave={addAssessment} />
    </section>
  );
};
