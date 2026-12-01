import { useMemo, useState } from 'react';

import { INITIAL_ACTIVITIES } from '../../../data/activities.data';
import type { ActivityCategory, NewActivityInput, PatientActivity } from '../../../types/activity';

export type ActivityFilter = 'todas' | ActivityCategory;

export interface UseActivitiesResult {
  activities: PatientActivity[];
  filteredActivities: PatientActivity[];
  completedCount: number;
  categoryFilter: ActivityFilter;
  setCategoryFilter: (filter: ActivityFilter) => void;
  toggleActivity: (id: string) => void;
  addActivity: (input: NewActivityInput) => void;
}

/** Manages patient routines, habits, and assigned clinical tasks. */
export function useActivities(): UseActivitiesResult {
  const [activities, setActivities] = useState<PatientActivity[]>(INITIAL_ACTIVITIES);
  const [categoryFilter, setCategoryFilter] = useState<ActivityFilter>('todas');

  const filteredActivities = useMemo(() => {
    if (categoryFilter === 'todas') {
      return activities;
    }
    return activities.filter((item) => item.category === categoryFilter);
  }, [activities, categoryFilter]);

  const completedCount = useMemo(() => activities.filter((item) => item.completed).length, [activities]);

  const toggleActivity = (id: string) => {
    setActivities((prev) => prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
  };

  const addActivity = (input: NewActivityInput) => {
    const created: PatientActivity = {
      id: `act-${Date.now()}`,
      title: input.title.trim(),
      patientName: input.patientName,
      category: input.category,
      frequency: input.frequency.trim() || 'Diario',
      completed: false,
    };
    setActivities((prev) => [created, ...prev]);
  };

  return {
    activities,
    filteredActivities,
    completedCount,
    categoryFilter,
    setCategoryFilter,
    toggleActivity,
    addActivity,
  };
}
