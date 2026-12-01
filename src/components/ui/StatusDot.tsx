type DotTone = 'lime' | 'cyan' | 'amber' | 'neutral';

interface StatusDotProps {
  label: string;
  tone?: DotTone;
}

const DOT_COLOR_CLASSES: Record<DotTone, string> = {
  lime: 'bg-primary',
  cyan: 'bg-secondary',
  amber: 'bg-amber-500',
  neutral: 'bg-ink-muted',
};

/** Quiet inline 6px status indicator without heavy pill backgrounds. */
export const StatusDot: React.FC<StatusDotProps> = ({ label, tone = 'neutral' }) => {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT_COLOR_CLASSES[tone]}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
