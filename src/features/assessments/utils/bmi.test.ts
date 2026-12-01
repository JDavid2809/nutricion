import { describe, expect, test } from 'vitest';

import { calculateBmi, getBmiClassification } from './bmi';

describe('BMI calculations', () => {
  test('computes BMI rounded to one decimal place', () => {
    expect(calculateBmi(61.4, 164)).toBe(22.8);
    expect(calculateBmi(84.6, 176)).toBe(27.3);
  });

  test('returns 0 for invalid dimensions', () => {
    expect(calculateBmi(0, 170)).toBe(0);
    expect(calculateBmi(70, 0)).toBe(0);
  });

  test('classifies clinical BMI ranges accurately', () => {
    expect(getBmiClassification(17.9).category).toBe('Bajo peso');
    expect(getBmiClassification(22.8).category).toBe('Normopeso');
    expect(getBmiClassification(27.3).category).toBe('Sobrepeso');
    expect(getBmiClassification(31.2).category).toBe('Obesidad');
  });
});
