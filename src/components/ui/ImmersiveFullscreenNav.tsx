import gsap from 'gsap';
import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const isVisible = (element?: HTMLElement | null): boolean => {
  if (!element || element.hidden) return false;
  const style = window.getComputedStyle(element);
  if (style.visibility === 'hidden' || style.visibility === 'collapse') return false;
  return element.getClientRects().length > 0;
};

const getFocusableElements = (container?: HTMLElement | null): HTMLElement[] => {
  if (!container) return [];
  return (Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)) as HTMLElement[]).filter(
    isVisible
  );
};

interface UseFocusTrapParams {
  active: boolean;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  onEscape?: () => void;
}

function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }: UseFocusTrapParams) {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;

    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusInitial = () => {
      const target = initialFocusRef?.current ?? getFocusableElements(container)[0] ?? container;
      if (!(target instanceof HTMLElement)) return;
      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }
      target.focus();
    };

    const focusFrame = requestAnimationFrame(focusInitial);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscapeRef.current?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusableElements(container);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}

const CLIPS = {
  bottom: {
    closedInitial: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    closedFinal: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
  },
  top: {
    closedInitial: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    closedFinal: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
  },
  left: {
    closedInitial: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    closedFinal: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
  },
  right: {
    closedInitial: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
    open: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    closedFinal: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
  },
} as const;

const REDUCED_MOTION_FADE_DURATION = 0.2;

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ImmersiveNavProps {
  brandFullName: string;
  links: NavLinkItem[];
  transparentHeader?: boolean;
  overlayBg?: string;
  clipOrigin?: keyof typeof CLIPS;
}

