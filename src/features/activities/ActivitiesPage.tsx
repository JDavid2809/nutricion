import { IonIcon } from '@ionic/react';
import { addOutline, checkmarkDoneOutline } from 'ionicons/icons';
import { useState } from 'react';

import { EmptyNotice } from '../../components/ui/EmptyNotice';
import { FilterPills, type FilterPillOption } from '../../components/ui/FilterPills';
import { SectionShell } from '../../components/ui/SectionShell';

import { ActivityFormModal } from './components/ActivityFormModal';
import { ActivityRow } from './components/ActivityRow';
import { useActivities, type ActivityFilter } from './hooks/useActivities';

const CATEGORY_OPTIONS: FilterPillOption<ActivityFilter>[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'rutina', label: 'Rutinas' },
  { value: 'habito', label: 'Hábitos' },
  { value: 'tarea', label: 'Tareas' },
];

/** Patient routines & habits page inside the pure-white curved shell. */
export const ActivitiesPage: React.FC = () => {
  const {
    activities,
    filteredActivities,
    completedCount,
    categoryFilter,
    setCategoryFilter,
    toggleActivity,
    addActivity,
  } = useActivities();
  const [modalOpen, setModalOpen] = useState(false);

  const completionPct = Math.round((completedCount / Math.max(activities.length, 1)) * 100);

  return (
    <SectionShell
      tabIndex={3}
      title="Hábitos"
      subtitle="Rutinas y tareas asignadas"
      rightAction={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label="Asignar actividad"
          className="tap-transparent flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white/20 text-white backdrop-blur-xs active:scale-95"
        >
          <IonIcon icon={addOutline} className="text-lg" aria-hidden="true" />
        </button>
      }
    >
      <div className="rounded-[22px] bg-primary p-5 text-white shadow-[0_10px_24px_-8px_rgba(0,114,0,0.34)]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-medium text-white/80">Cumplimiento semanal</span>
          <span className="font-mono text-sm font-medium text-white tabular-nums">
            {completedCount}/{activities.length} · {completionPct}%
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-[#f59e0b] transition-all" style={{ width: `${completionPct}%` }} />
        </div>
      </div>

      <FilterPills value={categoryFilter} options={CATEGORY_OPTIONS} onChange={setCategoryFilter} />

      {filteredActivities.length > 0 ? (
        <div className="surface-card divide-y divide-hairline px-5">
          {filteredActivities.map((activity) => (
            <ActivityRow key={activity.id} activity={activity} onToggle={toggleActivity} />
          ))}
        </div>
      ) : (
        <EmptyNotice
          icon={checkmarkDoneOutline}
          title="Sin actividades"
          description="Toca + arriba para asignar una rutina o hábito."
        />
      )}

      <ActivityFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSave={addActivity} />
    </SectionShell>
  );
};
