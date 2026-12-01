import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { SectionShell } from '../components/ui/SectionShell';
import { SectionSlideView, type SlideDirection } from '../components/ui/SectionSlideView';
import { UnderlineTabs, type UnderlineTabOption } from '../components/ui/UnderlineTabs';
import { FoodCatalogSection } from '../features/food-catalog/components/FoodCatalogSection';
import { MealPlansSection } from '../features/meal-plans/components/MealPlansSection';

type NutritionSectionTab = 'planes' | 'catalogo';

const SECTION_ORDER: Record<NutritionSectionTab, number> = {
  planes: 0,
  catalogo: 1,
};

const SECTION_OPTIONS: UnderlineTabOption<NutritionSectionTab>[] = [
  { value: 'planes', label: 'Planes' },
  { value: 'catalogo', label: 'Catálogo' },
];

function parseSection(raw: string | null): NutritionSectionTab {
  if (raw === 'catalogo') {
    return 'catalogo';
  }
  return 'planes';
}

/** Nutrition hub page with primary top band, pure-white curved sheet, and sliding sub-views. */
export const NutritionHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('none');
  const activeSection = parseSection(searchParams.get('section'));

  const handleSectionChange = (next: NutritionSectionTab) => {
    if (next === activeSection) {
      return;
    }
    setSlideDirection(SECTION_ORDER[next] > SECTION_ORDER[activeSection] ? 'right' : 'left');
    setSearchParams({ section: next }, { replace: true });
  };

  return (
    <SectionShell tabIndex={2} title="Planes y catálogo" subtitle="Dietas, porciones y recetas">
      <UnderlineTabs value={activeSection} options={SECTION_OPTIONS} onChange={handleSectionChange} />
      <SectionSlideView activeKey={activeSection} direction={slideDirection}>
        {activeSection === 'planes' ? <MealPlansSection /> : null}
        {activeSection === 'catalogo' ? <FoodCatalogSection /> : null}
      </SectionSlideView>
    </SectionShell>
  );
};
