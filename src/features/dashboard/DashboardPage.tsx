import { IonIcon } from '@ionic/react';
import { searchOutline } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';

import { SectionShell } from '../../components/ui/SectionShell';

import { ClinicalPulseStrip } from './components/ClinicalPulseStrip';
import { QuickActionsBar } from './components/QuickActionsBar';
import { QuickChecklist } from './components/QuickChecklist';
import { TodayTimeline } from './components/TodayTimeline';

/** Dashboard featuring a curved primary header band and pure-white overlapping sheet. */
export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <SectionShell tabIndex={0} title="Hola, Dra. Vega" subtitle="Hoy, 30 de noviembre">
      <button
        type="button"
        onClick={() => navigate('/tabs/pacientes')}
        className="surface-well tap-transparent flex w-full cursor-pointer items-center gap-2.5 border-0 px-4 py-3 text-left text-xs text-ink-muted active:opacity-80"
      >
        <IonIcon icon={searchOutline} className="text-base text-ink-muted" aria-hidden="true" />
        <span>Buscar paciente, dieta o consulta...</span>
      </button>

      <QuickActionsBar />
      <ClinicalPulseStrip />
      <TodayTimeline />
      <QuickChecklist />
    </SectionShell>
  );
};
