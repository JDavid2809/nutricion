import type { BmiCategory } from '../../../types/assessment';

/** Computes Body Mass Index (kg / m²) rounded to one decimal place. */
export function calculateBmi(weightKg: number, heightCm: number): number {
  if (weightKg <= 0 || heightCm <= 0) {
    return 0;
  }
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

/** Classifies a numeric BMI according to standard clinical ranges. */
export function getBmiClassification(bmi: number): { category: BmiCategory; tone: 'cyan' | 'lime' | 'amber' } {
  if (bmi < 18.5) {
    return { category: 'Bajo peso', tone: 'cyan' };
  }
  if (bmi < 25) {
    return { category: 'Normopeso', tone: 'lime' };
  }
  if (bmi < 30) {
    return { category: 'Sobrepeso', tone: 'amber' };
  }
  return { category: 'Obesidad', tone: 'amber' };
}
