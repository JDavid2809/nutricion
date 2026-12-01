export interface UnderlineTabOption<T extends string> {
  value: T;
  label: string;
}

interface UnderlineTabsProps<T extends string> {
  value: T;
  options: UnderlineTabOption<T>[];
  onChange: (next: T) => void;
}

/** Clean tactile pill switcher styled for pure-white curved sheets. */
export function UnderlineTabs<T extends string>({
  value,
  options,
  onChange,
}: UnderlineTabsProps<T>): React.ReactElement {
  return (
    <div className="flex w-full rounded-full bg-[#eef0f4] p-1" role="tablist">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`tap-transparent flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 py-2 text-xs transition-all ${
              active
                ? 'bg-white font-bold text-primary shadow-[0_2px_10px_rgba(15,23,42,0.08)]'
                : 'bg-transparent font-medium text-ink-muted'
            }`}
          >
            {active ? <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" /> : null}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
