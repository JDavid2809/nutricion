import { IonIcon } from '@ionic/react';
import { checkmarkOutline } from 'ionicons/icons';

import { StatusDot } from '../../../components/ui/StatusDot';
import type { Appointment, AppointmentStatus } from '../../../types/appointment';

interface TimelineAppointmentRowProps {
  appointment: Appointment;
  onMarkCompleted: (id: string) => void;
}

const STATUS_META: Record<AppointmentStatus, { label: string; tone: 'lime' | 'amber' | 'cyan' }> = {
  confirmada: { label: 'Confirmada', tone: 'lime' },
  pendiente: { label: 'Pendiente', tone: 'amber' },
  completada: { label: 'Completada', tone: 'cyan' },
};

/** Clean floating consultation card with pill time badge and pill action button. */
export const TimelineAppointmentRow: React.FC<TimelineAppointmentRowProps> = ({ appointment, onMarkCompleted }) => {
  const statusInfo = STATUS_META[appointment.status];

  return (
    <article className="surface-card flex items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-full bg-well px-3 py-1.5 font-mono text-xs font-medium text-primary tabular-nums">
          {appointment.timeLabel}
        </span>

        <div className="min-w-0">
          <h3 className="m-0 truncate text-sm font-semibold text-ink">{appointment.patientName}</h3>
          <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">{appointment.type}</p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <StatusDot label={statusInfo.label} tone={statusInfo.tone} />
        {appointment.status !== 'completada' ? (
          <button
            type="button"
            onClick={() => onMarkCompleted(appointment.id)}
            className="tap-transparent inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-well px-3 py-1.5 text-[11px] font-semibold text-secondary active:opacity-75"
          >
            <IonIcon icon={checkmarkOutline} className="text-xs" aria-hidden="true" />
            Completar
          </button>
        ) : null}
      </div>
    </article>
  );
};
