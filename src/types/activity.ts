export type ActivityCategory = 'rutina' | 'habito' | 'tarea';

export interface PatientActivity {
  id: string;
  title: string;
  patientName: string;
  category: ActivityCategory;
  frequency: string;
  completed: boolean;
}

export interface NewActivityInput {
  title: string;
  patientName: string;
  category: ActivityCategory;
  frequency: string;
}
