import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

export interface GalleryItem {
  image: string;
  imageMobile?: string;
  alt: string;
}

interface CircularGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Curvatura del arco (0 = plano, 1.0 = arco pronunciado estilo 21st.dev) */
  bend?: number;
  /** Velocidad del autoplay continuo en píxeles por segundo */
  speed?: number;
}

/**
 * Galería circular curva en bucle infinito (GPU translate3d + rotate, 60/120 fps).
 * - Autoplay visual continuo + arrastre horizontal 1:1 con dedo o ratón para adelantar/retroceder.
 * - No abre ni extiende imágenes; deja pasar el scroll vertical nativo sin bloquearlo.
 * - Pausa automáticamente fuera de pantalla (IntersectionObserver) y respeta prefers-reduced-motion.
 */
export function CircularGallery({
  items,
  bend = 1,
  speed = 36,
  className,
  ...props
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Duplicamos los elementos para garantizar relleno continuo incluso en pantallas anchas
  const loopItems = items.length > 0 ? [...items, ...items] : [];

  useEffect(() => {
    const container = containerRef.current;
    if (!container || loopItems.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    let offset = 0;
    let inView = true;
    let paused = false;
    let resumeTimer: number | null = null;

    let containerW = container.clientWidth || 360;
    let cardW = 190;
    let gap = 18;
    let step = cardW + gap;
    let totalW = step * loopItems.length;

    const drag = {
      active: false,
      axis: 'none' as 'none' | 'x' | 'y',
      startX: 0,
      startY: 0,
      startOffset: 0,
    };

    const normalizeOffset = (val: number) => {
      if (totalW <= 0) return 0;
      let next = val % totalW;
      if (next < 0) next += totalW;
      return next;
    };

    const measure = () => {
      containerW = container.clientWidth || 360;
      const firstCard = cardsRef.current[0];
      cardW = firstCard ? firstCard.offsetWidth : containerW < 640 ? 176 : 220;
      gap = containerW < 640 ? 18 : containerW < 1024 ? 22 : 26;
      step = cardW + gap;
      totalW = step * loopItems.length;
    };

    const render = () => {
      const halfSpan = Math.max(containerW * 0.55, 220);
      const maxDrop = (containerW < 640 ? 28 : 38) * bend;
      const maxTilt = (containerW < 640 ? 9 : 11) * bend;

      for (let i = 0; i < loopItems.length; i++) {
        const el = cardsRef.current[i];
        if (!el) continue;

        let x = (i * step - offset) % totalW;
        if (x < 0) x += totalW;
        if (x > totalW / 2) x -= totalW;

        const norm = Math.max(-1.4, Math.min(1.4, x / halfSpan));
        const y = norm * norm * maxDrop;
        const rot = norm * maxTilt;
        const scale = 1 - Math.min(0.08, Math.abs(norm) * 0.055);

        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
      }
    };

    const scheduleResume = (delayMs = 1200) => {
      if (resumeTimer !== null) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
        resumeTimer = null;
      }, delayMs);
    };

    // Gestos táctiles nativos (deja pasar scroll vertical y bordes 32px para swipe-back iOS)
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (t.clientX < 32 || t.clientX > window.innerWidth - 32) return;
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      paused = true;
      drag.active = true;
      drag.axis = 'none';
      drag.startX = t.clientX;
      drag.startY = t.clientY;
      drag.startOffset = offset;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!drag.active || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - drag.startX;
      const dy = t.clientY - drag.startY;

      if (drag.axis === 'none') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }

      if (drag.axis === 'x') {
        if (e.cancelable) e.preventDefault();
        offset = normalizeOffset(drag.startOffset - dx);
        render();
      }
    };

    const onTouchEnd = () => {
      if (!drag.active) return;
      const wasHorizontal = drag.axis === 'x';
      drag.active = false;
      drag.axis = 'none';
      scheduleResume(wasHorizontal ? 1400 : 400);
    };

    // Arrastre con ratón en ordenador
    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      paused = true;
      drag.active = true;
      drag.axis = 'x';
      drag.startX = e.clientX;
      drag.startOffset = offset;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!drag.active || drag.axis !== 'x') return;
      const dx = e.clientX - drag.startX;
      offset = normalizeOffset(drag.startOffset - dx);
      render();
    };

    const onMouseUp = () => {
      if (!drag.active) return;
      drag.active = false;
      drag.axis = 'none';
      scheduleResume(1000);
    };

    measure();
    render();

    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    ro.observe(container);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);
    }

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onTouchEnd, { passive: true });
    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    if (!prefersReduced) {
      const tick = (now: number) => {
        const dt = Math.min(now - lastTime, 50);
        lastTime = now;
        if (inView && !paused && !drag.active && totalW > 0) {
          offset = normalizeOffset(offset + (speed * dt) / 1000);
          render();
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimer !== null) window.clearTimeout(resumeTimer);
      ro.disconnect();
      io?.disconnect();
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      container.removeEventListener('touchcancel', onTouchEnd);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [loopItems.length, bend, speed]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      aria-hidden="true"
      className={cn(
        'relative w-full h-[250px] sm:h-[295px] md:h-[310px] overflow-hidden select-none cursor-grab active:cursor-grabbing',
        className
      )}
      {...props}
    >
      {loopItems.map((item, idx) => (
        <div
          key={`${item.image}-${idx}`}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
          style={{ willChange: 'transform' }}
          className="pointer-events-none absolute left-1/2 top-4 sm:top-5 -ml-[86px] sm:-ml-[104px] md:-ml-[112px] w-[172px] sm:w-[208px] md:w-[224px] aspect-[4/4.6] rounded-2xl overflow-hidden border-[1.5px] border-[#0d0b0a] bg-[#0d0b0a] shadow-[0_14px_30px_rgba(13,11,10,0.18)]"
        >
          <img
            src={item.imageMobile ?? item.image}
            srcSet={
              item.imageMobile
                ? `${item.imageMobile} 640w, ${item.image} 1200w`
                : undefined
            }
            sizes="(max-width: 639px) 172px, (max-width: 1023px) 208px, 224px"
            alt={item.alt}
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default CircularGallery;
