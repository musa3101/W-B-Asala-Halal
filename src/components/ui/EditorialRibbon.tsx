import { Fragment, useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n';

/**
 * Icono minimalista de cuchilla de carnicero (separador artesanal de carnicería, cero estrellas genéricas).
 */
function ButcherCleaverIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="ribbon-sep-icon"
    >
      {/* Hoja de cuchilla de carnicero */}
      <path
        d="M3.5 14.2 12.8 5c.9-.9 2.3-.9 3.2 0l2.1 2.1c.5.5.5 1.3 0 1.8l-7.2 7.2a2.2 2.2 0 0 1-3.1 0l-4.3-1.9Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Orificio clásico de la hoja */}
      <circle cx="7.4" cy="13.2" r="1" fill="currentColor" />
      {/* Mango */}
      <path
        d="m16.2 6.6 2.8-2.8a1.2 1.2 0 0 1 1.7 1.7l-2.8 2.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const RIBBON_STYLES = `
.ribbon-section {
  --ribbon-bg: #8E101E;
  --ribbon-fg: #FFFDF9;
  --ribbon-sep: #F6D58E;
  position: relative;
  width: 100%;
  background: linear-gradient(180deg, #9E1424 0%, #860E1C 100%);
  color: var(--ribbon-fg);
  overflow: hidden;
  overflow-x: clip;
  padding: clamp(12px, 1.5vw, 17px) 0;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
  border-bottom: 1px solid rgba(22, 18, 17, 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.18);
  user-select: none;
  contain: layout style paint;
}

.ribbon-section::before,
.ribbon-section::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: clamp(24px, 5.5vw, 88px);
  z-index: 2;
  pointer-events: none;
}

.ribbon-section::before {
  left: 0;
  background: linear-gradient(90deg, var(--ribbon-bg) 0%, rgba(142, 16, 30, 0) 100%);
}

.ribbon-section::after {
  right: 0;
  background: linear-gradient(270deg, var(--ribbon-bg) 0%, rgba(142, 16, 30, 0) 100%);
}

.ribbon-viewport {
  width: 100%;
  overflow: hidden;
}

.ribbon-track {
  display: flex;
  align-items: center;
  width: max-content;
  will-change: transform;
}

.ribbon-group {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: clamp(22px, 3vw, 40px);
  padding-right: clamp(22px, 3vw, 40px);
}

.ribbon-item {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 500;
  font-optical-sizing: auto;
  font-variation-settings: "opsz" 32, "SOFT" 50;
  font-size: clamp(0.95rem, 1.35vw, 1.15rem);
  letter-spacing: 0.015em;
  color: var(--ribbon-fg);
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.22);
  white-space: nowrap;
  line-height: 1.2;
}

html[lang="ar"] .ribbon-item {
  font-style: normal;
  font-weight: 600;
}

.ribbon-sep {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ribbon-sep);
  filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.25));
  flex-shrink: 0;
}

.ribbon-sep-icon {
  width: clamp(15px, 1.5vw, 18px);
  height: clamp(15px, 1.5vw, 18px);
}

@media (prefers-reduced-motion: reduce) {
  .ribbon-track {
    transform: none !important;
  }
}
`;

export default function EditorialRibbon() {
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstGroupRef = useRef<HTMLDivElement | null>(null);
  const [copies, setCopies] = useState(3);

  const items = t.ribbon.items;
  const isRtl = locale === 'ar';

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!section || !track || !firstGroup) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let groupWidth = 0;

    const measure = () => {
      const w = firstGroup.getBoundingClientRect().width;
      if (w > 0) {
        groupWidth = w;
        const needed = Math.max(2, Math.ceil((window.innerWidth * 2) / w) + 1);
        setCopies((prev) => (prev === needed ? prev : needed));
      }
    };

    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }

    const ro = new ResizeObserver(measure);
    ro.observe(firstGroup);
    window.addEventListener('resize', measure, { passive: true });

    if (reducedMotion) {
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', measure);
      };
    }

    let x = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let isVisible = true;
    let isHovered = false;
    let rafId: number | null = null;

    const baseSpeedPxPerSec = 58;

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-220, Math.min(220, scrollBoost + dy * 1.1));
    };
    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    section.addEventListener('mouseenter', onEnter);
    section.addEventListener('mouseleave', onLeave);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!groupWidth) measure();

      scrollBoost *= Math.pow(0.08, dt);
      const speed = (isHovered ? baseSpeedPxPerSec * 0.25 : baseSpeedPxPerSec) + scrollBoost;

      if (groupWidth > 0) {
        x -= speed * dt;
        if (x <= -groupWidth) x += groupWidth;
        if (x > 0) x -= groupWidth;
        track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }

      if (isVisible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    rafId = window.requestAnimationFrame(tick);

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible && rafId === null) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          }
        },
        { rootMargin: '80px 0px' }
      );
      io.observe(section);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      section.removeEventListener('mouseenter', onEnter);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      id="ribbon-section"
      className="ribbon-section"
      aria-label={t.ribbon.ariaLabel}
    >
      <style>{RIBBON_STYLES}</style>
      <div className="ribbon-viewport" dir="ltr">
        <div ref={trackRef} className="ribbon-track">
          {Array.from({ length: copies }).map((_, copyIdx) => (
            <div
              key={copyIdx}
              ref={copyIdx === 0 ? firstGroupRef : undefined}
              aria-hidden={copyIdx > 0 ? true : undefined}
              className="ribbon-group"
            >
              {items.map((text, itemIdx) => (
                <Fragment key={`${copyIdx}-${itemIdx}`}>
                  <span className="ribbon-item" dir={isRtl ? 'rtl' : 'ltr'}>
                    {text}
                  </span>
                  <span className="ribbon-sep" aria-hidden="true">
                    <ButcherCleaverIcon />
                  </span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
