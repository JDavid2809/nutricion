export type AppointmentStatus = 'confirmada' | 'pendiente' | 'completada';

export interface Appointment {
  id: string;
  patientName: string;
  dayKey: string;
  dateLabel: string;
  timeLabel: string;
  type: string;
  status: AppointmentStatus;
  notes: string;
}

export interface NewAppointmentInput {
  patientName: string;
  dayKey: string;
  dateLabel: string;
  timeLabel: string;
  type: string;
  notes: string;
}

export interface CalendarDayOption {
  key: string;
  shortDay: string;
  dayNumber: string;
  dateLabel: string;
}
