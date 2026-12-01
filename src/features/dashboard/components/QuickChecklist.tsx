import { useNavigate } from 'react-router-dom';

import { INITIAL_ACTIVITIES } from '../../../data/activities.data';

/** Elevated pure-white pending patient habits card. */
export const QuickChecklist: React.FC = () => {
  const navigate = useNavigate();
  const pending = INITIAL_ACTIVITIES.filter((item) => !item.completed).slice(0, 3);

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-sm font-bold tracking-tight text-ink">Pendientes</h2>
        <button
          type="button"
          onClick={() => navigate('/tabs/actividades')}
          className="tap-transparent cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-xs font-semibold text-secondary active:opacity-70"
        >
          Ver todo
        </button>
      </div>

      <div className="surface-card divide-y divide-hairline px-4">
        {pending.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 py-3.5">
            <div className="min-w-0">
              <p className="m-0 truncate text-sm font-semibold text-ink">{item.title}</p>
              <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">{item.patientName.split(' ')[0]}</p>
            </div>
            <span className="shrink-0 rounded-full bg-well px-3 py-1 font-mono text-[11px] font-medium text-ink-muted">
              {item.frequency}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
