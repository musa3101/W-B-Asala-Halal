import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../i18n';
import {
  BEYOND_MEAT_CATEGORIES,
  BEYOND_MEAT_COPY,
  type BeyondMeatCategoryId,
  type BeyondMeatCategoryMeta,
} from '../../data/beyondMeat';
import { goBackOr } from '../../lib/navMemory';
import ShimmerButton from './shimmer-button';

interface Props {
  addressShort: string;
  mapsUrl: string;
}

function CategoryIcon({ id }: { id: BeyondMeatCategoryId }) {
  const cls =
    'size-4 shrink-0 text-burgundy group-hover:text-[#1DB95C] transition-colors duration-200';

  switch (id) {
    case 'panaderia':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M4 13c0-4.2 3.6-7 8-7s8 2.8 8 7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" />
          <path d="M9.5 6.8 11 10.5M14.5 6.8 13 10.5" />
        </svg>
      );
    case 'dulces':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z" />
          <path d="M12 8.2 15.8 12 12 15.8 8.2 12 12 8.2Z" />
        </svg>
      );
    case 'despensa':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M19 5c-6.5.5-11.5 4.8-13 11.5" />
          <path d="M19 5c-.5 6.5-4.8 11.5-11.5 13C6.8 13.5 10.5 7.5 19 5Z" />
          <path d="M5 19c1-1 2.2-1.8 3.5-2.3" />
        </svg>
      );
    case 'menaje':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M10.5 4.5h3v2.2L19 15H5l5.5-8.3V4.5Z" />
          <path d="M3.5 15h17l-1.5 3.8a1.5 1.5 0 0 1-1.4.9H6.4a1.5 1.5 0 0 1-1.4-.9L3.5 15Z" />
        </svg>
      );
    case 'charcuteria':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="6.2" />
          <circle cx="9.2" cy="11.2" r="1.15" />
          <circle cx="14.6" cy="10.4" r="1" />
          <circle cx="13.2" cy="14" r="1.1" />
        </svg>
      );
  }
}

