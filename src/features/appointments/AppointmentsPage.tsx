import { IonIcon } from '@ionic/react';
import { addOutline, calendarOutline } from 'ionicons/icons';
import { useState } from 'react';

import { EmptyNotice } from '../../components/ui/EmptyNotice';
import { SectionShell } from '../../components/ui/SectionShell';
import { UnderlineTabs, type UnderlineTabOption } from '../../components/ui/UnderlineTabs';

import { AppointmentFormModal } from './components/AppointmentFormModal';
import { DayPickerStrip } from './components/DayPickerStrip';
import { TimelineAppointmentRow } from './components/TimelineAppointmentRow';
import { useAppointments, type AgendaMode } from './hooks/useAppointments';

const MODE_OPTIONS: UnderlineTabOption<AgendaMode>[] = [
  { value: 'proximas', label: 'Próximas' },
  { value: 'historial', label: 'Historial' },
];

/** Appointments & consultation history page inside the pure-white curved shell. */
export const AppointmentsPage: React.FC = () => {
  const { visibleAppointments, mode, setMode, selectedDay, setSelectedDay, addAppointment, updateStatus } =
    useAppointments();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <SectionShell
      tabIndex={4}
      title="Agenda"
      subtitle="Programación e historial"
      rightAction={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label="Agendar consulta"
          className="tap-transparent flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white/20 text-white backdrop-blur-xs active:scale-95"
        >
          <IonIcon icon={addOutline} className="text-lg" aria-hidden="true" />
        </button>
      }
    >
      <UnderlineTabs value={mode} options={MODE_OPTIONS} onChange={setMode} />

      {mode === 'proximas' ? <DayPickerStrip selectedDay={selectedDay} onSelectDay={setSelectedDay} /> : null}

      {visibleAppointments.length > 0 ? (
        <div className="space-y-3">
          {visibleAppointments.map((appointment) => (
            <TimelineAppointmentRow
              key={appointment.id}
              appointment={appointment}
              onMarkCompleted={(id) => updateStatus(id, 'completada')}
            />
          ))}
        </div>
      ) : (
        <EmptyNotice
          icon={calendarOutline}
          title={mode === 'proximas' ? 'Día libre' : 'Sin historial'}
          description="Toca + arriba para programar una nueva consulta."
        />
      )}

      <AppointmentFormModal
        key={`${selectedDay}-${modalOpen ? 'open' : 'closed'}`}
        isOpen={modalOpen}
        defaultDayKey={selectedDay}
        onClose={() => setModalOpen(false)}
        onSave={addAppointment}
      />
    </SectionShell>
  );
};
