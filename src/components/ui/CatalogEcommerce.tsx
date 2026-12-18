import * as React from 'react';
import { Check, Mail, MessageCircle, SlidersHorizontal, X } from 'lucide-react';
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
        className="text-start flex flex-col gap-3 w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-2xl"
      >
        {/* Foto 1:1 protagonista y limpia; conserva el isotipo AH intacto */}
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-hairline/70 bg-[#0d0b0a] shadow-[0_10px_28px_rgba(22,18,17,0.08)]">
          <img
            src={product.image}
            srcSet={`${product.image.replace(/\.webp$/, '-450w.webp')} 450w, ${product.image} 900w`}
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 28vw"
            alt={displayTitle}
            width={900}
            height={900}
            loading={index < 3 ? 'eager' : 'lazy'}
            fetchPriority={index < 2 ? 'high' : 'auto'}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>

        {/* Solo el nombre limpio del corte bajo la foto */}
        <div className="flex items-center justify-between gap-2 px-1">
          <h3 className="t-h4 text-ink group-hover:text-burgundy transition-colors">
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

  return (
    <section data-slot="category-page" className="bg-paper pt-8 pb-14 sm:py-14 md:py-16">
      <div className="site-rail flex flex-col gap-6 sm:gap-10">
        {/* Cabecera limpia: título y subtítulo + icono de filtro táctil 44px en móvil */}
        <div ref={filterRef} className="flex flex-col gap-4">
          <div
            data-slot="category-header"
            className="flex items-start justify-between gap-4"
          >
            <div className="flex max-w-xl flex-col gap-2.5 sm:gap-3">
              <h1 className="t-h1 text-ink">
                <TextRoll inView={false}>{t.catalog.titlePrefix}</TextRoll>{' '}
                <span className="text-burgundy">
                  <TextRoll inView={false}>{t.catalog.titleAccent}</TextRoll>
                </span>
              </h1>

              <p className="t-lead text-ink-muted max-w-[44ch]">
                {t.catalog.subtitle}
              </p>
            </div>

            {/* Icono de filtro minimalista en esquina derecha (44px táctil) */}
            <div className="shrink-0 pt-1 lg:hidden">
              <button
                type="button"
                onClick={() => setFilterOpen((prev) => !prev)}
                aria-label={t.catalog.filterAria}
                aria-expanded={filterOpen}
                aria-controls="mobile-category-panel"
                className={cn(
                  'relative size-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer active:scale-95 touch-manipulation',
                  filterOpen || category !== 'all'
                    ? 'border-burgundy bg-burgundy/5 text-burgundy'
                    : 'border-hairline bg-white/90 text-ink hover:border-ink/40'
                )}
              >
                <SlidersHorizontal className="size-4" />
                {category !== 'all' && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 size-1.5 rounded-full bg-burgundy"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Bandeja editorial compacta de chips (mínima altura para dar prioridad a las fotos) */}
          {filterOpen && (
            <div
              id="mobile-category-panel"
              role="menu"
              aria-label={t.catalog.categoriesHeading}
              className="lg:hidden border-y border-hairline/90 py-3 flex flex-wrap items-center gap-2"
            >
              {[
                { value: 'all' as CategoryFilter, label: t.catalog.allShort },
                ...FILTER_CATEGORIES.map((c) => ({
                  value: c.value as CategoryFilter,
                  label: t.catalog.categoryLabels[c.value],
                })),
              ].map((opt) => {
                const active = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setCategory(opt.value);
                      setFilterOpen(false);
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer active:scale-[0.97] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy',
                      active
                        ? 'bg-ink text-paper border border-burgundy font-medium shadow-[0_2px_8px_rgba(22,18,17,0.16)]'
                        : 'bg-paper-alt/70 text-ink/85 border border-burgundy/55 hover:border-burgundy hover:text-ink'
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-burgundy shrink-0"
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Layout: Sidebar minimalista en desktop + Galería protagonista */}
        <div className="grid gap-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12">
          {/* Sidebar de categorías (solo Desktop, sin conteos) */}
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
                  'flex items-center min-h-[40px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer text-start',
                  category === 'all'
                    ? 'bg-ink text-paper font-medium'
                    : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                )}
              >
                {t.catalog.allShort}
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
                      'flex items-center min-h-[40px] px-3 -mx-3 rounded-lg text-sm transition-colors cursor-pointer text-start',
                      active
                        ? 'bg-ink text-paper font-medium'
                        : 'text-ink/80 hover:bg-paper-alt/80 hover:text-ink'
                    )}
                  >
                    {t.catalog.categoryLabels[cat.value]}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Columna de resultados */}
          <div data-slot="category-results" className="flex min-w-0 flex-col gap-5 sm:gap-6">
            <h2 className="sr-only">{t.catalog.categoriesHeading}</h2>
            {/* Galería de productos: 2 cols limpias en móvil, 2 cols tablet, 3 cols desktop */}
            <div
              data-slot="product-grid"
              className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3"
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
        <div className="mt-8 sm:mt-12 rounded-2xl bg-[#141110] text-paper px-6 py-9 sm:px-10 sm:py-11 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 text-center lg:text-start">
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

      {/* VISTA DE DETALLE: PANTALLA COMPLETA EN MÓVIL + MODAL CENTRADO EN ESCRITORIO (z-80 sobre header) */}
      {selected && (
        <div
          className="fixed inset-0 z-80 bg-paper sm:bg-ink/70 sm:backdrop-blur-xs flex sm:items-center sm:justify-center sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-meat-title"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] sm:max-w-2xl bg-paper text-ink sm:rounded-2xl sm:shadow-2xl overflow-y-auto overscroll-contain flex flex-col sm:grid sm:grid-cols-2 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Foto 1:1 completa a pantalla completa arriba en móvil + botón X */}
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
                className="sm:hidden fixed top-[calc(0.75rem+env(safe-area-inset-top))] right-4 z-10 size-11 rounded-full bg-[#161211]/80 backdrop-blur-sm text-white border border-white/15 flex items-center justify-center shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Contenido limpio: categoría, título, descripción y botón único de WhatsApp */}
            <div className="flex-1 p-6 sm:p-8 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {t.catalog.items[selected.id]?.categoryLabel ?? selected.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label={t.catalog.closeDetail}
                    className="hidden sm:flex size-11 -mt-2 -mr-2 items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-paper-alt active:scale-95 transition-[background-color,color,transform] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <h3
                  id="modal-meat-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-[1.08]"
                >
                  {t.catalog.items[selected.id]?.subtitle ?? selected.subtitle}
                </h3>

                <p className="text-sm sm:text-base text-ink/80 leading-relaxed pt-1">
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
        </div>
      )}
    </section>
  );
}
