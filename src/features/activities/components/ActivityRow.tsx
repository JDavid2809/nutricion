import { IonIcon } from '@ionic/react';
import { checkmarkOutline } from 'ionicons/icons';

import type { PatientActivity } from '../../../types/activity';

interface ActivityRowProps {
  activity: PatientActivity;
  onToggle: (id: string) => void;
}

/** Clean two-line habit/task row inside the activities floating card. */
export const ActivityRow: React.FC<ActivityRowProps> = ({ activity, onToggle }) => {
  return (
    <article className="flex items-center justify-between gap-3 py-4">
      <div className="flex min-w-0 items-center gap-3.5">
        <button
          type="button"
          onClick={() => onToggle(activity.id)}
          aria-label={activity.completed ? `Marcar pendiente: ${activity.title}` : `Completar: ${activity.title}`}
          className={`tap-transparent flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
            activity.completed
              ? 'border-primary bg-primary text-white'
              : 'border-ink-muted/35 bg-white text-transparent'
          }`}
        >
          <IonIcon icon={checkmarkOutline} className="text-xs" aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <h3
            className={`m-0 truncate text-sm font-semibold ${
              activity.completed ? 'text-ink-muted line-through' : 'text-ink'
            }`}
          >
            {activity.title}
          </h3>
          <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">{activity.patientName.split(' ')[0]}</p>
        </div>
      </div>

      <span className="shrink-0 rounded-full bg-well px-3 py-1 font-mono text-[11px] font-medium text-ink-muted">
        {activity.frequency}
      </span>
    </article>
  );
};
