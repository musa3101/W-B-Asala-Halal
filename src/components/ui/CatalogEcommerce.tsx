import * as React from 'react';
import { Mail, MessageCircle, SlidersHorizontal, X } from 'lucide-react';
import {
  FILTER_CATEGORIES,
  type MeatCategory,
  type MeatItem,
} from '../../data/catalog';
import { cn } from '../../lib/utils';
import { lockScroll, unlockScroll } from '../../lib/scrollLock';
import { goBackOr } from '../../lib/navMemory';
import { useI18n } from '../../i18n';
import ShimmerButton from './shimmer-button';
import HoverAnimationButton from './hover-animation-button';
import { TextRoll } from './text-roll';

type CategoryFilter = 'all' | MeatCategory;

interface Props {
  items: MeatItem[];
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  whatsappIntl: string;
}

interface ProductCardProps {
  product: MeatItem;
  displayTitle: string;
  index: number;
  onSelect: (item: MeatItem) => void;
}

function ProductCard({ product, displayTitle, index, onSelect }: ProductCardProps) {
  return (
    <article data-slot="product-card" className="group relative flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-start flex flex-col gap-2 w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-2xl active:scale-[0.985] transition-transform duration-150"
      >
        {/* Caja ligeramente vertical (4:4.5) sobre negro pizarra: prioriza la foto sin recortar ni distorsionar ni cortar el sello AH */}
        <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-hairline/70 bg-[#0d0b0a] shadow-[0_10px_28px_rgba(22,18,17,0.08)] flex items-center justify-center">
          <img
            src={product.image}
            srcSet={`${product.image.replace(/\.webp$/, '-450w.webp')} 450w, ${product.image} 900w`}
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 28vw"
            alt={displayTitle}
            width={900}
            height={900}
            loading={index < 4 ? 'eager' : 'lazy'}
            fetchPriority={index < 2 ? 'high' : 'auto'}
            decoding="async"
            className="w-full h-auto max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>

        {/* Nombre fino y contenido en DM Sans para dar prioridad total a la foto */}
        <div className="px-1 pt-0.5">
          <h3 className="font-sans text-[13px] sm:text-sm font-medium text-ink leading-snug group-hover:text-burgundy transition-colors line-clamp-2">
            {displayTitle}
          </h3>
        </div>
      </button>
    </article>
  );
}

export default function CatalogEcommerce({
  items,
  email,
  whatsappIntl,
}: Props) {
  const { t } = useI18n();
  const [category, setCategory] = React.useState<CategoryFilter>('all');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<MeatItem | null>(null);
  const filterRef = React.useRef<HTMLDivElement | null>(null);
  const modalRef = React.useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!filterOpen) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [filterOpen]);

  const results = React.useMemo(() => {
    if (category === 'all') return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const categoryCounts = React.useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: items.length,
      ternera: 0,
      adobados: 0,
      elaborados: 0,
      cordero: 0,
    };
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  // Cortes relacionados para el scroll continuo dentro de la ficha (primero misma familia, luego el resto)
  const moreCuts = React.useMemo(() => {
    if (!selected) return [];
    const sameCategory = items.filter(
      (it) => it.id !== selected.id && it.category === selected.category
    );
    const otherCategories = items.filter(
      (it) => it.id !== selected.id && it.category !== selected.category
    );
    return [...sameCategory, ...otherCategories];
  }, [items, selected]);

  // Bloqueo de scroll iOS-safe + trampa de foco + restauración de foco + cierre con Escape
  React.useEffect(() => {
    if (!selected) return;

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    lockScroll();

    const focusFirst = requestAnimationFrame(() => {
      const container = modalRef.current;
      if (!container) return;
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      ).filter((el) => el.getClientRects().length > 0);
      (focusable[0] ?? container).focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelected(null);
        return;
      }
      if (e.key !== 'Tab' || !modalRef.current) return;
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      ).filter((el) => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modalRef.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !modalRef.current.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusFirst);
      unlockScroll();
      document.removeEventListener('keydown', onKeyDown);
      if (lastFocusedRef.current && document.contains(lastFocusedRef.current)) {
        lastFocusedRef.current.focus();
      }
    };
  }, [selected]);

  const buildWhatsappHref = (item: MeatItem) => {
    const itemName = t.catalog.items[item.id]?.subtitle ?? item.inventoryName;
    const text = encodeURIComponent(
      `${t.catalog.whatsappGreeting} ${itemName} (Ref. ${item.sku}).`
    );
    return `https://wa.me/${whatsappIntl}?text=${text}`;
  };

  const handleSelectInsideModal = (item: MeatItem) => {
    setSelected(item);
    modalRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryLabel =
    category === 'all' ? t.catalog.allShort : t.catalog.categoryLabels[category];

  return (
    <section data-slot="category-page" data-zone="catalog-page" className="bg-paper pt-5 pb-14 sm:py-10 md:py-14">
      <div className="site-rail flex flex-col gap-5 sm:gap-8">
        {/* Cabecera negra compacta: cede protagonismo inmediato a las fotos */}
        <div ref={filterRef} data-zone="catalog-header" className="flex flex-col gap-3">
          <div
            data-slot="category-header"
            className="flex items-start justify-between gap-3"
          >
            <div className="flex max-w-xl flex-col gap-1.5">
              <h1 className="font-serif font-semibold text-2xl leading-[1.08] tracking-[-0.02em] sm:text-3xl lg:text-4xl text-ink text-balance">
                <TextRoll inView={false}>{t.catalog.titlePrefix}</TextRoll>{' '}
                <span className="text-burgundy">
                  <TextRoll inView={false}>{t.catalog.titleAccent}</TextRoll>
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm text-ink-muted max-w-[44ch] leading-relaxed">
                {t.catalog.subtitle}
              </p>
            </div>

            {/* Icono de filtro en rojo vivo (siempre visible sobre oscuro, cerrado o abierto) */}
            <div className="shrink-0 lg:hidden">
              <button
                type="button"
                onClick={() => setFilterOpen((prev) => !prev)}
                aria-label={t.catalog.filterAria}
                aria-expanded={filterOpen}
                aria-controls="mobile-category-panel"
                className={cn(
                  'relative size-11 rounded-full border flex items-center justify-center transition-[background-color,border-color,color,transform] duration-150 cursor-pointer active:scale-95 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05260]',
                  filterOpen || category !== 'all'
                    ? 'border-[#E05260] bg-[#6D0E18]/25 text-[#F06875]'
                    : 'border-[#E05260]/65 bg-transparent text-[#E05260] hover:border-[#E05260] hover:bg-[#6D0E18]/15'
                )}
              >
                <SlidersHorizontal className="size-4" />
                {category !== 'all' && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 size-1.5 rounded-full bg-[#F06875]"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Línea discreta si hay filtro activo con el panel cerrado */}
          {!filterOpen && category !== 'all' && (
            <div className="lg:hidden flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs">
              <span className="text-[#F5EDE2]/80 font-medium">
                {activeCategoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setCategory('all')}
                className="inline-flex items-center gap-1 text-[#E05260] hover:text-[#F5EDE2] font-medium py-1 px-1.5 -me-1.5 cursor-pointer touch-manipulation"
              >
                <span>{t.catalog.clearFilter}</span>
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Índice editorial limpio (cero píldoras): líneas finas + nombre + conteo */}
          {filterOpen && (
            <nav
              id="mobile-category-panel"
              aria-label={t.catalog.categoriesHeading}
              className="lg:hidden border-t border-white/12 pt-1 divide-y divide-white/10"
            >
              {[
                { value: 'all' as CategoryFilter, label: t.catalog.allShort },
                ...FILTER_CATEGORIES.map((c) => ({
                  value: c.value as CategoryFilter,
                  label: t.catalog.categoryLabels[c.value],
                })),
              ].map((opt) => {
                const active = category === opt.value;
                const count = String(categoryCounts[opt.value] ?? 0).padStart(2, '0');
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-current={active ? 'true' : undefined}
                    onClick={() => {
                      setCategory(opt.value);
                      setFilterOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-3 min-h-[44px] py-2.5 text-start text-sm transition-colors cursor-pointer touch-manipulation',
                      active
                        ? 'text-[#F5EDE2] font-semibold'
                        : 'text-[#F5EDE2]/70 hover:text-[#F5EDE2]'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-3.5 w-[2.5px] rounded-full transition-colors',
                          active ? 'bg-[#E05260]' : 'bg-transparent'
                        )}
                      />
                      <span>{opt.label}</span>
                    </span>
                    <span
                      className={cn(
                        'font-sans text-xs tabular-nums',
                        active ? 'text-[#D8AB67]' : 'text-[#F5EDE2]/45'
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Layout: Sidebar minimalista en desktop + Galería protagonista */}
        <div className="grid gap-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12">
          {/* Sidebar de categorías (solo Desktop) */}
          <aside
            data-slot="category-filters"
            aria-label={t.catalog.categoriesHeading}
            className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
          >
            <div className="border-b border-hairline pb-3 mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                {t.catalog.categoriesHeading}
              </span>
            </div>
            <nav className="flex flex-col gap-1" aria-label={t.catalog.filterAria}>
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-current={category === 'all' ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between min-h-[40px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer text-start',
                  category === 'all'
                    ? 'bg-ink text-paper font-medium'
                    : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                )}
              >
                <span>{t.catalog.allShort}</span>
                <span className="text-xs opacity-60 tabular-nums">{String(categoryCounts.all).padStart(2, '0')}</span>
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
                      'flex items-center justify-between min-h-[40px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer text-start',
                      active
                        ? 'bg-ink text-paper font-medium'
                        : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                    )}
                  >
                    <span>{t.catalog.categoryLabels[cat.value]}</span>
                    <span className="text-xs opacity-60 tabular-nums">{String(categoryCounts[cat.value] ?? 0).padStart(2, '0')}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Columna de resultados */}
          <div data-slot="category-results" className="flex min-w-0 flex-col gap-5 sm:gap-6">
            <h2 className="sr-only">{t.catalog.categoriesHeading}</h2>
            {/* Galería de productos: 2 cols limpias en móvil y tablet, 3 cols desktop */}
            <div
              data-slot="product-grid"
              className="grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3"
            >
              {results.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  displayTitle={t.catalog.items[product.id]?.subtitle ?? product.subtitle}
                  index={index}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA final sencillo: WhatsApp + Email */}
        <div data-zone="catalog-cta" className="mt-6 sm:mt-10 rounded-2xl bg-[#141110] text-paper px-6 py-8 sm:px-10 sm:py-11 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 text-center lg:text-start">
          <div className="flex flex-col items-center lg:items-start gap-2 max-w-lg">
            <h2 className="t-h3 text-paper">
              <TextRoll>{t.catalog.ctaTitle}</TextRoll>
            </h2>
            <p className="t-body text-paper/75">
              {t.catalog.ctaSubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
            <HoverAnimationButton
              href={`https://wa.me/${whatsappIntl}?text=${encodeURIComponent(t.catalog.ctaWhatsappMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              showArrow={false}
              icon={<MessageCircle className="size-4" />}
              text={t.catalog.ctaWhatsapp}
              className="w-full sm:w-auto !bg-burgundy !border-[#B91C2C]"
            />
            <HoverAnimationButton
              href={`mailto:${email}?subject=${encodeURIComponent(t.catalog.ctaEmailSubject)}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              showArrow={false}
              icon={<Mail className="size-4" />}
              text={t.catalog.ctaEmail}
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        {/* Minibotón centrado al final (44px táctil): vuelve a 02 · Nuestros productos */}
        <div className="pt-2 flex justify-center">
          <a
            href="/#productos"
            onClick={(e) => {
              e.preventDefault();
              goBackOr('/#productos');
            }}
            className="inline-flex w-fit items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full border border-ink/25 bg-paper text-ink text-xs font-semibold uppercase tracking-[0.14em] hover:border-ink hover:bg-ink hover:text-paper active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 touch-manipulation"
          >
            <span aria-hidden="true" className="rtl:rotate-180">←</span>
            <span>{t.hospitality.form.back}</span>
          </a>
        </div>
      </div>

      {/* FICHA DE DETALLE: PRODUCTO ARRIBA + EXPLORACIÓN CONTINUA DE MÁS CORTES ABAJO */}
      {selected && (
        <div
          data-zone="catalog-modal-backdrop"
          className="fixed inset-0 z-80 bg-paper sm:bg-ink/70 sm:backdrop-blur-xs flex sm:items-center sm:justify-center sm:p-5 md:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-meat-title"
        >
          <div
            ref={modalRef}
            data-zone="catalog-modal"
            tabIndex={-1}
            className="w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] sm:max-w-3xl bg-paper text-ink sm:rounded-2xl sm:shadow-2xl overflow-y-auto overscroll-contain flex flex-col focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Bloque superior del corte seleccionado */}
            <div className="flex flex-col sm:grid sm:grid-cols-2 shrink-0">
              <div className="relative aspect-square w-full bg-[#0d0b0a] shrink-0">
                <img
                  src={selected.image}
                  alt={t.catalog.items[selected.id]?.subtitle ?? selected.inventoryName}
                  width={900}
                  height={900}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={t.catalog.closeDetail}
                  className="sm:hidden absolute top-[calc(0.75rem+env(safe-area-inset-top))] right-4 z-20 size-11 rounded-full bg-[#161211]/85 backdrop-blur-sm text-white border border-white/20 flex items-center justify-center shadow-md active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                      {t.catalog.items[selected.id]?.categoryLabel ?? selected.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label={t.catalog.closeDetail}
                      className="hidden sm:flex size-10 -mt-1.5 -mr-1.5 items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-paper-alt active:scale-95 transition-[background-color,color,transform] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    >
                      <X className="size-5" />
                    </button>
                  </div>

                  <h3
                    id="modal-meat-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-[1.1]"
                  >
                    {t.catalog.items[selected.id]?.subtitle ?? selected.subtitle}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-ink/80 leading-relaxed pt-0.5">
                    {t.catalog.items[selected.id]?.description ?? selected.description}
                  </p>
                </div>

                <ShimmerButton
                  href={buildWhatsappHref(selected)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="burgundy"
                  text={t.catalog.consultWhatsapp}
                  icon={<MessageCircle className="size-4" />}
                  className="w-full"
                />
              </div>
            </div>

            {/* Exploración continua: más cortes debajo para seguir viendo sin cerrar */}
            <div className="border-t border-hairline px-5 pt-6 pb-[calc(2.25rem+env(safe-area-inset-bottom))] sm:px-7 sm:py-7 bg-[#EDE3D3]/60">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {t.catalog.moreCuts}
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-4 sm:gap-y-5">
                {moreCuts.map((item) => {
                  const title = t.catalog.items[item.id]?.subtitle ?? item.subtitle;
                  return (
                    <button
                      key={`more-${item.id}`}
                      type="button"
                      onClick={() => handleSelectInsideModal(item)}
                      className="group text-start flex flex-col gap-1.5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy active:scale-[0.98] transition-transform duration-150"
                    >
                      <div className="aspect-[4/4.5] w-full overflow-hidden rounded-xl border border-hairline bg-[#0d0b0a] flex items-center justify-center">
                        <img
                          src={item.image.replace(/\.webp$/, '-450w.webp')}
                          alt={title}
                          width={450}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto max-h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="font-sans text-xs font-medium text-ink group-hover:text-burgundy transition-colors leading-snug line-clamp-2 px-0.5">
                        {title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Botón «Volver atrás» al final para cerrar y volver al punto exacto del catálogo */}
              <div className="pt-8 flex justify-center">
                <HoverAnimationButton
                  type="button"
                  onClick={() => setSelected(null)}
                  variant="light"
                  text={t.hospitality.form.back}
                  className="!min-h-[38px] !px-5 !py-2 !text-[11px] sm:!min-h-[44px] sm:!px-7 sm:!py-2.5 sm:!text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
