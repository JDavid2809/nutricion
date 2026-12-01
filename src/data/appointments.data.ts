import type { Appointment, CalendarDayOption } from '../types/appointment';

export const CALENDAR_DAYS: CalendarDayOption[] = [
  { key: '2026-11-30', shortDay: 'Lun', dayNumber: '30', dateLabel: '30 Nov 2026' },
  { key: '2026-12-01', shortDay: 'Mar', dayNumber: '01', dateLabel: '01 Dic 2026' },
  { key: '2026-12-02', shortDay: 'Mié', dayNumber: '02', dateLabel: '02 Dic 2026' },
  { key: '2026-12-03', shortDay: 'Jue', dayNumber: '03', dateLabel: '03 Dic 2026' },
  { key: '2026-12-04', shortDay: 'Vie', dayNumber: '04', dateLabel: '04 Dic 2026' },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    patientName: 'Sofía Ramírez Vega',
    dayKey: '2026-11-30',
    dateLabel: '30 Nov 2026',
    timeLabel: '09:30',
    type: 'Control antropométrico',
    status: 'confirmada',
    notes: 'Revisar pliegues y ajustar kcal para fase 2.',
  },
  {
    id: 'apt-2',
    patientName: 'Diego Herrera Salinas',
    dayKey: '2026-11-30',
    dateLabel: '30 Nov 2026',
    timeLabel: '11:00',
    type: 'Primera consulta clínica',
    status: 'pendiente',
    notes: 'Revisión de laboratorios y recordatorio 24 h.',
  },
  {
    id: 'apt-3',
    patientName: 'Valeria Ortiz Luna',
    dayKey: '2026-12-01',
    dateLabel: '01 Dic 2026',
    timeLabel: '16:30',
    type: 'Ajuste pre-competencia',
    status: 'confirmada',
    notes: 'Protocolo de hidratación y carga de glucógeno.',
  },
  {
    id: 'apt-4',
    patientName: 'Carlos Mendoza Cruz',
    dayKey: '2026-11-25',
    dateLabel: '25 Nov 2026',
    timeLabel: '10:00',
    type: 'Evaluación metabólica',
    status: 'completada',
    notes: 'Descenso de 1.1 kg en dos semanas; buena adherencia.',
  },
];
