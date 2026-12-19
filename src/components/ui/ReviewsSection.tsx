import * as React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  REVIEWS_SUMMARY,
  type ClientReview,
} from '../../data/reviews';
import { useI18n } from '../../i18n';
import { TextRoll } from './text-roll';
import ShimmerButton from './shimmer-button';

/**
 * Carrusel continuo infinito en GPU (`translate3d`) — cero conflicto con el scroll nativo de Safari iOS.
 * - Nunca toca `scrollLeft` (evita el temblor / rebote de WebKit al tocar en iPhone).
 * - Bucle infinito real para cualquier cantidad de reseñas (5, 8, 10, 20...) midiendo `loopWidth` al píxel.
 * - Al tocar se queda quieto al instante; al arrastrar horizontalmente sigue el dedo 1:1;
 *   al deslizar verticalmente deja pasar el scroll normal de la página sin bloquearlo.
 */

interface ReviewsSectionProps {
  title?: string;
  kicker?: string;
  reviews?: ClientReview[];
  googleMapsUrl?: string;
  writeReviewUrl?: string;
  averageRating?: string;
}

const AVATAR_TONES: Record<ClientReview['avatarTone'], string> = {
  burgundy: 'bg-[#6D0E18]/10 text-[#6D0E18] border-[#6D0E18]/20',
  gold: 'bg-[#9E7A53]/15 text-[#8A6741] border-[#9E7A53]/25',
  ink: 'bg-[#161211]/8 text-[#161211] border-[#161211]/15',
};

const SPEED_PX_PER_SEC = 28;

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg
      width="36"
      height="27"
      viewBox="0 0 48 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14.9951 36C12.4951 36 10.2285 35.0167 8.19513 33.05C6.1618 31.0833 5.14513 28.8333 5.14513 26.3C5.14513 22.8 6.2118 19.4833 8.34513 16.35C10.4785 13.2167 13.2285 10.1 16.5951 7L21.4951 11.25C19.3618 13.1333 17.6785 14.8833 16.4451 16.5C15.2118 18.1167 14.5951 19.9833 14.5951 22.1H19.9951V36H14.9951ZM37.9951 36C35.4951 36 33.2285 35.0167 31.1951 33.05C29.1618 31.0833 28.1451 28.8333 28.1451 26.3C28.1451 22.8 29.2118 19.4833 31.3451 16.35C33.4785 13.2167 36.2285 10.1 39.5951 7L44.4951 11.25C42.3618 13.1333 40.6785 14.8833 39.4451 16.5C38.2118 18.1167 37.5951 19.9833 37.5951 22.1H42.9951V36H37.9951Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StarsRow({ rating, ariaLabel }: { rating: number; ariaLabel: string }) {
  return (
    <div
      role="img"
      className="flex items-center gap-0.5"
      aria-label={ariaLabel}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`size-3.5 ${
            n <= rating
              ? 'fill-[#C6923A] text-[#C6923A]'
              : 'fill-transparent text-[#161211]/20'
          }`}
          strokeWidth={1.6}
        />
      ))}
    </div>
  );
}

