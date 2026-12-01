import { IonIcon } from '@ionic/react';
import { analyticsOutline, bodyOutline, fastFoodOutline, restaurantOutline } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';

interface QuickActionItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  iconColor: string;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'eval',
    label: 'Evaluar',
    icon: bodyOutline,
    path: '/tabs/pacientes?section=evaluaciones',
    iconColor: 'text-[#007200]',
  },
  {
    id: 'plans',
    label: 'Planes',
    icon: restaurantOutline,
    path: '/tabs/nutricion?section=planes',
    iconColor: 'text-[#b85600]',
  },
  {
    id: 'catalog',
    label: 'Catálogo',
    icon: fastFoodOutline,
    path: '/tabs/nutricion?section=catalogo',
    iconColor: 'text-[#1e293b]',
  },
  {
    id: 'progress',
    label: 'Progreso',
    icon: analyticsOutline,
    path: '/tabs/pacientes?section=seguimiento',
    iconColor: 'text-[#334155]',
  },
];

/** Four-column circular light-gray quick-action launcher with high-contrast icons. */
export const QuickActionsBar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-4 gap-3 pt-1">
      {QUICK_ACTIONS.map((action) => (
        <button
          key={action.id}
          type="button"
          onClick={() => navigate(action.path)}
          className="tap-transparent flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 active:scale-95"
        >
          <span className="flex h-13 w-13 items-center justify-center rounded-full border border-[#e5e8ef] bg-[#eef0f4] shadow-[0_4px_12px_-4px_rgba(15,23,42,0.08)] transition-transform">
            <IonIcon icon={action.icon} className={`text-[22px] ${action.iconColor}`} aria-hidden="true" />
          </span>
          <span className="text-[11px] font-semibold text-ink-muted">{action.label}</span>
        </button>
      ))}
    </div>
  );
};
