import type { PatientActivity } from '../types/activity';

export const INITIAL_ACTIVITIES: PatientActivity[] = [
  {
    id: 'act-1',
    title: 'Hidratación 2.5 L fraccionada',
    patientName: 'Sofía Ramírez Vega',
    category: 'habito',
    frequency: 'Diario',
    completed: true,
  },
  {
    id: 'act-2',
    title: 'Caminata zona 2 (35 min post-comida)',
    patientName: 'Carlos Mendoza Cruz',
    category: 'rutina',
    frequency: '5 días/sem',
    completed: false,
  },
  {
    id: 'act-3',
    title: 'Subir registro fotográfico de cenas',
    patientName: 'Diego Herrera Salinas',
    category: 'tarea',
    frequency: 'Esta semana',
    completed: false,
  },
  {
    id: 'act-4',
    title: 'Entreno de fuerza tren inferior + movilidad',
    patientName: 'Valeria Ortiz Luna',
    category: 'rutina',
    frequency: 'Mar / Jue',
    completed: true,
  },
  {
    id: 'act-5',
    title: 'Dormir 7.5 h sin pantallas 30 min antes',
    patientName: 'Carlos Mendoza Cruz',
    category: 'habito',
    frequency: 'Diario',
    completed: false,
  },
];
