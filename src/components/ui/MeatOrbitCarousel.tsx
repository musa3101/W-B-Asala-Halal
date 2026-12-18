import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MeatItem } from '../../data/catalog';
import { cn } from '../../lib/utils';
import { useI18n } from '../../i18n';
import ShimmerButton from './shimmer-button';
import { TextRoll } from './text-roll';

interface Props {
  items: MeatItem[];
}

function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0;
  return ((Math.round(i) % n) + n) % n;
}

function stepDirection(from: number, to: number, n: number): 1 | -1 {
  if (n <= 0) return 1;
  const fwd = (((to - from) % n) + n) % n;
  return fwd <= n - fwd ? 1 : -1;
}

const SWING = 42;

export default function MeatOrbitCarousel({ items }: Props) {
  const { t } = useI18n();
  const n = items.length;
  const [index, setIndex] = useState(0);

  const orbitsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textsRef = useRef<(HTMLDivElement | null)[]>([]);
  const shownRef = useRef(-1);
  const dirRef = useRef<1 | -1>(1);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const wheelLockRef = useRef(0);
  const stepRef = useRef<(d: 1 | -1) => void>(() => {});

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedRef.current = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const from = shownRef.current;
    const to = index;

    if (tlRef.current) {
      tlRef.current.progress(1).kill();
    }

    const nextOrbit = orbitsRef.current[to];
    const nextText = textsRef.current[to];

    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++) {
        if (i !== to) {
          gsap.set([orbitsRef.current[i], textsRef.current[i]], { autoAlpha: 0 });
        }
      }
      gsap.set([nextOrbit, nextText], { autoAlpha: 1, rotation: 0, y: 0 });
      shownRef.current = to;
      return;
    }

    const prevOrbit = orbitsRef.current[from];
    const prevText = textsRef.current[from];
    const d = dirRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;

    // Órbita limpia de la foto
    tl.to(prevOrbit, { rotation: SWING * d, autoAlpha: 0, duration: 0.48, ease: 'power2.in' }, 0)
      .set(prevOrbit, { rotation: 0 }, 0.5)
      .fromTo(
        nextOrbit,
        { autoAlpha: 0, rotation: -SWING * d },
        { autoAlpha: 1, rotation: 0, duration: 0.72, ease: 'power3.out' },
        0.2
      );

    // Transición limpia del texto
    tl.to(prevText, { autoAlpha: 0, y: -8, duration: 0.25, ease: 'power2.in' }, 0)
      .fromTo(
        nextText,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' },
        0.26
      );

    shownRef.current = to;
  }, [index, n]);

  useEffect(() => () => { tlRef.current?.kill(); }, []);

  // Autoplay tranquilo en bucle (5.5s)
  useEffect(() => {
    if (n < 2 || reducedRef.current) return;
    const timer = window.setInterval(() => {
      dirRef.current = 1;
      setIndex((prev) => wrapIndex(prev + 1, n));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [n, index]);

  const go = (to: number, dir?: 1 | -1) => {
    if (n < 2) return;
    const next = wrapIndex(to, n);
    if (next === index) return;
    dirRef.current = dir ?? stepDirection(index, next, n);
    setIndex(next);
  };

  const step = (d: 1 | -1) => go(index + d, d);
  stepRef.current = step;

  // Gestos de deslizamiento reales (táctil en móvil + arrastre ratón + trackpad horizontal)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const isButton = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest('button, a'));

    const onTouchStart = (e: TouchEvent) => {
      if (isButton(e.target)) return;
      const t = e.touches[0];
      // Dejar libres los bordes laterales (32px) para el gesto Atrás/Adelante de Safari iOS
      if (!t || t.clientX < 32 || t.clientX > window.innerWidth - 32) return;
      swipeRef.current = { x: t.clientX, y: t.clientY };
    };

    const onTouchMove = (e: TouchEvent) => {
      const start = swipeRef.current;
      const t = e.touches[0];
      if (!start || !t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy) * 0.85) {
        e.preventDefault();
        swipeRef.current = null;
        stepRef.current(dx < 0 ? 1 : -1);
      }
    };

    const onTouchEnd = () => {
      swipeRef.current = null;
    };

    const onMouseDown = (e: MouseEvent) => {
      if (isButton(e.target)) return;
      swipeRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = (e: MouseEvent) => {
      const start = swipeRef.current;
      swipeRef.current = null;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
        stepRef.current(dx < 0 ? 1 : -1);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 20 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        const now = Date.now();
        if (now - wheelLockRef.current < 500) return;
        wheelLockRef.current = now;
        stepRef.current(e.deltaX > 0 ? 1 : -1);
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    el.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <section
      id="productos"
      className="relative overflow-hidden bg-paper py-10 sm:py-14 lg:py-16"
      aria-label="Nuestros productos destacados"
    >
      <div className="site-rail flex flex-col">
        {/* Bloque 1: Cabecera + Carrusel equilibrado en móvil, tablet y ordenador */}
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Cabecera: Título grande + Subtítulo más pequeño */}
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="t-h2 text-ink">
                <TextRoll>{t.nav.products}</TextRoll>
              </h2>
              <p className="t-lead font-medium text-burgundy">
                {t.products.titlePrefix} {t.products.titleAccent}
              </p>
            </div>
            <span className="text-xs font-medium tracking-[0.14em] text-ink-muted tabular-nums shrink-0" dir="ltr">
              0{index + 1} / 0{n}
            </span>
          </div>

          {/* Escenario limpio: sin desborde en tablet (md:col-span-6) ni desktop */}
          <div
            ref={stageRef}
            className="flex flex-col md:grid md:grid-cols-12 gap-7 md:gap-10 lg:gap-12 items-center touch-pan-y select-none"
          >
            {/* Foto circular en órbita con flechas táctiles de 44px */}
            <div className="w-full md:col-span-6 flex items-center justify-center gap-2 sm:gap-4" dir="ltr">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.products.prevCut}
                className="size-11 rounded-full border border-hairline bg-paper flex items-center justify-center text-ink hover:border-burgundy hover:text-burgundy active:scale-[0.94] transition-[border-color,color,transform] duration-150 shrink-0 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
              >
                <ChevronLeft className="size-5" />
              </button>

              <div className="relative size-[min(52vw,236px)] sm:size-[276px] md:size-[232px] lg:size-[328px] shrink-0 cursor-grab active:cursor-grabbing">
              {items.map((item, i) => (
                <div
                  key={item.id}
                  ref={(el) => { orbitsRef.current[i] = el; }}
                  aria-hidden={i !== index}
                  style={{ transformOrigin: '55% -160%' }}
                  className="absolute inset-0 will-change-transform"
                >
                  <div className="w-full h-full rounded-full overflow-hidden shadow-[0_22px_50px_rgba(22,18,17,0.18)] bg-ink">
                    <img
                      src={item.image}
                      srcSet={`${item.image.replace(/\.webp$/, '-450w.webp')} 450w, ${item.image} 900w`}
                      sizes="(max-width: 640px) 240px, (max-width: 1024px) 276px, 328px"
                      alt={`${item.title} ${item.subtitle}`}
                      width="320"
                      height="320"
                      draggable={false}
                      className="w-full h-full object-cover"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.products.nextCut}
              className="size-11 rounded-full border border-hairline bg-paper flex items-center justify-center text-ink hover:border-burgundy hover:text-burgundy active:scale-[0.94] transition-[border-color,color,transform] duration-150 shrink-0 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

            {/* Texto editorial limpio directamente sobre el papel cálido */}
            <div className="w-full md:col-span-6 flex flex-col items-center md:items-start text-center md:text-start gap-5 md:gap-6">
              <div className="grid w-full min-h-[140px] sm:min-h-[160px] cursor-grab active:cursor-grabbing">
              {items.map((item, i) => {
                const tr = t.catalog.items[item.id];
                return (
                  <div
                    key={item.id}
                    ref={(el) => { textsRef.current[i] = el; }}
                    aria-hidden={i !== index}
                    className="col-start-1 row-start-1 flex flex-col items-center md:items-start justify-center gap-2"
                  >
                    <span className="t-eyebrow text-gold">
                      {tr?.categoryLabel ?? item.categoryLabel}
                    </span>
                    <h3 className="t-h3 text-ink">
                      {tr?.subtitle ?? item.subtitle}
                    </h3>
                    <p className="t-body text-ink-muted max-w-[38ch]">
                      {tr?.description ?? item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Indicador minimalista de puntos */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label={t.products.chooseCut}
            >
              {items.map((item, i) => {
                const active = i === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={item.subtitle}
                    onClick={() => go(i)}
                    className="min-h-[44px] min-w-[28px] py-2 px-1.5 cursor-pointer flex items-center justify-center touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-full"
                  >
                    <span
                      className={cn(
                        'block h-[3px] rounded-full transition-[width,background-color] duration-300',
                        active ? 'w-7 bg-burgundy' : 'w-2 bg-ink/25 hover:bg-ink/50'
                      )}
                    />
                  </button>
                );
              })}
              </div>
            </div>
          </div>
        </div>

        {/* Bloque aparte: tarjeta oscura premium de acceso al catálogo completo */}
        <div className="mt-10 sm:mt-14 rounded-2xl bg-[#141110] text-paper px-6 py-9 sm:px-10 sm:py-11 border border-white/10 shadow-[0_24px_60px_rgba(20,17,16,0.18)] flex flex-col lg:flex-row items-center justify-between gap-7 lg:gap-10 text-center lg:text-start">
          <div className="flex flex-col items-center lg:items-start gap-2.5 max-w-lg">
            <span className="t-eyebrow text-gold-light">
              {t.products.catalogKicker}
            </span>
            <h3 className="t-h3 text-paper">
              {t.products.catalogTitle}
            </h3>
            <p className="text-xs sm:text-sm text-paper/75 tracking-[0.06em]">
              {t.products.catalogFamilies}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-5 shrink-0">
            {/* 3 redonditos limpios y juntitos en móvil (2 cortes + +17); 4 cortes + +15 en sm+, con borde blanco sutil */}
            <div className="flex items-center gap-2" dir="ltr" aria-hidden="true">
              {items.slice(0, 4).map((item, idx) => (
                <div
                  key={item.id}
                  className={cn(
                    'size-9 sm:size-11 rounded-full overflow-hidden border border-paper/25 bg-[#0d0b0a] shadow-[0_4px_12px_rgba(0,0,0,0.35)]',
                    idx >= 2 && 'hidden sm:block',
                  )}
                >
                  <img
                    src={item.image.replace(/\.webp$/, '-450w.webp')}
                    alt=""
                    width="44"
                    height="44"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover scale-105"
                  />
                </div>
              ))}
              <div className="size-9 sm:size-11 rounded-full border border-paper/25 bg-burgundy text-paper text-[11px] sm:text-xs font-semibold flex items-center justify-center tabular-nums shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                <span className="sm:hidden">+17</span>
                <span className="hidden sm:inline">+15</span>
              </div>
            </div>

            {/* Botón Ver catálogo completo (misma pestaña para conservar historial y memoria) */}
            <ShimmerButton
              href="/catalogo"
              variant="dark"
              text={t.products.catalogCta}
              icon={<ArrowRight className="size-4 rtl:rotate-180" />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
