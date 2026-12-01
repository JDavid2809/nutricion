export type PatientStatus = 'activo' | 'seguimiento' | 'nuevo';

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  goal: string;
  status: PatientStatus;
  bmi: number;
  adherencePct: number;
  lastVisit: string;
  clinicalNotes: string;
}

export interface NewPatientInput {
  fullName: string;
  age: number;
  goal: string;
  status: PatientStatus;
  bmi: number;
  clinicalNotes: string;
}
