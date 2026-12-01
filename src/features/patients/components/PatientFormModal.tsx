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

import type { NewPatientInput, PatientStatus } from '../../../types/patient';

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NewPatientInput) => void;
}

/** Modal form to register a new clinical patient dossier. */
export const PatientFormModal: React.FC<PatientFormModalProps> = ({ isOpen, onClose, onSave }) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('30');
  const [goal, setGoal] = useState('');
  const [status, setStatus] = useState<PatientStatus>('nuevo');
  const [bmi, setBmi] = useState('23.5');
  const [clinicalNotes, setClinicalNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !goal.trim()) {
      return;
    }
    onSave({
      fullName,
      age: Number(age) || 30,
      goal,
      status,
      bmi: Number(bmi) || 23.0,
      clinicalNotes,
    });
    setFullName('');
    setGoal('');
    setClinicalNotes('');
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>Nuevo expediente</IonTitle>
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
                label="Nombre completo"
                labelPlacement="floating"
                value={fullName}
                onIonInput={(e) => setFullName(String(e.detail.value ?? ''))}
                required
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Edad (años)"
                labelPlacement="floating"
                type="number"
                value={age}
                onIonInput={(e) => setAge(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Objetivo clínico"
                labelPlacement="floating"
                value={goal}
                onIonInput={(e) => setGoal(String(e.detail.value ?? ''))}
                required
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="IMC inicial"
                labelPlacement="floating"
                type="number"
                step="0.1"
                value={bmi}
                onIonInput={(e) => setBmi(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonSelect
                label="Estado"
                labelPlacement="stacked"
                value={status}
                onIonChange={(e) => setStatus((e.detail.value as PatientStatus) ?? 'nuevo')}
              >
                <IonSelectOption value="nuevo">Nuevo ingreso</IonSelectOption>
                <IonSelectOption value="activo">Activo</IonSelectOption>
                <IonSelectOption value="seguimiento">Seguimiento</IonSelectOption>
              </IonSelect>
            </IonItem>
            <IonItem>
              <IonTextarea
                label="Notas clínicas"
                labelPlacement="floating"
                rows={3}
                value={clinicalNotes}
                onIonInput={(e) => setClinicalNotes(String(e.detail.value ?? ''))}
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" color="primary">
            Guardar expediente
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};
