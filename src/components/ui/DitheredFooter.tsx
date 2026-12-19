import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { SITE } from '../../data/site';
import { useI18n } from '../../i18n';
import ChristmasHat, { ChristmasSnowDrift } from './ChristmasHat';

const DITHER =
  "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27360%27%20height%3D%27240%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270.04%27%20stop-color%3D%27%23000%27%2F%3E%3Cstop%20offset%3D%270.96%27%20stop-color%3D%27%23fff%27%2F%3E%3C%2FlinearGradient%3E%3Cfilter%20id%3D%27f%27%20x%3D%270%27%20y%3D%270%27%20width%3D%27100%25%27%20height%3D%27100%25%27%20color-interpolation-filters%3D%27sRGB%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.45%27%20numOctaves%3D%272%27%20seed%3D%277%27%20stitchTiles%3D%27stitch%27%20result%3D%27n%27%2F%3E%3CfeColorMatrix%20in%3D%27n%27%20type%3D%27matrix%27%20values%3D%271%200%200%200%200%201%200%200%200%200%201%200%200%200%200%200%200%200%200%201%27%20result%3D%27ng%27%2F%3E%3CfeComposite%20in%3D%27SourceGraphic%27%20in2%3D%27ng%27%20operator%3D%27arithmetic%27%20k2%3D%270.5%27%20k3%3D%270.5%27%20result%3D%27s%27%2F%3E%3CfeComponentTransfer%20in%3D%27s%27%20result%3D%27t%27%3E%3CfeFuncR%20type%3D%27discrete%27%20tableValues%3D%270%201%27%2F%3E%3C%2FfeComponentTransfer%3E%3CfeColorMatrix%20in%3D%27t%27%20type%3D%27matrix%27%20values%3D%270%200%200%200%201%200%200%200%200%200.5%200%200%200%200%200%201%200%200%200%200%27%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20fill%3D%27url%28%23g%29%27%20filter%3D%27url%28%23f%29%27%2F%3E%3C%2Fsvg%3E')";

const GRID = 'radial-gradient(circle, #000 0.9px, transparent 1.3px)';

const STYLES = `
.df-field { position: absolute; inset: 0; }
.df-field.df-lit {
  -webkit-mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
  mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
}
.df-dots {
  position: absolute; top: 0; bottom: 0; left: 0;
  width: calc(100% + 360px);
  background: var(--df-accent);
  opacity: 0.78;
  -webkit-mask-image: ${GRID}, ${DITHER};
  mask-image: ${GRID}, ${DITHER};
  -webkit-mask-size: 4px 4px, 360px 240px;
  mask-size: 4px 4px, 360px 240px;
  -webkit-mask-repeat: repeat, repeat-x;
  mask-repeat: repeat, repeat-x;
  -webkit-mask-position: 0 0, left bottom;
  mask-position: 0 0, left bottom;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
@media (prefers-reduced-motion: no-preference) {
  .df-dots { animation: df-drift 40s linear infinite; }
  @supports (animation-timeline: view()) {
    .df-band { view-timeline: --df-band; }
    .df-mark { animation: df-rise linear both; animation-timeline: --df-band; animation-range: entry 20% entry 100%; }
  }
}
@keyframes df-drift { to { translate: -360px 0; } }
@keyframes df-rise { from { translate: 0 26%; } }
`;

const NAV_ITEMS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Sobre nosotros', href: '/#nosotros' },
  { label: 'Nuestros productos', href: '/#productos' },
  { label: 'Catálogo', href: '/catalogo' },
  { label: 'Restaurantes', href: '/mayoristas' },
  { label: 'Contacto', href: '/#contacto' },
];

const LEGAL_ITEMS = [
  { label: 'Aviso legal', href: '/aviso-legal' },
  { label: 'Política de privacidad', href: '/privacidad' },
  { label: 'Política de cookies', href: '/cookies' },
];

