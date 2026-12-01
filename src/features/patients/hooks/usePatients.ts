import { useMemo, useState } from 'react';

import { INITIAL_PATIENTS } from '../../../data/patients.data';
import type { NewPatientInput, Patient, PatientStatus } from '../../../types/patient';

export type PatientFilter = 'todos' | PatientStatus;

export interface UsePatientsResult {
  patients: Patient[];
  filteredPatients: Patient[];
  query: string;
  setQuery: (value: string) => void;
  statusFilter: PatientFilter;
  setStatusFilter: (filter: PatientFilter) => void;
  selectedPatient: Patient | null;
  setSelectedPatient: (patient: Patient | null) => void;
  addPatient: (input: NewPatientInput) => void;
}

/** Manages clinical patient dossiers, filtering, selection, and creation. */
export function usePatients(): UsePatientsResult {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PatientFilter>('todos');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return patients.filter((patient) => {
      const matchesStatus = statusFilter === 'todos' || patient.status === statusFilter;
      const matchesQuery =
        !normalized ||
        patient.fullName.toLowerCase().includes(normalized) ||
        patient.goal.toLowerCase().includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [patients, query, statusFilter]);

  const addPatient = (input: NewPatientInput) => {
    const created: Patient = {
      id: `pat-${Date.now()}`,
      fullName: input.fullName.trim(),
      age: input.age,
      goal: input.goal.trim(),
      status: input.status,
      bmi: input.bmi,
      adherencePct: 100,
      lastVisit: 'Hoy',
      clinicalNotes: input.clinicalNotes.trim() || 'Expediente clínico inicial.',
    };
    setPatients((prev) => [created, ...prev]);
  };

  return {
    patients,
    filteredPatients,
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    selectedPatient,
    setSelectedPatient,
    addPatient,
  };
}
