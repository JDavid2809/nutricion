import type { MealPlan } from '../types/mealPlan';

export const INITIAL_MEAL_PLANS: MealPlan[] = [
  {
    id: 'plan-1',
    name: 'Déficit Metabólico Sostenido',
    assignedPatient: 'Sofía Ramírez Vega',
    dailyCalories: 1850,
    macros: { proteinPct: 32, carbsPct: 40, fatPct: 28 },
    slots: [
      { timeLabel: 'Desayuno', title: 'Claras + avena + frutos rojos', itemsSummary: '420 kcal · 28g P' },
      { timeLabel: 'Comida', title: 'Salmón al grill + quinoa + brócoli', itemsSummary: '640 kcal · 44g P' },
      { timeLabel: 'Cena', title: 'Pechuga marinada + ensalada verde', itemsSummary: '490 kcal · 39g P' },
    ],
    notes: 'Mantener hidratación mínima de 2.4 L diarios.',
  },
  {
    id: 'plan-2',
    name: 'Control Glucémico Bajo IG',
    assignedPatient: 'Carlos Mendoza Cruz',
    dailyCalories: 2050,
    macros: { proteinPct: 30, carbsPct: 35, fatPct: 35 },
    slots: [
      { timeLabel: 'Desayuno', title: 'Omelette de espinaca + aguacate', itemsSummary: '480 kcal · 30g P' },
      { timeLabel: 'Comida', title: 'Bowl de pollo + lentejas + nopales', itemsSummary: '710 kcal · 48g P' },
      { timeLabel: 'Cena', title: 'Atún sellado + calabacín asado', itemsSummary: '520 kcal · 42g P' },
    ],
    notes: 'Evitar azúcares simples después de las 18:00 h.',
  },
  {
    id: 'plan-3',
    name: 'Carga Energética 10K',
    assignedPatient: 'Valeria Ortiz Luna',
    dailyCalories: 2280,
    macros: { proteinPct: 25, carbsPct: 52, fatPct: 23 },
    slots: [
      { timeLabel: 'Pre-entreno', title: 'Plátano + crema de almendra', itemsSummary: '260 kcal · 6g P' },
      { timeLabel: 'Comida', title: 'Pasta integral + pavo + aceite oliva', itemsSummary: '790 kcal · 45g P' },
      { timeLabel: 'Cena', title: 'Tacos de pescado + arroz al vapor', itemsSummary: '610 kcal · 38g P' },
    ],
    notes: 'Añadir 500 ml de electrolitos en días de serie.',
  },
];
