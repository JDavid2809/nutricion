import { useMemo, useState } from 'react';

import { CALENDAR_DAYS, INITIAL_APPOINTMENTS } from '../../../data/appointments.data';
import type { Appointment, AppointmentStatus, NewAppointmentInput } from '../../../types/appointment';

export type AgendaMode = 'proximas' | 'historial';

export interface UseAppointmentsResult {
  appointments: Appointment[];
  visibleAppointments: Appointment[];
  mode: AgendaMode;
  setMode: (mode: AgendaMode) => void;
  selectedDay: string;
  setSelectedDay: (dayKey: string) => void;
  addAppointment: (input: NewAppointmentInput) => void;
  updateStatus: (id: string, status: AppointmentStatus) => void;
}

/** Manages consultation scheduling, calendar day filtering, and appointment history. */
export function useAppointments(): UseAppointmentsResult {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [mode, setMode] = useState<AgendaMode>('proximas');
  const [selectedDay, setSelectedDay] = useState<string>(CALENDAR_DAYS[0].key);

  const visibleAppointments = useMemo(() => {
    if (mode === 'historial') {
      return appointments.filter((item) => item.status === 'completada');
    }
    return appointments.filter((item) => item.status !== 'completada' && item.dayKey === selectedDay);
  }, [appointments, mode, selectedDay]);

  const addAppointment = (input: NewAppointmentInput) => {
    const created: Appointment = {
      id: `apt-${Date.now()}`,
      status: 'confirmada',
      ...input,
    };
    setAppointments((prev) => [created, ...prev]);
    setMode('proximas');
    setSelectedDay(input.dayKey);
  };

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  return {
    appointments,
    visibleAppointments,
    mode,
    setMode,
    selectedDay,
    setSelectedDay,
    addAppointment,
    updateStatus,
  };
}
