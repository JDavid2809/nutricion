export interface MacroDistribution {
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
}

export interface MealSlot {
  timeLabel: string;
  title: string;
  itemsSummary: string;
}

export interface MealPlan {
  id: string;
  name: string;
  assignedPatient: string;
  dailyCalories: number;
  macros: MacroDistribution;
  slots: MealSlot[];
  notes: string;
}

export interface MealPlanFormInput {
  id?: string;
  name: string;
  assignedPatient: string;
  dailyCalories: number;
  macros: MacroDistribution;
  notes: string;
}
