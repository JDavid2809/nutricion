import { useMemo } from 'react';

import { FilterPills, type FilterPillOption } from '../../../components/ui/FilterPills';
import { usePatientProgress } from '../hooks/usePatientProgress';

import { ComplianceList } from './ComplianceList';
import { WeightCurveChart } from './WeightCurveChart';

/** Patient progress tracking section combining weight curve and compliance meters. */
export const ProgressSection: React.FC = () => {
  const { profiles, selectedId, setSelectedId, activeProgress } = usePatientProgress();

  const patientOptions: FilterPillOption<string>[] = useMemo(
    () =>
      profiles.map((profile) => ({
        value: profile.patientId,
        label: profile.patientName,
      })),
    [profiles],
  );

  return (
    <section className="space-y-4">
      <FilterPills value={selectedId} options={patientOptions} onChange={setSelectedId} />

      <WeightCurveChart
        points={activeProgress.weightHistory}
        startWeightKg={activeProgress.startWeightKg}
        currentWeightKg={activeProgress.currentWeightKg}
        targetWeightKg={activeProgress.targetWeightKg}
      />

      <ComplianceList goalTitle={activeProgress.goalTitle} metrics={activeProgress.metrics} />
    </section>
  );
};
