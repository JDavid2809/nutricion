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
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useState } from 'react';

import { INITIAL_PATIENTS } from '../../../data/patients.data';
import type { ActivityCategory, NewActivityInput } from '../../../types/activity';

interface ActivityFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NewActivityInput) => void;
}

/** Modal form to assign a routine, habit, or clinical task to a patient. */
export const ActivityFormModal: React.FC<ActivityFormModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [patientName, setPatientName] = useState(INITIAL_PATIENTS[0].fullName);
  const [category, setCategory] = useState<ActivityCategory>('habito');
  const [frequency, setFrequency] = useState('Diario');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }
    onSave({ title, patientName, category, frequency });
    setTitle('');
    setFrequency('Diario');
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>Asignar actividad</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Cerrar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding [--background:#ffffff]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <IonList lines="full">
            <IonItem>
              <IonInput
                label="Rutina, hábito o tarea"
                labelPlacement="floating"
                value={title}
                onIonInput={(e) => setTitle(String(e.detail.value ?? ''))}
                required
              />
            </IonItem>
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
                label="Categoría"
                labelPlacement="stacked"
                value={category}
                onIonChange={(e) => setCategory((e.detail.value as ActivityCategory) ?? 'habito')}
              >
                <IonSelectOption value="habito">Hábito</IonSelectOption>
                <IonSelectOption value="rutina">Rutina</IonSelectOption>
                <IonSelectOption value="tarea">Tarea</IonSelectOption>
              </IonSelect>
            </IonItem>
            <IonItem>
              <IonInput
                label="Frecuencia"
                labelPlacement="floating"
                value={frequency}
                onIonInput={(e) => setFrequency(String(e.detail.value ?? ''))}
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" color="primary">
            Guardar actividad
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};
