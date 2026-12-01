import { IonIcon } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CurvedTabBackdrop } from './CurvedTabBackdrop';
import { getActiveTabIndex, TAB_ITEMS } from './tabConfig';

import './FloatingTabBar.css';

interface FloatingTabBarProps {
  pathname: string;
}

const DEFAULT_BAR_WIDTH = 360;
const HORIZONTAL_PADDING = 16;
const ORB_RADIUS = 24;

/** Floating white pill tab bar with animated concave cutout and auto-hiding section labels. */
export const FloatingTabBar: React.FC<FloatingTabBarProps> = ({ pathname }) => {
  const navigate = useNavigate();
  const shellRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState<number>(DEFAULT_BAR_WIDTH);

  useEffect(() => {
    const element = shellRef.current;
    if (!element) {
      return;
    }

    const measure = () => {
      if (element.clientWidth > 0) {
        setBarWidth(element.clientWidth);
      }
    };

    measure();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const activeIndex = getActiveTabIndex(pathname);
  const slotWidth = (barWidth - HORIZONTAL_PADDING * 2) / TAB_ITEMS.length;
  const activeCenterX = HORIZONTAL_PADDING + slotWidth * (activeIndex + 0.5);
  const activeItem = TAB_ITEMS[activeIndex] ?? TAB_ITEMS[0];

  return (
    <div ref={shellRef} className="floating-tab-shell">
      <CurvedTabBackdrop barWidth={barWidth} activeCenterX={activeCenterX} />

      <div
        className="floating-tab-orb"
        aria-hidden="true"
        style={{ transform: `translate3d(${activeCenterX - ORB_RADIUS}px, 0, 0)` }}
      >
        <IonIcon icon={activeItem.icon} className="floating-tab-orb-icon" style={{ color: '#ffffff' }} />
      </div>

      <nav className="floating-tab-list" role="tablist" aria-label="Navegación principal">
        {TAB_ITEMS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={item.label}
              onClick={() => {
                if (!isActive) {
                  navigate(item.href);
                }
              }}
              className={`floating-tab-item ${isActive ? 'floating-tab-item--active' : ''}`}
            >
              <IonIcon icon={item.icon} className="floating-tab-item-icon" aria-hidden="true" />
              <span className="floating-tab-label" aria-hidden={isActive}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
