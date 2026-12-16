import * as React from 'react';
import { ChevronDown, MessageCircle, Phone, X } from 'lucide-react';
import {
  FILTER_CATEGORIES,
  type MeatCategory,
  type MeatItem,
} from '../../data/catalog';
import { cn } from '../../lib/utils';

type CategoryFilter = 'all' | MeatCategory;

interface Props {
  items: MeatItem[];
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappIntl: string;
}

interface ProductCardProps {
  product: MeatItem;
  index: number;
  onSelect: (item: MeatItem) => void;
}

function ProductCard({ product, index, onSelect }: ProductCardProps) {
  return (
    <article data-slot="product-card" className="group relative flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-left flex flex-col gap-2.5 sm:gap-3 w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-xl"
      >
        {/* Foto 1:1 limpia sin píldoras ni texto encima; conserva el isotipo AH intacto */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-hairline bg-[#0d0b0a] shadow-[0_4px_18px_rgba(22,18,17,0.06)]">
          <img
            src={product.image}
            alt={product.inventoryName}
            width={900}
            height={900}
            loading={index < 4 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
          />
        </div>

        {/* Texto limpio bajo la foto (sin SKU a primera vista) */}
        <div className="flex flex-col gap-0.5 px-0.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-gold truncate">
            {product.categoryLabel}
          </span>
          <h3 className="font-serif text-[1.08rem] sm:text-xl font-semibold text-ink leading-[1.15] text-pretty group-hover:text-burgundy transition-colors">
            {product.subtitle}
          </h3>
          <p className="text-xs text-ink-muted line-clamp-1 leading-snug">
            {product.inventoryName}
          </p>
        </div>
      </button>
    </article>
  );
}

export default function CatalogEcommerce({
  items,
  city,
  phoneDisplay,
  phoneHref,
  whatsappIntl,
}: Props) {
  const [category, setCategory] = React.useState<CategoryFilter>('all');
  const [selected, setSelected] = React.useState<MeatItem | null>(null);

  const categoryCounts = React.useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: items.length,
      ternera: 0,
      adobados: 0,
      elaborados: 0,
      cordero: 0,
    };
    for (const item of items) {
      counts[item.category] += 1;
    }
    return counts;
  }, [items]);

  const results = React.useMemo(() => {
    if (category === 'all') return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const resultLabel = `${results.length} ${results.length === 1 ? 'corte' : 'cortes'}`;

  // Bloqueo de scroll + cierre con Escape al abrir la ficha de detalle
  React.useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const buildWhatsappHref = (item: MeatItem) => {
    const text = encodeURIComponent(
      `Hola Asalam Halal, quería consultar disponibilidad en mostrador de ${item.inventoryName} (Ref. ${item.sku}).`
    );
    return `https://wa.me/${whatsappIntl}?text=${text}`;
  };

  return (
    <section data-slot="category-page" className="bg-paper py-8 sm:py-14 md:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-10 px-4 sm:px-8">
        {/* Cabecera editorial limpia */}
        <div data-slot="category-header" className="flex max-w-2xl flex-col gap-2.5 sm:gap-3.5">
          <div className="flex items-center gap-x-2.5 gap-y-0.5 flex-wrap">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted hover:text-burgundy transition-colors min-h-[36px]"
            >
              <span aria-hidden="true">←</span>
              <span>Inicio</span>
            </a>
            <span className="hidden min-[360px]:inline text-ink/20" aria-hidden="true">
              /
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Catálogo · {city}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-ink leading-[1.06] tracking-[-0.02em] text-balance">
            Nuestros cortes y <span className="text-burgundy">selección halal</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-[56ch]">
            Cortes frescos preparados cada día en mostrador. Explora nuestras especialidades
            halal para particulares, familias y hostelería.
          </p>
        </div>

        {/* Layout: Sidebar minimalista en desktop + Grid 2/3 cols */}
        <div className="grid gap-8 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-12">
          {/* Sidebar de categorías (solo Desktop) */}
          <aside
            data-slot="category-filters"
            aria-label="Categorías del catálogo"
            className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
          >
            <div className="border-b border-hairline pb-3 mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Categorías
              </span>
            </div>
            <nav className="flex flex-col gap-1" aria-label="Filtrar por categoría">
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-current={category === 'all' ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between min-h-[42px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer',
                  category === 'all'
                    ? 'bg-ink text-paper font-medium'
                    : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                )}
              >
                <span>Todas las categorías</span>
                <span
                  className={cn(
                    'text-xs tabular-nums',
                    category === 'all' ? 'text-paper/75' : 'text-ink-muted'
                  )}
                >
                  {categoryCounts.all}
                </span>
              </button>

              {FILTER_CATEGORIES.map((cat) => {
                const active = category === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setCategory(cat.value)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'flex items-center justify-between min-h-[42px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer',
                      active
                        ? 'bg-ink text-paper font-medium'
                        : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        'text-xs tabular-nums',
                        active ? 'text-paper/75' : 'text-ink-muted'
                      )}
                    >
                      {categoryCounts[cat.value]}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Columna de resultados */}
          <div data-slot="category-results" className="flex min-w-0 flex-col gap-5 sm:gap-6">
            {/* Barra superior limpia: selector único de categorías en móvil + contador */}
            <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
              <div className="relative flex-1 sm:max-w-xs lg:hidden">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryFilter)}
                  aria-label="Filtrar por categoría"
                  className="w-full appearance-none min-h-[44px] pl-3.5 pr-10 rounded-lg bg-white border border-hairline text-[16px] sm:text-sm font-medium text-ink focus:outline-none focus:border-burgundy transition-colors cursor-pointer"
                >
                  <option value="all">Todas las categorías ({categoryCounts.all})</option>
                  {FILTER_CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label} ({categoryCounts[cat.value]})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 text-ink-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>

              <p
                aria-live="polite"
                className="text-sm tabular-nums text-ink-muted font-medium shrink-0"
              >
                {resultLabel}
              </p>
            </div>

            {/* Grid de productos (2 cols móvil, 3 cols tablet/desktop) */}
            <div
              data-slot="product-grid"
              className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8"
            >
              {results.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* VISTA DE DETALLE: PANTALLA COMPLETA EN MÓVIL + MODAL CENTRADO EN ESCRITORIO */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-paper sm:bg-ink/70 sm:backdrop-blur-xs flex sm:items-center sm:justify-center sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-meat-title"
        >
          <div
            className="w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] sm:max-w-2xl bg-paper text-ink sm:rounded-2xl sm:shadow-2xl overflow-y-auto overscroll-contain flex flex-col sm:grid sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Foto 1:1 completa a pantalla completa arriba en móvil + botón X */}
            <div className="relative aspect-square w-full bg-[#0d0b0a] shrink-0">
              <img
                src={selected.image}
                alt={selected.inventoryName}
                width={900}
                height={900}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar detalle"
                className="sm:hidden fixed top-[calc(0.75rem+env(safe-area-inset-top))] right-4 z-10 size-11 rounded-full bg-[#161211]/80 backdrop-blur-sm text-white border border-white/15 flex items-center justify-center shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Contenido y botones con espacio cómodo para Safari en iPhone */}
            <div className="flex-1 p-5 sm:p-7 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {selected.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar detalle"
                    className="hidden sm:flex size-10 -mt-2 -mr-2 items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-paper-alt cursor-pointer"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <h3
                    id="modal-meat-title"
                    className="font-serif text-3xl font-semibold text-ink leading-[1.08]"
                  >
                    {selected.subtitle}
                  </h3>
                  <p className="text-xs font-medium text-ink-muted">
                    {selected.inventoryName}
                  </p>
                </div>

                <p className="text-sm text-ink/85 leading-relaxed">
                  {selected.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selected.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-paper-alt text-ink/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-[11px] text-ink-muted/75 tabular-nums pt-1">
                  Referencia: {selected.sku}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col gap-2.5">
                <p className="text-xs text-ink-muted">
                  Disponible en mostrador en {city}. Consúltanos para encargos:
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-lg bg-burgundy text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-burgundy-dark active:scale-[0.98] transition-[background-color,transform]"
                  >
                    <Phone className="size-4" />
                    <span>Llamar · {phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsappHref(selected)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg border border-hairline bg-white text-ink text-xs font-semibold uppercase tracking-[0.14em] hover:border-ink active:scale-[0.98] transition-[border-color,transform]"
                  >
                    <MessageCircle className="size-4 text-burgundy" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
