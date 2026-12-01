import { CALENDAR_DAYS } from '../../../data/appointments.data';

interface DayPickerStripProps {
  selectedDay: string;
  onSelectDay: (dayKey: string) => void;
}

/** Pill-capsule 5-day selector styled with soft recessed inactive pills on pure white. */
export const DayPickerStrip: React.FC<DayPickerStripProps> = ({ selectedDay, onSelectDay }) => {
  return (
    <div className="grid grid-cols-5 gap-2">
      {CALENDAR_DAYS.map((day) => {
        const active = day.key === selectedDay;
        return (
          <button
            key={day.key}
            type="button"
            onClick={() => onSelectDay(day.key)}
            className={`tap-transparent flex cursor-pointer flex-col items-center rounded-[22px] border-0 py-2.5 transition-all ${
              active ? 'bg-primary text-white shadow-[0_6px_16px_-4px_rgba(0,114,0,0.34)]' : 'bg-[#f5f6f8] text-ink'
            }`}
          >
            <span className={`text-[10px] font-semibold ${active ? 'opacity-80' : 'text-ink-muted'}`}>
              {day.shortDay}
            </span>
            <strong className="mt-0.5 font-mono text-xs font-medium tabular-nums">{day.dayNumber}</strong>
            {active ? <span className="mt-1 h-1 w-1 rounded-full bg-white" /> : null}
          </button>
        );
      })}
    </div>
  );
};
