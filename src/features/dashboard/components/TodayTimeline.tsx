import { useNavigate } from 'react-router-dom';

import { INITIAL_APPOINTMENTS } from '../../../data/appointments.data';

/** Elevated pure-white consultation preview card. */
export const TodayTimeline: React.FC = () => {
  const navigate = useNavigate();
  const upcoming = INITIAL_APPOINTMENTS.filter((item) => item.status !== 'completada').slice(0, 3);

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-sm font-bold tracking-tight text-ink">Próximas citas</h2>
        <button
          type="button"
          onClick={() => navigate('/tabs/agenda')}
          className="tap-transparent cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-xs font-semibold text-secondary active:opacity-70"
        >
          Ver todo
        </button>
      </div>

      <div className="surface-card divide-y divide-hairline px-4">
        {upcoming.map((apt) => (
          <div key={apt.id} className="flex items-center justify-between gap-3 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 rounded-full bg-well px-3 py-1.5 font-mono text-xs font-medium text-primary tabular-nums">
                {apt.timeLabel}
              </span>
              <div className="min-w-0">
                <p className="m-0 truncate text-sm font-semibold text-ink">{apt.patientName}</p>
                <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">{apt.type}</p>
              </div>
            </div>
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${apt.status === 'confirmada' ? 'bg-primary' : 'bg-secondary'}`}
              aria-label={apt.status === 'confirmada' ? 'Confirmada' : 'Pendiente'}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
