export type FoodGroup = 'Proteína' | 'Carbohidrato' | 'Grasa saludable' | 'Vegetal';

export interface FoodItem {
  id: string;
  name: string;
  group: FoodGroup;
  portion: string;
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  equivalence: string;
}

export interface Recipe {
  id: string;
  title: string;
  prepMinutes: number;
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: string[];
}
