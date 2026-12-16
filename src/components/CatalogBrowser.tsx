import { useMemo, useState } from 'react';
import { Search, X, Phone } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  type MeatCategory,
  type MeatItem,
} from '../data/catalog';
import { cn } from '../lib/utils';

interface Props {
  items: MeatItem[];
  phoneDisplay: string;
  phoneHref: string;
}

export default function CatalogBrowser({ items, phoneDisplay, phoneHref }: Props) {
  const [category, setCategory] = useState<'all' | MeatCategory>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MeatItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  return (
    <div className="flex flex-col gap-8">
      {/* Barra de búsqueda + filtros por categoría */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:max-w-sm">
          <Search className="size-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar corte o especialidad..."
            aria-label="Buscar en el catálogo"
            className="w-full min-h-[46px] pl-11 pr-4 bg-white border border-hairline text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ink transition-colors"
          />
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filtrar por categoría"
        >
          {CATALOG_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'px-4 py-2.5 min-h-[42px] text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 cursor-pointer shrink-0',
                  active
                    ? 'bg-ink text-paper'
                    : 'bg-white border border-hairline text-ink/80 hover:border-burgundy hover:text-burgundy'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contador de resultados */}
      <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
        {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'} disponibles en mostrador
      </p>

      {/* Grid estilo e-commerce limpio (2 cols móvil, 3 tablet, 4 desktop) */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group text-left bg-white border border-hairline overflow-hidden flex flex-col hover:border-burgundy/50 active:scale-[0.99] transition-[border-color,transform] duration-200 cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-ink">
                <img
                  src={item.image}
                  alt={`${item.title} ${item.subtitle}`}
                  width="400"
                  height="500"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {item.categoryLabel}
                  </span>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink leading-tight group-hover:text-burgundy transition-colors">
                    {item.subtitle}
                  </h2>
                  <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/70 pt-2 border-t border-hairline">
                  Ver detalle →
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center hairline-t hairline-b flex flex-col items-center gap-3">
          <p className="font-serif text-2xl text-ink">No encontramos ese corte</p>
          <p className="text-sm text-ink-muted">
            Prueba con otra búsqueda o llámanos al {phoneDisplay} para consultar disponibilidad.
          </p>
        </div>
      )}

      {/* Modal de detalle informativo (sin compra) */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-meat-title"
        >
          <div
            className="w-full sm:max-w-2xl bg-paper text-ink overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2 max-h-[90dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] sm:aspect-auto bg-ink">
              <img
                src={selected.image}
                alt={`${selected.title} ${selected.subtitle}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {selected.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar detalle"
                    className="size-9 -mt-2 -mr-2 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <h3
                  id="modal-meat-title"
                  className="font-serif text-3xl font-semibold text-ink leading-tight"
                >
                  {selected.title} · {selected.subtitle}
                </h3>

                <p className="text-sm text-ink/80 leading-relaxed">
                  {selected.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selected.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 bg-paper-alt text-ink/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 hairline-t flex flex-col gap-2">
                <p className="text-xs text-ink-muted">
                  Disponible en mostrador en Palma de Mallorca. Consúltanos para encargos:
                </p>
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-burgundy text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-burgundy-dark transition-colors"
                >
                  <Phone className="size-3.5" />
                  <span>Llamar · {phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
