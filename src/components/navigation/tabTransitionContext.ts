import { createContext, useContext } from 'react';

import type { SlideDirection } from '../ui/SectionSlideView';

export const TabTransitionContext = createContext<SlideDirection>('none');

/** Returns the horizontal slide direction for top-level tab navigation. */
export function useTabSlideDirection(): SlideDirection {
  return useContext(TabTransitionContext);
}
