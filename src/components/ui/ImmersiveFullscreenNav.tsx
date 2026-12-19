import gsap from 'gsap';
import type { MouseEvent, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import { LOCALES, useI18n, type Locale } from '../../i18n';
import { lockScroll, unlockScroll } from '../../lib/scrollLock';
import { normalizePath } from '../../lib/navMemory';

const LOCALE_FLAG_COLORS: Record<Locale, readonly [string, string]> = {
  es: ['#E63946', '#F4C430'],
  fr: ['#5B8DEF', '#E63946'],
  ar: ['#E63946', '#22B563'],
  en: ['#5B8DEF', '#E63946'],
};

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
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  if (reduced) {
    return (
      <a
        href={href}
        tabIndex={tabIndex}
        onClick={onClick}
        className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101014] touch-manipulation"
      >
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      tabIndex={tabIndex}
      onClick={onClick}
      className="group/link-hover inline-block no-underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101014] touch-manipulation"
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
  overlayBg = '#2B070C',
  clipOrigin = 'left',
}: ImmersiveNavProps) {
  const { locale, t, setLocale } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const translatedLinks = [
    { label: t.nav.home, href: '/#inicio' },
    { label: t.nav.about, href: '/#nosotros' },
    { label: t.nav.products, href: '/#productos' },
    { label: t.footer.navCatalog, href: '/catalogo' },
    { label: t.nav.store, href: '/mas-que-carne' },
    { label: t.nav.contact, href: '/#contacto' },
  ];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLElement | null>(null);
  const linksWrapperRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);
  const isAnimatingRef = useRef(false);
  const linksRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const reduceMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

  const isReducedMotion = reduceMotion();
  const { closedInitial, open: openClipPath, closedFinal } = CLIPS[clipOrigin] ?? CLIPS.left;
  const openDuration = 0.55;
  const closeDuration = 0.45;

  useEffect(() => {
    if (!transparentHeader) return;
    const onScroll = () => {
      const aboutEl = document.getElementById('nosotros');
      if (aboutEl) {
        const headerH = window.innerWidth >= 768 ? 80 : 64;
        setIsScrolled(aboutEl.getBoundingClientRect().top <= headerH + 8);
      } else {
        setIsScrolled(window.scrollY > window.innerHeight * 0.85);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [transparentHeader]);

  useEffect(() => {
    if (!isLangMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLangMenuOpen]);

  const onOpenMenu = () => {
    setIsLangMenuOpen(false);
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
      ease: 'power3.out',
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
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.045,
        delay: 0.18,
      }
    );

    gsap.fromTo(
      ctaRef.current,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
        delay: 0.32,
      }
    );
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    return () => {
      unlockScroll();
    };
  }, [isOpen]);

  const handleMenuLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    try {
      const url = new URL(href, window.location.href);
      const samePage = normalizePath(url.pathname) === normalizePath(window.location.pathname);

      if (samePage && url.hash) {
        const targetEl = document.getElementById(url.hash.slice(1));
        if (targetEl) {
          event.preventDefault();
          onCloseMenu();
          // Esperar al desbloqueo de scroll del body antes de desplazar al destino
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              targetEl.scrollIntoView({
                behavior: reduceMotion() ? 'auto' : 'smooth',
                block: 'start',
              });
              window.history.replaceState(null, '', url.hash);
            });
          });
          return;
        }
      }
    } catch {
      // Continuar con navegación estándar
    }

    onCloseMenu();
  };

  useFocusTrap({
    active: isOpen,
    containerRef: rootRef,
    initialFocusRef: toggleButtonRef,
    onEscape: onCloseMenu,
  });

  const showSolidBar = !isOpen && (!transparentHeader || isScrolled);

  return (
    <div ref={rootRef}>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-70 safe-top transition-[background-color,backdrop-filter] duration-300 ease-out ${
          showSolidBar
            ? 'bg-[#0d0b0a]/95 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="site-rail h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={isOpen ? onCloseMenu : undefined}
            className="relative flex items-center shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label={brandFullName}
          >
            <img
              src="/brand/asalam-isotipo-color-160w.webp"
              srcSet="/brand/asalam-isotipo-color-160w.webp 160w, /brand/asalam-isotipo-color-sin-fondo.webp 651w"
              sizes="64px"
              alt="Asalam Halal"
              width={64}
              height={44}
              className="h-9 sm:h-10 w-auto object-contain brightness-[1.45] saturate-125"
              fetchPriority="high"
              decoding="async"
            />
          </a>

          <div className="flex items-center gap-6">
            {/* Selector desplegable minimalista en tablet y ordenador (muestra solo el activo y despliega los demás) */}
            {(() => {
              const activeMeta = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
              const [activeFirstColor, activeSecondColor] = LOCALE_FLAG_COLORS[activeMeta.code];
              const [activeFirstChar, activeSecondChar] = activeMeta.short;
              const otherLocales = LOCALES.filter((item) => item.code !== locale);

              return (
                <div
                  ref={langMenuRef}
                  dir="ltr"
                  className="hidden md:block relative"
                >
                  <button
                    type="button"
                    aria-label={t.nav.chooseLanguage}
                    aria-haspopup="listbox"
                    aria-expanded={isLangMenuOpen}
                    title={activeMeta.nativeName}
                    onClick={() => setIsLangMenuOpen((prev) => !prev)}
                    className="min-h-[44px] min-w-[44px] px-2 inline-flex items-center justify-center gap-1.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer touch-manipulation active:scale-95 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C]"
                  >
                    <span className="border-b-[1.5px] border-[#B91C2C] pb-0.5">
                      <span style={{ color: activeFirstColor }}>{activeFirstChar}</span>
                      <span style={{ color: activeSecondColor }}>{activeSecondChar}</span>
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`size-2.5 text-white/45 transition-transform duration-200 motion-reduce:transition-none ${
                        isLangMenuOpen ? 'rotate-180 text-white/80' : ''
                      }`}
                    >
                      <path
                        d="M2.5 4.5L6 8L9.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div
                    role="listbox"
                    aria-label={t.nav.chooseLanguage}
                    aria-hidden={!isLangMenuOpen}
                    className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+4px)] min-w-[54px] rounded-lg border border-white/10 bg-[#0d0b0a]/95 backdrop-blur-md p-1 shadow-xl shadow-black/50 flex flex-col gap-0.5 origin-top transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                      isLangMenuOpen
                        ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                    }`}
                  >
                    {otherLocales.map((item) => {
                      const [firstColor, secondColor] = LOCALE_FLAG_COLORS[item.code];
                      const [firstChar, secondChar] = item.short;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="option"
                          aria-selected={false}
                          tabIndex={isLangMenuOpen ? 0 : -1}
                          title={item.nativeName}
                          onClick={() => {
                            setLocale(item.code);
                            setIsLangMenuOpen(false);
                          }}
                          className="min-h-[38px] min-w-[44px] inline-flex items-center justify-center rounded-md text-[11px] font-medium uppercase tracking-[0.16em] opacity-75 hover:opacity-100 hover:bg-white/[0.06] transition-[opacity,background-color] duration-150 cursor-pointer touch-manipulation active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C]"
                        >
                          <span style={{ color: firstColor }}>{firstChar}</span>
                          <span style={{ color: secondColor }}>{secondChar}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={onToggleMenu}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isOpen}
              className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 px-2 -me-2 rounded-md touch-manipulation active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C]"
            >
              <span
                className={`block h-[2px] w-full rounded-full bg-[#B91C2C] transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                  isOpen ? 'translate-y-[8px] rotate-45' : 'translate-y-0 rotate-0'
                }`}
              />
              <span
                className={`block h-[2px] w-full rounded-full bg-[#B91C2C] transition-all duration-500 delay-150 motion-reduce:transition-none ${
                  isOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                }`}
              />
              <span
                className={`block h-[2px] w-full rounded-full bg-[#B91C2C] transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                  isOpen ? '-translate-y-[8px] -rotate-45' : 'translate-y-0 rotate-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Línea continua estilo bandera de Marruecos (solo cuando la barra sólida del header está visible) */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full bg-[#C1272D] transition-opacity duration-300 pointer-events-none ${
            showSolidBar ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="block h-full w-14 sm:w-20 mx-auto bg-[#18A352]" />
        </div>
      </header>

      {/* Panel Fullscreen editorial en Burdeos Vino (#2B070C) + GSAP clip-path */}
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
          className="flex min-h-[100dvh] w-full flex-col justify-between gap-6 px-6 sm:px-12 lg:px-24 pt-[calc(5.25rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))] text-[#F5EDE2] motion-reduce:opacity-100"
        >
          <div className="my-auto flex flex-col gap-1 sm:gap-1.5">
            {translatedLinks.map((link, index) => (
              <div
                key={link.href}
                ref={(el) => {
                  linksRef.current[index] = el;
                }}
                style={{ opacity: 0, transform: 'translateY(30px)' }}
                className="font-sans text-[2rem] sm:text-[2.9rem] lg:text-[3.6rem] font-normal tracking-tight text-[#F5EDE2] leading-[1.12]"
              >
                <NavLinkHover
                  label={link.label}
                  href={link.href}
                  charStagger={0.015}
                  reduced={isReducedMotion || locale === 'ar'}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={(e) => handleMenuLinkClick(e, link.href)}
                />
              </div>
            ))}
          </div>

          <div
            ref={ctaRef}
            style={{ opacity: 0, transform: 'translateY(16px)' }}
            className="flex flex-col items-center text-center gap-5 pt-2 pb-1"
          >
            {/* Selector tipográfico editorial en móvil: 1 toque, área táctil 44x44px */}
            <div
              role="group"
              aria-label={t.nav.chooseLanguage}
              dir="ltr"
              className="md:hidden flex items-center justify-center gap-2"
            >
              {LOCALES.map((item) => {
                const active = item.code === locale;
                const [firstColor, secondColor] = LOCALE_FLAG_COLORS[item.code];
                const [firstChar, secondChar] = item.short;
                return (
                  <button
                    key={item.code}
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    aria-pressed={active}
                    title={item.nativeName}
                    onClick={() => setLocale(item.code)}
                    className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md text-xs uppercase tracking-[0.18em] transition-opacity duration-200 cursor-pointer touch-manipulation active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C2C] ${
                      active
                        ? 'opacity-100 font-semibold'
                        : 'opacity-55 hover:opacity-100 font-medium'
                    }`}
                  >
                    <span
                      className={
                        active
                          ? 'border-b-[1.5px] border-[#B91C2C] pb-0.5'
                          : 'border-b-[1.5px] border-transparent pb-0.5'
                      }
                    >
                      <span style={{ color: firstColor }}>{firstChar}</span>
                      <span style={{ color: secondColor }}>{secondChar}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-3 w-full">
              <p className="text-xs sm:text-sm text-[#F5EDE2]/70">
                {t.nav.wholesaleQuestion}
              </p>
              <a
                href="/mayoristas"
                tabIndex={isOpen ? 0 : -1}
                onClick={onCloseMenu}
                className="inline-flex items-center justify-center gap-2.5 w-[min(100%,18.5rem)] min-h-[46px] px-7 py-2.5 rounded-full border-[1.5px] border-[#CFA05C]/75 text-xs font-medium uppercase tracking-[0.14em] text-[#F5EDE2] hover:bg-[#CFA05C]/15 active:scale-[0.98] transition-[background-color,color,transform] duration-200 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA05C]"
              >
                <span>{t.nav.wholesaleCta}</span>
                <span aria-hidden="true" className="rtl:rotate-180">→</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
