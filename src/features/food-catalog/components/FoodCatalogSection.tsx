import { IonIcon } from '@ionic/react';
import { nutritionOutline, searchOutline } from 'ionicons/icons';

import { EmptyNotice } from '../../../components/ui/EmptyNotice';
import { FilterPills, type FilterPillOption } from '../../../components/ui/FilterPills';
import { useFoodCatalog, type FoodGroupFilter } from '../hooks/useFoodCatalog';

import { FoodLedgerRow } from './FoodLedgerRow';
import { RecipeItem } from './RecipeItem';

const GROUP_OPTIONS: FilterPillOption<FoodGroupFilter>[] = [
  { value: 'Todos', label: 'Todos' },
  { value: 'Proteína', label: 'Proteína' },
  { value: 'Carbohidrato', label: 'Carbohidrato' },
  { value: 'Grasa saludable', label: 'Grasa' },
  { value: 'Vegetal', label: 'Vegetal' },
];

/** Food catalog section with pill search, Alimentos/Recetas switch, and floating cards. */
export const FoodCatalogSection: React.FC = () => {
  const { activeTab, setActiveTab, search, setSearch, groupFilter, setGroupFilter, filteredFoods, filteredRecipes } =
    useFoodCatalog();

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="surface-well flex flex-1 items-center gap-2 px-4 py-2.5">
          <IonIcon icon={searchOutline} className="text-base text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={activeTab === 'alimentos' ? 'Buscar alimento...' : 'Buscar receta...'}
            aria-label="Buscar en catálogo"
            className="w-full border-0 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted"
          />
        </div>

        <div className="inline-flex shrink-0 rounded-full bg-[#eef0f4] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('alimentos')}
            className={`tap-transparent cursor-pointer rounded-full border-0 px-3.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'alimentos'
                ? 'bg-white text-primary shadow-[0_2px_8px_rgba(15,23,42,0.08)]'
                : 'bg-transparent text-ink-muted'
            }`}
          >
            Alimentos
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('recetas')}
            className={`tap-transparent cursor-pointer rounded-full border-0 px-3.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'recetas'
                ? 'bg-white text-primary shadow-[0_2px_8px_rgba(15,23,42,0.08)]'
                : 'bg-transparent text-ink-muted'
            }`}
          >
            Recetas
          </button>
        </div>
      </div>

      {activeTab === 'alimentos' ? (
        <>
          <FilterPills value={groupFilter} options={GROUP_OPTIONS} onChange={setGroupFilter} />
          {filteredFoods.length > 0 ? (
            <div className="surface-card divide-y divide-hairline px-5">
              {filteredFoods.map((food) => (
                <FoodLedgerRow key={food.id} food={food} />
              ))}
            </div>
          ) : (
            <EmptyNotice
              icon={nutritionOutline}
              title="Sin alimentos"
              description="Prueba otro término o cambia el grupo."
            />
          )}
        </>
      ) : filteredRecipes.length > 0 ? (
        <div className="space-y-4">
          {filteredRecipes.map((recipe) => (
            <RecipeItem key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <EmptyNotice icon={nutritionOutline} title="Sin recetas" description="Busca por ingrediente o platillo." />
      )}
    </section>
  );
};
