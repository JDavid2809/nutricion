import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useState } from 'react';

import { CALENDAR_DAYS } from '../../../data/appointments.data';
import { INITIAL_PATIENTS } from '../../../data/patients.data';
import type { NewAppointmentInput } from '../../../types/appointment';

interface AppointmentFormModalProps {
  isOpen: boolean;
  defaultDayKey: string;
  onClose: () => void;
  onSave: (input: NewAppointmentInput) => void;
}

/** Modal form to schedule a new clinical consultation. */
export const AppointmentFormModal: React.FC<AppointmentFormModalProps> = ({
  isOpen,
  defaultDayKey,
  onClose,
  onSave,
}) => {
  const [patientName, setPatientName] = useState(INITIAL_PATIENTS[0].fullName);
  const [dayKey, setDayKey] = useState(defaultDayKey);
  const [timeLabel, setTimeLabel] = useState('12:30');
  const [type, setType] = useState('Seguimiento metabólico');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedDay = CALENDAR_DAYS.find((d) => d.key === dayKey) ?? CALENDAR_DAYS[0];
    onSave({
      patientName,
      dayKey: matchedDay.key,
      dateLabel: matchedDay.dateLabel,
      timeLabel: timeLabel.trim() || '12:30',
      type: type.trim() || 'Consulta clínica',
      notes: notes.trim() || 'Evaluación general y revisión de adherencia.',
    });
    setNotes('');
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>Programar cita</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Cerrar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding [--background:#ffffff]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <IonList lines="full">
            <IonItem>
              <IonSelect
                label="Paciente"
                labelPlacement="stacked"
                value={patientName}
                onIonChange={(e) => setPatientName(String(e.detail.value ?? INITIAL_PATIENTS[0].fullName))}
              >
                {INITIAL_PATIENTS.map((pat) => (
                  <IonSelectOption key={pat.id} value={pat.fullName}>
                    {pat.fullName}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
            <IonItem>
              <IonSelect
                label="Fecha"
                labelPlacement="stacked"
                value={dayKey}
                onIonChange={(e) => setDayKey(String(e.detail.value ?? CALENDAR_DAYS[0].key))}
              >
                {CALENDAR_DAYS.map((day) => (
                  <IonSelectOption key={day.key} value={day.key}>
                    {day.shortDay} {day.dateLabel}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
            <IonItem>
              <IonInput
                label="Hora (HH:MM)"
                labelPlacement="floating"
                value={timeLabel}
                onIonInput={(e) => setTimeLabel(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Tipo de consulta"
                labelPlacement="floating"
                value={type}
                onIonInput={(e) => setType(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonTextarea
                label="Notas previas"
                labelPlacement="floating"
                rows={3}
                value={notes}
                onIonInput={(e) => setNotes(String(e.detail.value ?? ''))}
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" color="primary">
            Confirmar cita
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};