export default function DitheredFooter() {
  const { t } = useI18n();
  const field = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const navItems = [
    { label: t.nav.home, href: '/#inicio' },
    { label: t.nav.about, href: '/#nosotros' },
    { label: t.nav.products, href: '/#productos' },
    { label: t.footer.navCatalog, href: '/catalogo' },
    { label: t.footer.navRestaurants, href: '/mayoristas' },
    { label: t.nav.contact, href: '/#contacto' },
  ];

  const legalItems = [
    { label: t.footer.legalNotice, href: '/aviso-legal' },
    { label: t.footer.privacy, href: '/privacidad' },
    { label: t.footer.cookies, href: '/cookies' },
  ];

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !field.current) return;
    const el = field.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--df-x', `${x}px`);
      el.style.setProperty('--df-y', `${y}px`);
      el.classList.add('df-lit');
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    field.current?.classList.remove('df-lit');
  };

  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });

  return (
    <footer
      className="overflow-hidden border-t border-white/10 bg-[#0d0b0a] text-paper"
      style={{ '--df-accent': '#E63946' } as CSSProperties}
    >
      <style>{STYLES}</style>

      {/* Bloque superior con aire generoso */}
      <div className="site-rail pt-16 pb-8 sm:pt-20 sm:pb-10 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 items-start">
        {/* Centro en desktop / Arriba en móvil: Logo serif + mini eslogan editorial */}
        <div className="col-span-2 md:col-span-1 md:order-2 flex flex-col items-center text-center gap-3.5 pb-2 md:pb-0">
          <a href="/" aria-label={SITE.brandFullName} className="inline-block">
            <img
              src="/brand/asalam-footer-serif.webp"
              srcSet="/brand/asalam-footer-serif.webp 520w, /brand/asalam-footer-serif-2x.webp 1039w"
              sizes="(max-width: 640px) 280px, 340px"
              alt="Carnicería Asalam Halal"
              width="310"
              height="67"
              className="h-[3.75rem] sm:h-[4.25rem] md:h-[4.75rem] w-auto max-w-[88vw] sm:max-w-[340px] object-contain drop-shadow-[0_2px_12px_rgba(207,160,92,0.18)]"
              loading="lazy"
              decoding="async"
            />
          </a>
          <span
            aria-hidden="true"
            className="h-px w-20 bg-white/30 rounded-full"
          />
          <p className="max-w-[42ch] font-serif italic text-xs sm:text-[13px] leading-relaxed text-white/90 text-balance">
            {t.footer.slogan}
          </p>
        </div>

        {/* Izquierda: Navegación */}
        <nav aria-label={t.footer.navHeading} className="md:order-1 flex flex-col gap-3">
          <p className="t-eyebrow text-gold-light">
            {t.footer.navHeading}
          </p>
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-paper/80 hover:text-white transition-colors inline-flex min-h-[44px] items-center"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Derecha (móvil y desktop): Avisos legales + copyright integrado */}
        <nav aria-label={t.footer.legalHeading} className="md:order-3 flex flex-col items-end text-end gap-3">
          <p className="t-eyebrow text-gold-light">
            {t.footer.legalHeading}
          </p>
          <ul className="flex flex-col items-end gap-0.5">
            {legalItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-paper/80 hover:text-white transition-colors inline-flex min-h-[44px] items-center"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Botón Volver arriba discreto encima de la animación, a la derecha */}
      <div className="site-rail pt-4 pb-3 flex justify-end">
        <button
          type="button"
          onClick={toTop}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-paper/75 hover:text-white transition-colors cursor-pointer min-h-[44px]"
        >
          <span>{t.footer.backToTop}</span>
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </button>
      </div>

      {/* Banda animada sola hasta el borde inferior con "Asalam Halal" grande y grueso */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="df-band relative h-52 sm:h-72 md:h-84 lg:h-96 overflow-hidden safe-bottom"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div ref={field} className="df-field">
          <div className="df-dots" />
        </div>
        <p className="df-mark pointer-events-none absolute bottom-0 -mb-[0.06em] inset-x-0 text-center select-none font-display italic text-[clamp(2.5rem,14.6vw,12.5rem)] font-black leading-[0.82] tracking-[-0.025em] scale-y-[1.42] sm:scale-y-[1.28] origin-bottom text-[#18A352] drop-shadow-[0_6px_26px_rgba(13,11,10,0.95)] whitespace-nowrap px-2">
          <span className="inline-block -translate-x-[0.20em]">
            Asalam Hala
            <span className="relative inline-block">
              l
              <ChristmasHat />
            </span>
          </span>
        </p>
        <ChristmasSnowDrift />
      </div>
    </footer>
  );
}
