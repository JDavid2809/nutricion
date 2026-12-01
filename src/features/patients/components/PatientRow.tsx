import { StatusDot } from '../../../components/ui/StatusDot';
import type { Patient, PatientStatus } from '../../../types/patient';

interface PatientRowProps {
  patient: Patient;
  onSelect: (patient: Patient) => void;
}

const STATUS_META: Record<PatientStatus, { label: string; tone: 'lime' | 'cyan' | 'amber' }> = {
  activo: { label: 'Activo', tone: 'lime' },
  seguimiento: { label: 'Seguimiento', tone: 'cyan' },
  nuevo: { label: 'Nuevo', tone: 'amber' },
};

function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

/** Airy clinical roster row inside the patients floating surface card. */
export const PatientRow: React.FC<PatientRowProps> = ({ patient, onSelect }) => {
  const statusInfo = STATUS_META[patient.status];

  return (
    <button
      type="button"
      onClick={() => onSelect(patient)}
      className="tap-transparent flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-0 py-4 text-left active:opacity-75"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-well text-xs font-bold text-primary">
          {getInitials(patient.fullName)}
        </div>
        <div className="min-w-0">
          <p className="m-0 truncate text-sm font-semibold text-ink">{patient.fullName}</p>
          <p className="m-0 mt-0.5 truncate text-xs text-ink-muted">{patient.goal}</p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <span className="rounded-full bg-well px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary tabular-nums">
          IMC {patient.bmi.toFixed(1)}
        </span>
        <StatusDot label={statusInfo.label} tone={statusInfo.tone} />
      </div>
    </button>
  );
};
