import type { ReactNode } from 'react';

export type SlideDirection = 'left' | 'right' | 'none';

interface SectionSlideViewProps {
  activeKey: string;
  direction: SlideDirection;
  children: ReactNode;
}

/** Smooth directional slide container when switching between in-page hub sub-sections. */
export const SectionSlideView: React.FC<SectionSlideViewProps> = ({ activeKey, direction, children }) => {
  const animClass =
    direction === 'right' ? 'animate-slide-from-right' : direction === 'left' ? 'animate-slide-from-left' : '';

  return (
    <div key={activeKey} className={animClass}>
      {children}
    </div>
  );
};
