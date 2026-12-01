import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { SectionShell } from '../components/ui/SectionShell';
import { SectionSlideView, type SlideDirection } from '../components/ui/SectionSlideView';
import { UnderlineTabs, type UnderlineTabOption } from '../components/ui/UnderlineTabs';
import { AssessmentsSection } from '../features/assessments/components/AssessmentsSection';
import { PatientsSection } from '../features/patients/components/PatientsSection';
import { ProgressSection } from '../features/progress/components/ProgressSection';

type PatientsSectionTab = 'expedientes' | 'evaluaciones' | 'seguimiento';

const SECTION_ORDER: Record<PatientsSectionTab, number> = {
  expedientes: 0,
  evaluaciones: 1,
  seguimiento: 2,
};

const SECTION_OPTIONS: UnderlineTabOption<PatientsSectionTab>[] = [
  { value: 'expedientes', label: 'Expedientes' },
  { value: 'evaluaciones', label: 'Evaluaciones' },
  { value: 'seguimiento', label: 'Seguimiento' },
];

function parseSection(raw: string | null): PatientsSectionTab {
  if (raw === 'evaluaciones' || raw === 'seguimiento') {
    return raw;
  }
  return 'expedientes';
}

/** Patients hub page with primary top band, pure-white curved sheet, and sliding sub-views. */
export const PatientsHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('none');
  const activeSection = parseSection(searchParams.get('section'));

  const handleSectionChange = (next: PatientsSectionTab) => {
    if (next === activeSection) {
      return;
    }
    setSlideDirection(SECTION_ORDER[next] > SECTION_ORDER[activeSection] ? 'right' : 'left');
    setSearchParams({ section: next }, { replace: true });
  };

  return (
    <SectionShell tabIndex={1} title="Pacientes" subtitle="Control clínico y evolución">
      <UnderlineTabs value={activeSection} options={SECTION_OPTIONS} onChange={handleSectionChange} />
      <SectionSlideView activeKey={activeSection} direction={slideDirection}>
        {activeSection === 'expedientes' ? <PatientsSection /> : null}
        {activeSection === 'evaluaciones' ? <AssessmentsSection /> : null}
        {activeSection === 'seguimiento' ? <ProgressSection /> : null}
      </SectionSlideView>
    </SectionShell>
  );
};
