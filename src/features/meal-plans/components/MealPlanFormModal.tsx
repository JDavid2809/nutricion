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

import { INITIAL_PATIENTS } from '../../../data/patients.data';
import type { MealPlan, MealPlanFormInput } from '../../../types/mealPlan';

interface MealPlanFormModalProps {
  isOpen: boolean;
  editingPlan: MealPlan | null;
  onClose: () => void;
  onSave: (input: MealPlanFormInput) => void;
}

/** Modal form to create, edit, and assign a diet plan to a patient. */
export const MealPlanFormModal: React.FC<MealPlanFormModalProps> = ({ isOpen, editingPlan, onClose, onSave }) => {
  const [name, setName] = useState(editingPlan?.name ?? '');
  const [assignedPatient, setAssignedPatient] = useState(editingPlan?.assignedPatient ?? INITIAL_PATIENTS[0].fullName);
  const [dailyCalories, setDailyCalories] = useState(String(editingPlan?.dailyCalories ?? 1950));
  const [proteinPct, setProteinPct] = useState(String(editingPlan?.macros.proteinPct ?? 30));
  const [carbsPct, setCarbsPct] = useState(String(editingPlan?.macros.carbsPct ?? 45));
  const [fatPct, setFatPct] = useState(String(editingPlan?.macros.fatPct ?? 25));
  const [notes, setNotes] = useState(editingPlan?.notes ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }
    onSave({
      id: editingPlan?.id,
      name,
      assignedPatient,
      dailyCalories: Number(dailyCalories) || 1950,
      macros: {
        proteinPct: Number(proteinPct) || 30,
        carbsPct: Number(carbsPct) || 45,
        fatPct: Number(fatPct) || 25,
      },
      notes,
    });
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>{editingPlan ? 'Editar dieta' : 'Nuevo plan alimenticio'}</IonTitle>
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
                label="Nombre del plan"
                labelPlacement="floating"
                value={name}
                onIonInput={(e) => setName(String(e.detail.value ?? ''))}
                required
              />
            </IonItem>
            <IonItem>
              <IonSelect
                label="Paciente asignado"
                labelPlacement="stacked"
                value={assignedPatient}
                onIonChange={(e) => setAssignedPatient(String(e.detail.value ?? INITIAL_PATIENTS[0].fullName))}
              >
                {INITIAL_PATIENTS.map((pat) => (
                  <IonSelectOption key={pat.id} value={pat.fullName}>
                    {pat.fullName}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
            <IonItem>
              <IonInput
                label="Calorías diarias (kcal)"
                labelPlacement="floating"
                type="number"
                value={dailyCalories}
                onIonInput={(e) => setDailyCalories(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="% Proteínas"
                labelPlacement="floating"
                type="number"
                value={proteinPct}
                onIonInput={(e) => setProteinPct(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="% Carbohidratos"
                labelPlacement="floating"
                type="number"
                value={carbsPct}
                onIonInput={(e) => setCarbsPct(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="% Grasas"
                labelPlacement="floating"
                type="number"
                value={fatPct}
                onIonInput={(e) => setFatPct(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonTextarea
                label="Indicaciones clínicas"
                labelPlacement="floating"
                rows={3}
                value={notes}
                onIonInput={(e) => setNotes(String(e.detail.value ?? ''))}
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" color="primary">
            {editingPlan ? 'Guardar cambios' : 'Crear y asignar dieta'}
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};
