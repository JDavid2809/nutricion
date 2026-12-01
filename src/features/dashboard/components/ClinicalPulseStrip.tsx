import { IonIcon } from '@ionic/react';
import { calendarOutline, peopleOutline, pulseOutline } from 'ionicons/icons';

import { INITIAL_APPOINTMENTS } from '../../../data/appointments.data';
import { INITIAL_PATIENTS } from '../../../data/patients.data';

/** Horizontal scrollable clinical metric strip pairing #007200 with slate and terracotta amber. */
export const ClinicalPulseStrip: React.FC = () => {
  const activePatients = INITIAL_PATIENTS.length;
  const todaysAppointments = INITIAL_APPOINTMENTS.filter((item) => item.dayKey === '2026-11-30').length;
  const avgAdherence = Math.round(
    INITIAL_PATIENTS.reduce((sum, pat) => sum + pat.adherencePct, 0) / INITIAL_PATIENTS.length,
  );

  return (
    <section aria-label="Resumen clínico" className="space-y-2.5">
      <h2 className="m-0 text-sm font-bold tracking-tight text-ink">Panorama metabólico</h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        <div className="relative flex w-44 shrink-0 flex-col justify-between overflow-hidden rounded-[22px] bg-primary p-4 text-white shadow-[0_10px_22px_-8px_rgba(0,114,0,0.38)]">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <IonIcon icon={pulseOutline} className="text-sm" aria-hidden="true" />
            </span>
            <span className="h-2 w-2 rounded-full bg-white ring-4 ring-white/25" />
          </div>
          <div className="mt-4">
            <span className="block text-[11px] text-white/85">Adherencia</span>
            <strong className="font-mono text-2xl font-medium tabular-nums">{avgAdherence}%</strong>
          </div>
        </div>

        <div className="relative flex w-40 shrink-0 flex-col justify-between overflow-hidden rounded-[22px] bg-[#1e293b] p-4 text-white shadow-[0_10px_22px_-8px_rgba(30,41,59,0.38)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            <IonIcon icon={peopleOutline} className="text-sm" aria-hidden="true" />
          </span>
          <div className="mt-4">
            <span className="block text-[11px] text-white/80">Pacientes activos</span>
            <strong className="font-mono text-2xl font-medium tabular-nums">{activePatients}</strong>
          </div>
        </div>

        <div className="relative flex w-40 shrink-0 flex-col justify-between overflow-hidden rounded-[22px] bg-[#b85600] p-4 text-white shadow-[0_10px_22px_-8px_rgba(184,86,0,0.38)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <IonIcon icon={calendarOutline} className="text-sm" aria-hidden="true" />
          </span>
          <div className="mt-4">
            <span className="block text-[11px] text-white/85">Citas hoy</span>
            <strong className="font-mono text-2xl font-medium tabular-nums">{todaysAppointments}</strong>
          </div>
        </div>
      </div>
    </section>
  );
};
