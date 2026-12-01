import { useMemo, useState } from 'react';

import { PATIENT_PROGRESS_DATA } from '../../../data/progress.data';
import type { PatientProgressSummary } from '../../../types/progress';

export interface UsePatientProgressResult {
  profiles: PatientProgressSummary[];
  selectedId: string;
  setSelectedId: (id: string) => void;
  activeProgress: PatientProgressSummary;
}

/** Manages active patient selection for metabolic progress tracking. */
export function usePatientProgress(): UsePatientProgressResult {
  const [selectedId, setSelectedId] = useState(PATIENT_PROGRESS_DATA[0].patientId);

  const activeProgress = useMemo(() => {
    return PATIENT_PROGRESS_DATA.find((item) => item.patientId === selectedId) ?? PATIENT_PROGRESS_DATA[0];
  }, [selectedId]);

  return {
    profiles: PATIENT_PROGRESS_DATA,
    selectedId,
    setSelectedId,
    activeProgress,
  };
}
