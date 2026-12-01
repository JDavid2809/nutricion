import { useMemo, useState } from 'react';

import { INITIAL_ASSESSMENTS } from '../../../data/assessments.data';
import type { NewAssessmentInput, NutritionalAssessment } from '../../../types/assessment';

export interface UseAssessmentsResult {
  assessments: NutritionalAssessment[];
  filteredAssessments: NutritionalAssessment[];
  patientNames: string[];
  selectedPatient: string;
  setSelectedPatient: (name: string) => void;
  addAssessment: (input: NewAssessmentInput) => void;
}

/** Manages anthropometric assessments, patient filtering, and evaluation creation. */
export function useAssessments(): UseAssessmentsResult {
  const [assessments, setAssessments] = useState<NutritionalAssessment[]>(INITIAL_ASSESSMENTS);
  const [selectedPatient, setSelectedPatient] = useState<string>('todos');

  const patientNames = useMemo(() => {
    const names = Array.from(new Set(assessments.map((item) => item.patientName)));
    return ['todos', ...names];
  }, [assessments]);

  const filteredAssessments = useMemo(() => {
    if (selectedPatient === 'todos') {
      return assessments;
    }
    return assessments.filter((item) => item.patientName === selectedPatient);
  }, [assessments, selectedPatient]);

  const addAssessment = (input: NewAssessmentInput) => {
    const created: NutritionalAssessment = {
      id: `ass-${Date.now()}`,
      date: '30 Nov 2026',
      ...input,
    };
    setAssessments((prev) => [created, ...prev]);
  };

  return {
    assessments,
    filteredAssessments,
    patientNames,
    selectedPatient,
    setSelectedPatient,
    addAssessment,
  };
}
