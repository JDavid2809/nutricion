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

import { StatusDot } from '../../../components/ui/StatusDot';
import { INITIAL_PATIENTS } from '../../../data/patients.data';
import type { NewAssessmentInput } from '../../../types/assessment';
import { calculateBmi, getBmiClassification } from '../utils/bmi';

interface AssessmentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NewAssessmentInput) => void;
}

/** Modal form for anthropometric evaluation with live BMI computation. */
export const AssessmentFormModal: React.FC<AssessmentFormModalProps> = ({ isOpen, onClose, onSave }) => {
  const [patientName, setPatientName] = useState(INITIAL_PATIENTS[0].fullName);
  const [weightKg, setWeightKg] = useState('68.0');
  const [heightCm, setHeightCm] = useState('170');
  const [bodyFatPct, setBodyFatPct] = useState('21.0');
  const [waistCm, setWaistCm] = useState('78');
  const [muscleMassKg, setMuscleMassKg] = useState('29.5');
  const [targetCalories, setTargetCalories] = useState('2000');
  const [goal, setGoal] = useState('Recomposición corporal');

  const previewBmi = calculateBmi(Number(weightKg), Number(heightCm));
  const previewClass = getBmiClassification(previewBmi);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      patientName,
      weightKg: Number(weightKg) || 68,
      heightCm: Number(heightCm) || 170,
      bodyFatPct: Number(bodyFatPct) || 21,
      waistCm: Number(waistCm) || 78,
      muscleMassKg: Number(muscleMassKg) || 29,
      targetCalories: Number(targetCalories) || 2000,
      goal: goal.trim() || 'Mantenimiento',
    });
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>Nueva evaluación</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Cerrar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding [--background:#ffffff]">
        <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
          <div>
            <span className="block text-xs text-ink-muted">IMC calculado</span>
            <strong className="font-mono text-2xl font-medium text-primary tabular-nums">
              {previewBmi.toFixed(1)}
            </strong>
          </div>
          <StatusDot label={previewClass.category} tone={previewClass.tone} />
        </div>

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
              <IonInput
                label="Peso (kg)"
                labelPlacement="floating"
                type="number"
                step="0.1"
                value={weightKg}
                onIonInput={(e) => setWeightKg(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Estatura (cm)"
                labelPlacement="floating"
                type="number"
                value={heightCm}
                onIonInput={(e) => setHeightCm(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Cintura (cm)"
                labelPlacement="floating"
                type="number"
                value={waistCm}
                onIonInput={(e) => setWaistCm(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="% Grasa corporal"
                labelPlacement="floating"
                type="number"
                step="0.1"
                value={bodyFatPct}
                onIonInput={(e) => setBodyFatPct(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Masa muscular (kg)"
                labelPlacement="floating"
                type="number"
                step="0.1"
                value={muscleMassKg}
                onIonInput={(e) => setMuscleMassKg(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Meta calórica (kcal)"
                labelPlacement="floating"
                type="number"
                value={targetCalories}
                onIonInput={(e) => setTargetCalories(String(e.detail.value ?? ''))}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Objetivo nutricional"
                labelPlacement="floating"
                value={goal}
                onIonInput={(e) => setGoal(String(e.detail.value ?? ''))}
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" color="primary">
            Registrar evaluación
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};
