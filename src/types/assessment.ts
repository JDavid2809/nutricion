export type BmiCategory = 'Bajo peso' | 'Normopeso' | 'Sobrepeso' | 'Obesidad';

export interface NutritionalAssessment {
  id: string;
  patientName: string;
  date: string;
  weightKg: number;
  heightCm: number;
  bodyFatPct: number;
  waistCm: number;
  muscleMassKg: number;
  targetCalories: number;
  goal: string;
}

export interface NewAssessmentInput {
  patientName: string;
  weightKg: number;
  heightCm: number;
  bodyFatPct: number;
  waistCm: number;
  muscleMassKg: number;
  targetCalories: number;
  goal: string;
}
