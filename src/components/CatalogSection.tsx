import {useState} from 'react';
import {
  CATEGORIES,
  CategoryItem,
  buildWhatsAppUrl,
} from '../data/leporeData';
import {ResilientImage} from './ResilientImage';

interface CatalogSectionProps {
  onSelectCategory: (category: CategoryItem) => void;
}

type FilterKey = 'all' | 'mobiliario' | 'plateria' | 'arte';

const FILTER_TABS: {key: FilterKey; label: string}[] = [
  {key: 'all', label: 'Todas las Categorías'},
  {key: 'mobiliario', label: 'Mobiliario e Iluminación'},
  {key: 'plateria', label: 'Platería y Joyas'},
  {key: 'arte', label: 'Arte y Cerámicas'},
];

export function CatalogSection({onSelectCategory}: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.filterGroup === activeFilter);

  return (
    <section
      id="categorias"
      className="w-full bg-surface py-20 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-16 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
              Catálogo de Compra Permanente
            </span>
            <h2 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.015em] text-navy-deep mt-1">
              Artículos y Estilos que Compramos
            </h2>
          </div>

          <p className="text-[13px] leading-[20px] text-on-surface-variant max-w-md">
            Buscamos piezas aisladas o casas enteras. Hacemos tasaciones
            honestas basadas en autenticidad, conservación y procedencia
            histórica.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar categorías que compramos"
          className="flex flex-wrap items-center gap-2 border-b border-border-brass-subtle/70 pb-4"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isSelected
                    ? 'bg-navy-deep text-surface-ivory shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-cream hover:text-navy-deep'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCategories.map((item) => (
            <article
              key={item.id}
              className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border-brass-subtle/40 transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(item)}
                className="relative aspect-[4/3] bg-surface-container-low overflow-hidden w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-navy-deep/90 text-antique-gold-light text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-md">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 right-3 bg-surface-ivory/95 text-navy-deep text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    zoom_in
                  </span>
                  <span>Ver qué compramos</span>
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item)}
                    className="text-left cursor-pointer hover:text-secondary transition-colors"
                  >
                    <h3 className="font-serif text-[22px] leading-[30px] font-medium text-navy-deep">
                      {item.title}
                    </h3>
                  </button>
                  <p className="text-[13px] leading-[20px] text-on-surface-variant mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    className="flex-1 py-2.5 px-4 rounded-lg bg-surface-cream text-secondary hover:bg-secondary-container transition-colors text-center font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{item.ctaLabel}</span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_outward
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item)}
                    aria-label={`Ver detalles de ${item.title}`}
                    className="py-2.5 px-3 rounded-lg border border-border-brass-subtle bg-surface-container-lowest text-navy-deep hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      info
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
