import { IonIcon } from '@ionic/react';
import { addOutline, peopleOutline, searchOutline } from 'ionicons/icons';
import { useState } from 'react';

import { EmptyNotice } from '../../../components/ui/EmptyNotice';
import { FilterPills, type FilterPillOption } from '../../../components/ui/FilterPills';
import { usePatients, type PatientFilter } from '../hooks/usePatients';

import { PatientDetailModal } from './PatientDetailModal';
import { PatientFormModal } from './PatientFormModal';
import { PatientRow } from './PatientRow';

const STATUS_FILTERS: FilterPillOption<PatientFilter>[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'activo', label: 'Activos' },
  { value: 'seguimiento', label: 'Seguimiento' },
  { value: 'nuevo', label: 'Nuevos' },
];

/** Clean patient roster with pill search, circular + trigger, and single surface card. */
export const PatientsSection: React.FC = () => {
  const {
    filteredPatients,
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    selectedPatient,
    setSelectedPatient,
    addPatient,
  } = usePatients();
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="surface-well flex flex-1 items-center gap-2.5 px-4 py-2.5">
          <IonIcon icon={searchOutline} className="text-base text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar paciente..."
            aria-label="Buscar paciente"
            className="w-full border-0 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted"
          />
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(true)}
          aria-label="Registrar paciente"
          className="tap-transparent flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-primary text-white shadow-[0_4px_14px_-2px_rgba(0,114,0,0.34)] active:scale-95"
        >
          <IonIcon icon={addOutline} className="text-xl" aria-hidden="true" />
        </button>
      </div>

      <FilterPills value={statusFilter} options={STATUS_FILTERS} onChange={setStatusFilter} />

      {filteredPatients.length > 0 ? (
        <div className="surface-card divide-y divide-hairline px-5">
          {filteredPatients.map((patient) => (
            <PatientRow key={patient.id} patient={patient} onSelect={setSelectedPatient} />
          ))}
        </div>
      ) : (
        <EmptyNotice
          icon={peopleOutline}
          title="Sin expedientes"
          description="Prueba otro nombre o cambia el filtro."
        />
      )}

      <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      <PatientFormModal isOpen={formOpen} onClose={() => setFormOpen(false)} onSave={addPatient} />
    </section>
  );
};
