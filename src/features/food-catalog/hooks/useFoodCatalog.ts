import { useMemo, useState } from 'react';

import { FOOD_ITEMS, RECIPES } from '../../../data/foods.data';
import type { FoodGroup, FoodItem, Recipe } from '../../../types/food';

export type CatalogViewTab = 'alimentos' | 'recetas';
export type FoodGroupFilter = 'Todos' | FoodGroup;

export interface UseFoodCatalogResult {
  activeTab: CatalogViewTab;
  setActiveTab: (tab: CatalogViewTab) => void;
  search: string;
  setSearch: (term: string) => void;
  groupFilter: FoodGroupFilter;
  setGroupFilter: (group: FoodGroupFilter) => void;
  filteredFoods: FoodItem[];
  filteredRecipes: Recipe[];
}

/** Manages food catalog search, group filtering, and Alimentos/Recetas view switch. */
export function useFoodCatalog(): UseFoodCatalogResult {
  const [activeTab, setActiveTab] = useState<CatalogViewTab>('alimentos');
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<FoodGroupFilter>('Todos');

  const filteredFoods = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return FOOD_ITEMS.filter((item) => {
      const matchesGroup = groupFilter === 'Todos' || item.group === groupFilter;
      const matchesSearch =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.equivalence.toLowerCase().includes(normalized);
      return matchesGroup && matchesSearch;
    });
  }, [search, groupFilter]);

  const filteredRecipes = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return RECIPES.filter(
      (recipe) =>
        !normalized ||
        recipe.title.toLowerCase().includes(normalized) ||
        recipe.ingredients.some((ing) => ing.toLowerCase().includes(normalized)),
    );
  }, [search]);

  return {
    activeTab,
    setActiveTab,
    search,
    setSearch,
    groupFilter,
    setGroupFilter,
    filteredFoods,
    filteredRecipes,
  };
}