export default function BeyondMeatGallery({ addressShort, mapsUrl }: Props) {
  const { locale } = useI18n();
  const copy = BEYOND_MEAT_COPY[locale] ?? BEYOND_MEAT_COPY.es;

  const [cat01, cat02, cat03, cat04, cat05] = BEYOND_MEAT_CATEGORIES as readonly [
    BeyondMeatCategoryMeta,
    BeyondMeatCategoryMeta,
    BeyondMeatCategoryMeta,
    BeyondMeatCategoryMeta,
    BeyondMeatCategoryMeta,
  ];

  const c01 = copy.categories[cat01.id];
  const c02 = copy.categories[cat02.id];
  const c03 = copy.categories[cat03.id];
  const c04 = copy.categories[cat04.id];
  const c05 = copy.categories[cat05.id];

  return (
    <article data-zone="beyond-page" className="bg-paper text-ink">
      <div className="site-rail pt-8 pb-8 sm:pt-14 sm:pb-10">
        {/* Cabecera editorial limpia (sin números; barra con iconos solo en tablet y ordenador) */}
        <header className="flex flex-col gap-3 sm:gap-4 pb-6 md:pb-8 border-b border-hairline md:border-b-0">
          <h1 className="t-h1 text-ink">
            {copy.page.titlePrefix}{' '}
            <span className="text-burgundy">{copy.page.titleAccent}</span>
          </h1>

          <p className="t-lead text-ink-muted max-w-[56ch]">
            {copy.page.intro}
          </p>

          {/* Barra editorial con iconos minimalistas (solo Tablet y Ordenador, cero números) */}
          <nav
            aria-label={copy.page.indexAria}
            className="hidden md:flex flex-wrap items-center gap-2 lg:gap-2.5 border-y border-hairline py-3.5 mt-3"
          >
            {BEYOND_MEAT_CATEGORIES.map((cat) => {
              const catCopy = copy.categories[cat.id];
              return (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="group inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-full border border-ink/15 bg-paper-alt/60 text-[13px] font-medium text-ink hover:bg-[#141110] hover:text-paper hover:border-[#141110] active:scale-[0.98] transition-[background-color,color,border-color,transform] duration-200 touch-manipulation"
                >
                  <CategoryIcon id={cat.id} />
                  <span className="lg:hidden">{catCopy.shortNav}</span>
                  <span className="hidden lg:inline">{catCopy.title}</span>
                </a>
              );
            })}
          </nav>
        </header>

        {/* ACTO I — Panadería (Apertura protagonista) */}
        <section
          id={`cat-${cat01.id}`}
          aria-labelledby={`heading-${cat01.id}`}
          className="scroll-mt-24 py-7 sm:py-10 lg:py-11 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 md:gap-9 lg:gap-12 items-center"
        >
          <div className="sm:col-span-6 md:col-span-7">
            <div className="group rounded-2xl overflow-hidden border-[1.5px] sm:border-2 border-[#0d0b0a] bg-paper-alt shadow-[0_16px_40px_rgba(13,11,10,0.12)] aspect-[16/11] sm:aspect-[16/10]">
              <img
                src={cat01.image}
                srcSet={`${cat01.imageMobile} 640w, ${cat01.image} 800w`}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 52vw, 56vw"
                alt={c01.imageAlt}
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
          </div>

          <div className="sm:col-span-6 md:col-span-5 flex flex-col gap-2">
            <h2 id={`heading-${cat01.id}`} className="t-h2 text-ink">
              {c01.title}
            </h2>
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#7A5934]">
              {c01.detail}
            </p>
            <p className="t-body text-ink/85 max-w-[44ch] pt-1">
              {c01.description}
            </p>
          </div>
        </section>

        {/* ACTO II — Dulces y repostería + Alimentación y despensa
            Móvil: 1 col vertical | Tablet (sm/md): editorial alternado horizontal | Desktop (lg): lookbook asimétrico 5/7 */}
        <div data-zone="beyond-band" className="flex flex-col lg:border-t lg:border-hairline lg:py-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
          <section
            id={`cat-${cat02.id}`}
            aria-labelledby={`heading-${cat02.id}`}
            className="scroll-mt-24 border-t border-hairline py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 md:gap-9 items-center lg:border-t-0 lg:py-0 lg:col-span-5 lg:flex lg:flex-col lg:items-stretch lg:gap-4"
          >
            <div className="sm:col-span-6 md:col-span-7 sm:order-2 lg:order-none">
              <div className="group rounded-2xl overflow-hidden border-[1.5px] sm:border-2 border-[#0d0b0a] bg-paper-alt shadow-[0_14px_34px_rgba(13,11,10,0.11)] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.4]">
                <img
                  src={cat02.image}
                  srcSet={`${cat02.imageMobile} 640w, ${cat02.image} 1200w`}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 52vw, 38vw"
                  alt={c02.imageAlt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            </div>
            <div className="sm:col-span-6 md:col-span-5 sm:order-1 lg:order-none flex flex-col gap-2 px-0.5">
              <h2 id={`heading-${cat02.id}`} className="t-h3 text-ink">
                {c02.title}
              </h2>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#7A5934]">
                {c02.detail}
              </p>
              <p className="t-body text-ink/85 pt-0.5">{c02.description}</p>
            </div>
          </section>

          <section
            id={`cat-${cat03.id}`}
            aria-labelledby={`heading-${cat03.id}`}
            className="scroll-mt-24 border-t border-hairline py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 md:gap-9 items-center lg:border-t-0 lg:py-0 lg:col-span-7 lg:mt-10 lg:flex lg:flex-col lg:items-stretch lg:gap-4"
          >
            <div className="sm:col-span-6 md:col-span-7">
              <div className="group rounded-2xl overflow-hidden border-[1.5px] sm:border-2 border-[#0d0b0a] bg-paper-alt shadow-[0_16px_38px_rgba(13,11,10,0.11)] aspect-[16/10]">
                <img
                  src={cat03.image}
                  srcSet={`${cat03.imageMobile} 640w, ${cat03.image} 1200w`}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 52vw, 54vw"
                  alt={c03.imageAlt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            </div>
            <div className="sm:col-span-6 md:col-span-5 flex flex-col gap-2 px-0.5">
              <h2 id={`heading-${cat03.id}`} className="t-h3 text-ink">
                {c03.title}
              </h2>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#7A5934]">
                {c03.detail}
              </p>
              <p className="t-body text-ink/85 max-w-[52ch] pt-0.5">
                {c03.description}
              </p>
            </div>
          </section>
        </div>

        {/* ACTO III — Menaje tradicional + Charcutería
            Móvil: 1 col vertical | Tablet (sm/md): editorial alternado horizontal | Desktop (lg): lookbook asimétrico 7/5 */}
        <div className="flex flex-col lg:border-t lg:border-hairline lg:py-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
          <section
            id={`cat-${cat04.id}`}
            aria-labelledby={`heading-${cat04.id}`}
            className="scroll-mt-24 border-t border-hairline py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 md:gap-9 items-center lg:border-t-0 lg:py-0 lg:col-span-7 lg:flex lg:flex-col lg:items-stretch lg:gap-4"
          >
            <div className="sm:col-span-6 md:col-span-7 sm:order-2 lg:order-none">
              <div className="group rounded-2xl overflow-hidden border-[1.5px] sm:border-2 border-[#0d0b0a] bg-white shadow-[0_16px_38px_rgba(13,11,10,0.11)] aspect-square sm:max-w-[460px] lg:max-w-[520px] w-full">
                <img
                  src={cat04.image}
                  srcSet={`${cat04.imageMobile} 640w, ${cat04.image} 679w`}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 48vw, 520px"
                  alt={c04.imageAlt}
                  width={679}
                  height={679}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            </div>
            <div className="sm:col-span-6 md:col-span-5 sm:order-1 lg:order-none flex flex-col gap-2 px-0.5">
              <h2 id={`heading-${cat04.id}`} className="t-h3 text-ink">
                {c04.title}
              </h2>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#7A5934]">
                {c04.detail}
              </p>
              <p className="t-body text-ink/85 max-w-[52ch] pt-0.5">
                {c04.description}
              </p>
            </div>
          </section>

          <section
            id={`cat-${cat05.id}`}
            aria-labelledby={`heading-${cat05.id}`}
            className="scroll-mt-24 border-t border-hairline py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 md:gap-9 items-center lg:border-t-0 lg:py-0 lg:col-span-5 lg:mt-10 lg:flex lg:flex-col lg:items-stretch lg:gap-4"
          >
            <div className="sm:col-span-6 md:col-span-7">
              <div className="group rounded-2xl overflow-hidden border-[1.5px] sm:border-2 border-[#0d0b0a] bg-white shadow-[0_14px_34px_rgba(13,11,10,0.11)] aspect-square w-full">
                <img
                  src={cat05.image}
                  srcSet={`${cat05.imageMobile} 450w, ${cat05.image} 450w`}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 48vw, 440px"
                  alt={c05.imageAlt}
                  width={450}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            </div>
            <div className="sm:col-span-6 md:col-span-5 flex flex-col gap-2 px-0.5">
              <h2 id={`heading-${cat05.id}`} className="t-h3 text-ink">
                {c05.title}
              </h2>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#7A5934]">
                {c05.detail}
              </p>
              <p className="t-body text-ink/85 pt-0.5">{c05.description}</p>
            </div>
          </section>
        </div>

        {/* Invitación cálida a visitar la tienda física en Palma */}
        <aside className="mt-4 rounded-2xl bg-paper-alt/75 border border-hairline px-6 py-8 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="t-h3 text-ink">{copy.page.visitTitle}</h2>
            <p className="t-body text-ink/80 max-w-[48ch]">{copy.page.visitBody}</p>
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-burgundy pt-1.5">
              {addressShort}
            </p>
          </div>

          <ShimmerButton
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="dark"
            text={copy.page.openMaps}
            icon={<ArrowUpRight className="size-4 text-[#1DB95C]" />}
            className="w-fit shrink-0 !min-h-[44px] !px-5 !py-2 sm:!px-6 sm:!py-2.5"
            textClassName="!text-[13px] sm:!text-[13.5px]"
          />
        </aside>

        {/* Minibotón centrado al final (44px táctil): vuelve conservando la memoria de scroll */}
        <div className="pt-8 flex justify-center">
          <a
            href="/#mas-que-carne"
            onClick={(e) => {
              e.preventDefault();
              goBackOr('/#mas-que-carne');
            }}
            className="inline-flex w-fit items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full border border-ink/25 bg-paper text-ink text-xs font-semibold uppercase tracking-[0.14em] hover:border-ink hover:bg-ink hover:text-paper active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 touch-manipulation"
          >
            <span aria-hidden="true" className="rtl:rotate-180">
              ←
            </span>
            <span>{copy.page.back}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
