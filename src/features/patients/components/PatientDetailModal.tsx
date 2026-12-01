import { IonButton, IonButtons, IonContent, IonHeader, IonModal, IonTitle, IonToolbar } from '@ionic/react';

import { StatusDot } from '../../../components/ui/StatusDot';
import type { Patient } from '../../../types/patient';

interface PatientDetailModalProps {
  patient: Patient | null;
  onClose: () => void;
}

/** Clean bottom sheet displaying full clinical dossier details for a patient. */
export const PatientDetailModal: React.FC<PatientDetailModalProps> = ({ patient, onClose }) => {
  return (
    <IonModal isOpen={patient !== null} onDidDismiss={onClose} initialBreakpoint={0.6} breakpoints={[0, 0.6, 0.85]}>
      <IonHeader className="ion-no-border">
        <IonToolbar className="[--background:#ffffff]">
          <IonTitle>Expediente clínico</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Cerrar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding [--background:#ffffff]">
        {patient ? (
          <div className="space-y-5 pt-2">
            <div>
              <StatusDot label={`Última consulta: ${patient.lastVisit}`} tone="lime" />
              <h2 className="m-0 mt-1 text-xl font-bold tracking-tight text-ink">{patient.fullName}</h2>
              <p className="m-0 mt-1 text-sm text-ink-muted">
                {patient.age} años · {patient.goal}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-hairline py-4">
              <div>
                <span className="block text-[11px] font-medium text-ink-muted">IMC actual</span>
                <strong className="font-mono text-lg font-medium text-primary tabular-nums">
                  {patient.bmi.toFixed(1)}
                </strong>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-ink-muted">Adherencia</span>
                <strong className="font-mono text-lg font-medium text-ink tabular-nums">{patient.adherencePct}%</strong>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-ink">Notas clínicas</span>
              <p className="m-0 mt-1.5 text-sm leading-relaxed text-ink-muted">{patient.clinicalNotes}</p>
            </div>
          </div>
        ) : null}
      </IonContent>
    </IonModal>
  );
};
