export interface FilterPillOption<T extends string> {
  value: T;
  label: string;
}

interface FilterPillsProps<T extends string> {
  value: T;
  options: FilterPillOption<T>[];
  onChange: (next: T) => void;
}

/** Rounded pill filter chips resting cleanly on a pure-white canvas. */
export function FilterPills<T extends string>({ value, options, onChange }: FilterPillsProps<T>): React.ReactElement {
  return (
    <div className="flex gap-2 overflow-x-auto py-0.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`tap-transparent shrink-0 cursor-pointer rounded-full border-0 px-4 py-2 text-xs font-semibold transition-all ${
              active
                ? 'bg-primary text-white shadow-[0_4px_12px_-2px_rgba(0,114,0,0.28)]'
                : 'bg-[#f5f6f8] text-ink-muted'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
