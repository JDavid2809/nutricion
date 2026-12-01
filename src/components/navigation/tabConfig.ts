import { calendarOutline, homeOutline, nutritionOutline, peopleOutline, pulseOutline } from 'ionicons/icons';

export interface TabItemConfig {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export const TAB_ITEMS: TabItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Inicio',
    href: '/tabs/dashboard',
    icon: homeOutline,
  },
  {
    id: 'pacientes',
    label: 'Pacientes',
    href: '/tabs/pacientes',
    icon: peopleOutline,
  },
  {
    id: 'nutricion',
    label: 'Nutrición',
    href: '/tabs/nutricion',
    icon: nutritionOutline,
  },
  {
    id: 'actividades',
    label: 'Hábitos',
    href: '/tabs/actividades',
    icon: pulseOutline,
  },
  {
    id: 'agenda',
    label: 'Agenda',
    href: '/tabs/agenda',
    icon: calendarOutline,
  },
];

/** Returns the active tab index matching the current route pathname. */
export function getActiveTabIndex(pathname: string): number {
  const index = TAB_ITEMS.findIndex((item) => pathname.startsWith(item.href));
  return index >= 0 ? index : 0;
}
