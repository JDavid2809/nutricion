import { IonContent, IonPage } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { ActivitiesPage } from '../../features/activities/ActivitiesPage';
import { AppointmentsPage } from '../../features/appointments/AppointmentsPage';
import { DashboardPage } from '../../features/dashboard/DashboardPage';
import { NutritionHubPage } from '../../pages/NutritionHubPage';
import { PatientsHubPage } from '../../pages/PatientsHubPage';
import type { SlideDirection } from '../ui/SectionSlideView';

import { FloatingTabBar } from './FloatingTabBar';
import { getActiveTabIndex } from './tabConfig';
import { TabTransitionContext } from './tabTransitionContext';

/** Mobile shell connecting the 8 clinical nutrition views with a single persistent page and smooth directional slides. */
export const AppTabs: React.FC = () => {
  const { pathname } = useLocation();
  const contentRef = useRef<HTMLIonContentElement>(null);
  const activeIndex = getActiveTabIndex(pathname);
  const [navState, setNavState] = useState<{ index: number; direction: SlideDirection }>({
    index: activeIndex,
    direction: 'none',
  });

  if (navState.index !== activeIndex) {
    setNavState({
      index: activeIndex,
      direction: activeIndex > navState.index ? 'right' : 'left',
    });
  }

  useEffect(() => {
    void contentRef.current?.scrollToTop?.(0);
  }, [activeIndex]);

  return (
    <IonPage>
      <IonContent ref={contentRef} fullscreen className="[--background:#ffffff]">
        <TabTransitionContext.Provider value={navState.direction}>
          <Routes>
            <Route path="/tabs/dashboard" element={<DashboardPage />} />
            <Route path="/tabs/pacientes" element={<PatientsHubPage />} />
            <Route path="/tabs/nutricion" element={<NutritionHubPage />} />
            <Route path="/tabs/actividades" element={<ActivitiesPage />} />
            <Route path="/tabs/agenda" element={<AppointmentsPage />} />
            <Route path="/tabs" element={<Navigate to="/tabs/dashboard" replace />} />
            <Route path="/" element={<Navigate to="/tabs/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/tabs/dashboard" replace />} />
          </Routes>
        </TabTransitionContext.Provider>
      </IonContent>

      <FloatingTabBar pathname={pathname} />
    </IonPage>
  );
};