function ReviewSlide({
  review,
  recencyText,
  googleReviewLabel,
  starsAriaTemplate,
}: {
  review: ClientReview;
  recencyText: string;
  googleReviewLabel: string;
  starsAriaTemplate: string;
}) {
  const isQuote = review.variant === 'quote';
  const starsAria = starsAriaTemplate.replace('{rating}', String(review.rating));

  if (isQuote) {
    return (
      <article data-zone="review-quote" className="h-full min-h-[250px] sm:min-h-[270px] flex flex-col items-center justify-center text-center px-5 py-7 sm:px-7 rounded-2xl bg-transparent select-none">
        <QuoteIcon className="h-7 w-9 text-[#9E7A53]/55 mb-4 shrink-0" />
        <p className="font-serif text-[1.35rem] sm:text-[1.5rem] font-medium text-[#161211] leading-[1.32] text-pretty max-w-[28ch]">
          «{review.text}»
        </p>
        <div className="mt-5 flex flex-col items-center gap-1.5">
          <StarsRow rating={review.rating} ariaLabel={starsAria} />
          <p className="text-xs font-semibold text-[#161211] tracking-[0.02em]">
            {review.author}{' '}
            <span className="font-normal text-[#5C544E]">· {recencyText}</span>
          </p>
        </div>
      </article>
    );
  }

  return (
    <article data-zone="review-card" className="h-full min-h-[250px] sm:min-h-[270px] flex flex-col justify-between gap-5 p-5 sm:p-6 rounded-2xl bg-[#F6F2EC] border border-[#161211] shadow-[0_6px_22px_rgba(22,18,17,0.05)] select-none">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <StarsRow rating={review.rating} ariaLabel={starsAria} />
          <span className="text-xs font-medium text-[#5C544E]">
            {recencyText}
          </span>
        </div>

        <p className="t-body text-[#161211]/88">
          «{review.text}»
        </p>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[#161211]/10">
        <div
          aria-hidden="true"
          className={`size-9 rounded-full border flex items-center justify-center text-xs font-semibold tracking-[0.04em] shrink-0 ${AVATAR_TONES[review.avatarTone]}`}
        >
          {review.initials}
        </div>
        <div className="min-w-0 flex flex-col">
          <p className="text-sm font-semibold text-[#161211] truncate leading-tight">
            {review.author}
          </p>
          <p className="text-xs text-[#5C544E] leading-tight mt-0.5">
            {googleReviewLabel}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection({
  reviews = CLIENT_REVIEWS,
  googleMapsUrl = REVIEWS_SUMMARY.googleMapsReviewsUrl,
  writeReviewUrl = REVIEWS_SUMMARY.googleMapsWriteReviewUrl,
  averageRating = REVIEWS_SUMMARY.averageRating,
}: ReviewsSectionProps) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLDivElement | null>(null);
  const set0Ref = React.useRef<HTMLDivElement | null>(null);
  const set1Ref = React.useRef<HTMLDivElement | null>(null);

  // offset siempre vive en (-loopWidth, 0] para bucle infinito sin saltos
  const offsetRef = React.useRef(0);
  const loopWidthRef = React.useRef(0);
  const pausedRef = React.useRef(false);
  const readingLockRef = React.useRef(false);
  const inViewRef = React.useRef(true);
  const resumeTimerRef = React.useRef<number | null>(null);
  const holdTimerRef = React.useRef<number | null>(null);

  // Estado del arrastre táctil (1:1 con el dedo)
  const dragRef = React.useRef<{
    active: boolean;
    axis: 'none' | 'x' | 'y';
    startX: number;
    startY: number;
    startOffset: number;
  }>({
    active: false,
    axis: 'none',
    startX: 0,
    startY: 0,
    startOffset: 0,
  });

  const wrapOffset = React.useCallback((value: number, width: number) => {
    if (width <= 0) return value;
    // Normalizar al rango [-width, 0)
    let wrapped = value % width;
    if (wrapped > 0) wrapped -= width;
    return wrapped;
  }, []);

  const applyTransform = React.useCallback((x: number) => {
    if (railRef.current) {
      railRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  }, []);

  const measureLoop = React.useCallback(() => {
    const s0 = set0Ref.current;
    const s1 = set1Ref.current;
    if (!s0 || !s1) return 0;
    const width = s1.offsetLeft - s0.offsetLeft;
    if (width > 0) loopWidthRef.current = width;
    return width;
  }, []);

  const clearResumeTimer = React.useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const clearHoldTimer = React.useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const pauseNow = React.useCallback(() => {
    clearResumeTimer();
    pausedRef.current = true;
  }, [clearResumeTimer]);

  const scheduleResume = React.useCallback(
    (delayMs = 4500) => {
      clearResumeTimer();
      if (readingLockRef.current) return;
      resumeTimerRef.current = window.setTimeout(() => {
        if (!readingLockRef.current) {
          pausedRef.current = false;
        }
      }, delayMs);
    },
    [clearResumeTimer]
  );

  // Detectar visibilidad de la sección: ahorra CPU fuera de pantalla y reinicia el modo lectura al salir
  React.useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        inViewRef.current = visible;
        if (!visible && readingLockRef.current) {
          readingLockRef.current = false;
          pausedRef.current = false;
        }
      },
      { threshold: 0.05 }
    );

    io.observe(sec);
    return () => io.disconnect();
  }, []);

  // Medir ancho exacto del bloque y mantenerlo actualizado ante cambios de tamaño
  React.useEffect(() => {
    measureLoop();
    const ro = new ResizeObserver(() => {
      const w = measureLoop();
      if (w > 0) {
        offsetRef.current = wrapOffset(offsetRef.current, w);
        applyTransform(offsetRef.current);
      }
    });
    if (set0Ref.current) ro.observe(set0Ref.current);
    return () => ro.disconnect();
  }, [reviews.length, measureLoop, wrapOffset, applyTransform]);

  // Autoplay continuo en GPU (120fps en iPhone ProMotion, 0 tirones)
  React.useEffect(() => {
    if (reduce || reviews.length <= 1) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const w = loopWidthRef.current || measureLoop();
      if (
        w > 0 &&
        inViewRef.current &&
        !pausedRef.current &&
        !readingLockRef.current &&
        !dragRef.current.active
      ) {
        offsetRef.current = wrapOffset(
          offsetRef.current - (SPEED_PX_PER_SEC * dt) / 1000,
          w
        );
        applyTransform(offsetRef.current);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      clearResumeTimer();
      clearHoldTimer();
    };
  }, [reduce, reviews.length, measureLoop, wrapOffset, applyTransform, clearResumeTimer, clearHoldTimer]);

  // Listeners táctiles nativos (passive: false en touchmove solo para bloquear scroll si el gesto es horizontal)
  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      // Dejar libres los bordes laterales (32px) para el gesto Atrás/Adelante de Safari iOS
      if (t.clientX < 32 || t.clientX > window.innerWidth - 32) return;
      pauseNow();
      clearHoldTimer();

      // Si el usuario mantiene pulsado >= 2s sin hacer scroll vertical, detecta intención de lectura
      // y deja el carrusel pausado incluso después de soltar (hasta que salga de la sección).
      holdTimerRef.current = window.setTimeout(() => {
        if (dragRef.current.active && dragRef.current.axis !== 'y') {
          readingLockRef.current = true;
          pausedRef.current = true;
        }
      }, 2000);

      dragRef.current = {
        active: true,
        axis: 'none',
        startX: t.clientX,
        startY: t.clientY,
        startOffset: offsetRef.current,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current.active || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - dragRef.current.startX;
      const dy = t.clientY - dragRef.current.startY;

      if (dragRef.current.axis === 'none') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        dragRef.current.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (dragRef.current.axis === 'y') {
          // Solo estaba haciendo scroll vertical: no bloquear el autoplay
          clearHoldTimer();
        }
      }

      if (dragRef.current.axis === 'x') {
        clearHoldTimer();
        if (e.cancelable) e.preventDefault();
        const w = loopWidthRef.current || measureLoop();
        offsetRef.current = wrapOffset(dragRef.current.startOffset + dx, w);
        applyTransform(offsetRef.current);
      }
    };

    const onTouchEnd = () => {
      if (!dragRef.current.active) return;
      const gestureAxis = dragRef.current.axis;
      dragRef.current.active = false;
      dragRef.current.axis = 'none';
      clearHoldTimer();

      // Si mantuvo pulsado >= 2s, se queda pausado mientras siga en la sección
      if (readingLockRef.current) return;

      // Si solo hizo scroll vertical, reanuda pronto; si desplazó lateralmente o tocó rápido, da 4.5s y reanuda
      if (gestureAxis === 'y') {
        scheduleResume(1200);
      } else {
        scheduleResume(4500);
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      clearHoldTimer();
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [pauseNow, clearHoldTimer, scheduleResume, measureLoop, wrapOffset, applyTransform]);

  // Flechas discretas en desktop: desplazamiento suave controlado
  const nudgeBy = (direction: -1 | 1) => {
    const w = loopWidthRef.current || measureLoop();
    if (w <= 0) return;
    pauseNow();

    const start = offsetRef.current;
    const delta = -direction * 360;
    const duration = reduce ? 0 : 380;

    if (duration === 0) {
      offsetRef.current = wrapOffset(start + delta, w);
      applyTransform(offsetRef.current);
      scheduleResume(4000);
      return;
    }

    const t0 = performance.now();
    const animate = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      offsetRef.current = wrapOffset(start + delta * eased, w);
      applyTransform(offsetRef.current);
      if (p < 1) {
        window.requestAnimationFrame(animate);
      } else {
        scheduleResume(4000);
      }
    };
    window.requestAnimationFrame(animate);
  };

  return (
    <section
      ref={sectionRef}
      id="resenas"
      data-zone="reviews"
      aria-labelledby="resenas-title"
      className="bg-[#EDE6DC] py-14 sm:py-18 md:py-22 border-y border-[#161211]/10 overflow-x-clip"
    >
      <div className="site-rail">
        {/* Cabecera limpia con jerarquía H2 + resumen de Google + flechas desktop */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="flex flex-col gap-1.5">
            <h2
              id="resenas-title"
              className="t-h2 text-[#161211]"
            >
              <TextRoll>{t.reviews.title}</TextRoll>
            </h2>
            <div className="flex items-center gap-2 pt-0.5 text-sm text-[#5C544E]">
              <StarsRow rating={5} ariaLabel={t.reviews.starsAria.replace('{rating}', '5')} />
              <span className="font-semibold text-[#161211]">{averageRating}</span>
              <span>{t.reviews.onGoogleMaps}</span>
            </div>
          </div>

          {/* Flechas discretas en tablet/desktop (44px táctil) */}
          <div className="hidden sm:flex items-center gap-2" dir="ltr">
            <button
              type="button"
              onClick={() => nudgeBy(-1)}
              aria-label={t.reviews.prevAria}
              className="size-11 rounded-full border border-[#161211]/20 bg-[#F6F2EC] text-[#161211] flex items-center justify-center hover:border-[#6D0E18] hover:text-[#6D0E18] active:scale-95 transition-[border-color,color,transform] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0E18]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeBy(1)}
              aria-label={t.reviews.nextAria}
              className="size-11 rounded-full border border-[#161211]/20 bg-[#F6F2EC] text-[#161211] flex items-center justify-center hover:border-[#6D0E18] hover:text-[#6D0E18] active:scale-95 transition-[border-color,color,transform] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0E18]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Carrusel continuo en GPU (dir="ltr" protege el cálculo horizontal en RTL árabe) */}
      <div
        ref={viewportRef}
        dir="ltr"
        onMouseEnter={pauseNow}
        onMouseLeave={() => scheduleResume(600)}
        onFocus={pauseNow}
        onBlur={() => scheduleResume(1200)}
        role="region"
        aria-roledescription="carrusel"
        aria-label={t.reviews.title}
        className="relative overflow-hidden pb-3 cursor-grab active:cursor-grabbing"
      >
        <div
          ref={railRef}
          style={{ willChange: 'transform' }}
          className="flex gap-4 sm:gap-6 w-max pl-5 sm:pl-8"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              ref={copyIdx === 0 ? set0Ref : set1Ref}
              aria-hidden={copyIdx === 1 ? true : undefined}
              className="flex gap-4 sm:gap-6 shrink-0"
            >
              {reviews.map((review) => (
                <div
                  key={`${copyIdx}-${review.id}`}
                  className="w-[82vw] max-w-[330px] sm:w-[340px] lg:w-[360px] shrink-0"
                >
                  <ReviewSlide
                    review={review}
                    recencyText={t.reviews.recency[review.recencyLabel]}
                    googleReviewLabel={t.reviews.googleReviewLabel}
                    starsAriaTemplate={t.reviews.starsAria}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Acciones de reseñas: principal burdeos + secundario enmarcado en rojo/burdeos */}
      <div className="site-rail mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5">
        <ShimmerButton
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="burgundy"
          text={t.reviews.readMore}
          icon={<ArrowUpRight className="size-4" />}
          className="w-full sm:w-auto max-w-xs sm:max-w-none"
        />
        <a
          href={writeReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 w-full sm:w-auto max-w-xs sm:max-w-none rounded-xl bg-[#F6F2EC] border-[1.5px] border-[#B91C2C] text-[#6D0E18] font-sans text-sm font-medium tracking-[0.01em] shadow-[0_4px_14px_rgba(109,14,24,0.08)] hover:bg-[#6D0E18]/[0.06] hover:border-[#6D0E18] active:scale-[0.97] transition-[background-color,border-color,transform] duration-150 ease-out cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0E18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDE6DC]"
        >
          <Star className="size-4 stroke-[1.8]" aria-hidden="true" />
          <span>{t.reviews.leaveReview}</span>
          <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
