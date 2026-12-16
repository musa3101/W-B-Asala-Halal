import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MeatItem } from '../../data/catalog';
import { cn } from '../../lib/utils';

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
  const n = items.length;
  const [index, setIndex] = useState(0);

  const orbitsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textsRef = useRef<(HTMLDivElement | null)[]>([]);
  const shownRef = useRef(-1);
  const dirRef = useRef<1 | -1>(1);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedRef = useRef(false);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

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

  const onPointerDown = (e: React.PointerEvent) => {
    swipeRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="productos"
      className="relative overflow-hidden bg-paper py-20 sm:py-28"
      aria-label="Nuestros productos destacados"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col gap-10 sm:gap-12">
        {/* Cabecera limpia sin manchas detrás */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              02 · Nuestros productos
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ink leading-[1.06] tracking-[-0.015em]">
              El arte del <span className="text-burgundy">corte halal.</span>
            </h2>
          </div>
          <span className="text-xs font-medium tracking-[0.14em] text-ink-muted tabular-nums shrink-0">
            0{index + 1} / 0{n}
          </span>
        </div>

        {/* Escenario limpio: en móvil vertical centrado; en desktop foto izq + texto der */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Foto circular en órbita con flechas limpias a los lados */}
          <div className="md:col-span-6 flex items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Corte anterior"
              className="size-10 rounded-full border border-hairline bg-paper flex items-center justify-center text-ink hover:border-burgundy hover:text-burgundy active:scale-[0.94] transition-[border-color,color,transform] duration-150 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => { swipeRef.current = null; }}
              className="relative size-56 sm:size-64 lg:size-72 touch-pan-y select-none"
            >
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
              aria-label="Siguiente corte"
              className="size-10 rounded-full border border-hairline bg-paper flex items-center justify-center text-ink hover:border-burgundy hover:text-burgundy active:scale-[0.94] transition-[border-color,color,transform] duration-150 shrink-0 cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Texto editorial limpio directamente sobre el papel cálido (cero caja negra, cero pills) */}
          <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <div className="grid w-full min-h-[140px] sm:min-h-[160px]">
              {items.map((item, i) => (
                <div
                  key={item.id}
                  ref={(el) => { textsRef.current[i] = el; }}
                  aria-hidden={i !== index}
                  className="col-start-1 row-start-1 flex flex-col items-center md:items-start justify-center gap-2.5"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-[1.08]">
                    {item.subtitle}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[38ch]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Indicador minimalista de puntos */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Elegir corte"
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
                    className="py-2 px-0.5 cursor-pointer"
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

            {/* Botón Ver catálogo completo (abre /catalogo en nueva pestaña) */}
            <a
              href="/catalogo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 min-h-[48px] bg-ink text-paper text-xs font-semibold uppercase tracking-[0.14em] hover:bg-burgundy active:scale-[0.97] transition-[background-color,transform] duration-200"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