function NavLinkHover({
  label,
  href,
  charStagger,
  reduced,
  tabIndex,
  onClick,
}: {
  label: string;
  href: string;
  charStagger: number;
  reduced: boolean;
  tabIndex: number;
  onClick?: () => void;
}) {
  if (reduced) {
    return (
      <a href={href} tabIndex={tabIndex} onClick={onClick} className="inline-block">
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      tabIndex={tabIndex}
      onClick={onClick}
      className="group/link-hover inline-block no-underline focus-visible:outline-none"
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="relative inline-block overflow-hidden align-middle leading-[1.24]"
      >
        {[...label].map((char, index) => (
          <span
            key={index}
            className="relative inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] group-hover/link-hover:-translate-y-[1.25em] group-focus-visible/link-hover:-translate-y-[1.25em]"
            style={{
              textShadow: '0 1.25em currentColor',
              transitionDelay: `${index * charStagger}s`,
            }}
          >
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </span>
    </a>
  );
}

export default function ImmersiveFullscreenNav({
  brandFullName,
  links,
  transparentHeader = false,
  overlayBg = '#101014',
  clipOrigin = 'left',
}: ImmersiveNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLElement | null>(null);
  const linksWrapperRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);
  const isAnimatingRef = useRef(false);
  const linksRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  const reduceMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

  const isReducedMotion = reduceMotion();
  const { closedInitial, open: openClipPath, closedFinal } = CLIPS[clipOrigin] ?? CLIPS.left;
  const openDuration = 1.1;
  const closeDuration = 1.0;

  useEffect(() => {
    if (!transparentHeader) return;
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [transparentHeader]);

  const onOpenMenu = () => {
    setIsOpen(true);
    timelineRef.current?.kill();

    gsap.set(overlayRef.current, { clipPath: closedInitial });
    gsap.set(linksWrapperRef.current, { opacity: 1, scale: 1 });

    if (reduceMotion()) {
      gsap.set(overlayRef.current, { clipPath: openClipPath, autoAlpha: 0 });
      timelineRef.current = gsap.to(overlayRef.current, {
        autoAlpha: 1,
        duration: REDUCED_MOTION_FADE_DURATION,
        ease: 'power2.out',
        onStart: () => {
          isAnimatingRef.current = true;
        },
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
      return;
    }

    const timeline = gsap.timeline({
      onStart: () => {
        isAnimatingRef.current = true;
      },
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
    timelineRef.current = timeline;

    timeline.to(overlayRef.current, {
      clipPath: openClipPath,
      duration: openDuration,
      delay: 0.12,
      ease: 'power4.inOut',
    });
  };

  const onCloseMenu = () => {
    setIsOpen(false);
    timelineRef.current?.kill();

    if (reduceMotion()) {
      gsap.set(linksWrapperRef.current, { scale: 1, opacity: 1 });
      timelineRef.current = gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: REDUCED_MOTION_FADE_DURATION,
        ease: 'power2.out',
        onStart: () => {
          isAnimatingRef.current = true;
        },
        onComplete: () => {
          isAnimatingRef.current = false;
          gsap.set(overlayRef.current, { clipPath: closedFinal });
        },
      });
      return;
    }

    const timeline = gsap.timeline({
      onStart: () => {
        isAnimatingRef.current = true;
      },
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
    timelineRef.current = timeline;

    timeline
      .to(linksWrapperRef.current, {
        scale: 0.94,
        opacity: 0.5,
        duration: 0.6,
        ease: 'power2.in',
      })
      .to(
        overlayRef.current,
        { clipPath: closedFinal, duration: closeDuration, ease: 'power4.inOut' },
        '<'
      );
  };

  const onToggleMenu = () => {
    if (isAnimatingRef.current) return;
    if (isOpen) {
      onCloseMenu();
      return;
    }
    onOpenMenu();
  };

  useEffect(() => {
    gsap.killTweensOf([...linksRef.current, ctaRef.current]);

    if (!isOpen) return;

    gsap.set(linksRef.current, { y: 30, opacity: 0 });
    gsap.set(ctaRef.current, { y: 16, opacity: 0 });

    if (reduceMotion()) {
      gsap.set([...linksRef.current, ctaRef.current], { y: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      linksRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power2.out',
        stagger: 0.065,
        delay: 0.6,
      }
    );

    gsap.fromTo(
      ctaRef.current,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.85,
      }
    );
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useFocusTrap({
    active: isOpen,
    containerRef: rootRef,
    initialFocusRef: toggleButtonRef,
    onEscape: onCloseMenu,
  });

  const useLightHeader = isOpen || (transparentHeader && !isScrolled);
  const showSolidBar = !isOpen && (!transparentHeader || isScrolled);

  return (
    <div ref={rootRef}>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-70 safe-top transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
          showSolidBar
            ? 'bg-paper/95 backdrop-blur-md hairline-b'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={isOpen ? onCloseMenu : undefined}
            className="relative flex items-center shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label={brandFullName}
          >
            <img
              src="/brand/asalam-isotipo-blanco-sin-fondo.webp"
              alt="Asalam Halal"
              width={64}
              height={44}
              className={`h-9 sm:h-10 w-auto object-contain transition-opacity duration-300 ${
                useLightHeader ? 'opacity-100' : 'opacity-0'
              }`}
              fetchPriority="high"
              decoding="async"
            />
            <img
              src="/brand/asalam-isotipo-color-sin-fondo.webp"
              alt=""
              aria-hidden="true"
              width={64}
              height={44}
              className={`h-9 sm:h-10 w-auto object-contain absolute left-0 transition-opacity duration-300 ${
                useLightHeader ? 'opacity-0' : 'opacity-100'
              }`}
              decoding="async"
            />
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={onToggleMenu}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 px-2 -mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
          >
            <span
              className={`block h-[2px] w-full rounded-full transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                useLightHeader ? 'bg-white' : 'bg-[#161211]'
              } ${isOpen ? 'translate-y-[8px] rotate-45' : 'translate-y-0 rotate-0'}`}
            />
            <span
              className={`block h-[2px] w-full rounded-full transition-all duration-500 delay-150 motion-reduce:transition-none ${
                useLightHeader ? 'bg-white' : 'bg-[#161211]'
              } ${isOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'}`}
            />
            <span
              className={`block h-[2px] w-full rounded-full transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                useLightHeader ? 'bg-white' : 'bg-[#161211]'
              } ${isOpen ? '-translate-y-[8px] -rotate-45' : 'translate-y-0 rotate-0'}`}
            />
          </button>
        </div>
      </header>

      {/* Panel Fullscreen limpio y tranquilo (21st.dev #101014 + GSAP clip-path) */}
      <nav
        ref={overlayRef}
        style={{ clipPath: closedInitial, backgroundColor: overlayBg }}
        className={`fixed inset-0 z-60 overflow-y-auto overscroll-contain ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!isOpen}
        aria-label="Menú principal"
      >
        <div
          ref={linksWrapperRef}
          className="flex min-h-[100dvh] w-full flex-col justify-between gap-8 px-6 sm:px-12 lg:px-24 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))] text-white motion-reduce:opacity-100"
        >
          <div className="my-auto flex flex-col gap-1.5 sm:gap-2">
            {links.map((link, index) => (
              <div
                key={link.label}
                ref={(el) => {
                  linksRef.current[index] = el;
                }}
                style={{ opacity: 0, transform: 'translateY(30px)' }}
                className="font-sans text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] font-normal tracking-tight text-white leading-[1.08]"
              >
                <NavLinkHover
                  label={link.label}
                  href={link.href}
                  charStagger={0.015}
                  reduced={isReducedMotion}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={onCloseMenu}
                />
              </div>
            ))}
          </div>

          <div
            ref={ctaRef}
            style={{ opacity: 0, transform: 'translateY(16px)' }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-white/10"
          >
            <p className="text-xs sm:text-sm text-white/50">
              ¿Tienes un restaurante o negocio?
            </p>
            <a
              href="/mayoristas"
              tabIndex={isOpen ? 0 : -1}
              onClick={onCloseMenu}
              className="inline-flex items-center justify-center gap-2 w-fit min-h-[44px] px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium uppercase tracking-[0.14em] text-white/90 hover:bg-white hover:text-[#101014] active:scale-[0.98] transition-[background-color,color,transform] duration-200"
            >
              <span>Acceso mayoristas</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
