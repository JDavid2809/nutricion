import { IonIcon } from '@ionic/react';
import { nutritionOutline } from 'ionicons/icons';
import type { ReactNode } from 'react';

import { useTabSlideDirection } from '../navigation/tabTransitionContext';

interface SectionShellProps {
  tabIndex: number;
  title: string;
  subtitle?: string;
  rightAction?: ReactNode;
  children: ReactNode;
}

/** Curved pure-white sheet overlapping a continuous primary header band with directional content slides. */
export const SectionShell: React.FC<SectionShellProps> = ({ tabIndex, title, subtitle, rightAction, children }) => {
  const slideDirection = useTabSlideDirection();
  const slideClass =
    slideDirection === 'right'
      ? 'animate-tab-slide-from-right'
      : slideDirection === 'left'
        ? 'animate-tab-slide-from-left'
        : '';

  return (
    <div data-tab-index={tabIndex} className="min-h-full bg-white">
      <header className="header-band-gradient relative overflow-x-hidden pt-safe-header px-5 pb-12">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
              <IonIcon icon={nutritionOutline} className="text-base" aria-hidden="true" />
            </span>

            {rightAction ? <div className="flex h-9 w-9 items-center justify-end">{rightAction}</div> : null}
          </div>

          <div key={`header-${tabIndex}`} className={`mt-4 ${slideClass}`}>
            <h1 className="m-0 text-[22px] leading-tight font-bold tracking-[-0.02em] text-white">{title}</h1>
            {subtitle ? <p className="m-0 mt-0.5 text-xs text-white/80">{subtitle}</p> : null}
          </div>
        </div>
      </header>

      <main className="relative z-10 -mt-6 min-h-[calc(100%-130px)] overflow-x-hidden rounded-t-[30px] bg-white px-5 pt-6 pb-32">
        <div key={`body-${tabIndex}`} className={`mx-auto max-w-2xl space-y-5 ${slideClass}`}>
          {children}
        </div>
      </main>
    </div>
  );
};
