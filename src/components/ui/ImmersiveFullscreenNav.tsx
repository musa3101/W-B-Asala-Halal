import gsap from 'gsap';
import { Check, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import type { MouseEvent, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import { LOCALES, useI18n } from '../../i18n';
import { lockScroll, unlockScroll } from '../../lib/scrollLock';
import { normalizePath } from '../../lib/navMemory';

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
  const { locale, meta, t, setLocale } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const [desktopLangOpen, setDesktopLangOpen] = useState(false);
  const desktopLangRef = useRef<HTMLDivElement | null>(null);

  const translatedLinks = [
    { label: t.nav.home, href: '/#inicio' },
    { label: t.nav.about, href: '/#nosotros' },
    { label: t.nav.products, href: '/#productos' },
    { label: t.nav.contact, href: '/#contacto' },
  ];

  useEffect(() => {
    if (!desktopLangOpen) return;
    const onDown = (e: globalThis.MouseEvent | TouchEvent) => {
      if (desktopLangRef.current && !desktopLangRef.current.contains(e.target as Node)) {
        setDesktopLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopLangOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [desktopLangOpen]);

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
    setMobileLangOpen(false);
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

  const useLightHeader = isOpen || (transparentHeader && !isScrolled);
  const showSolidBar = !isOpen && (!transparentHeader || isScrolled);

  return (
    <div ref={rootRef}>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-70 safe-top transition-[background-color,backdrop-filter] duration-300 ease-out ${
          showSolidBar
            ? 'bg-paper/95 backdrop-blur-md'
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
              src="/brand/asalam-isotipo-color-sin-fondo.webp"
              alt="Asalam Halal"
              width={64}
              height={44}
              className={`h-9 sm:h-10 w-auto object-contain transition-[filter] duration-300 ${
                useLightHeader ? 'brightness-[1.45] saturate-125' : ''
              }`}
              fetchPriority="high"
              decoding="async"
            />
          </a>

          <div className="flex items-center gap-3">
            {/* Selector compacto de idioma en tablet y ordenador (en móvil vive dentro del menú) */}
            <div ref={desktopLangRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setDesktopLangOpen((v) => !v)}
                aria-label={t.nav.chooseLanguage}
                aria-expanded={desktopLangOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  useLightHeader
                    ? 'border-white/20 text-white/90 hover:border-white/45 hover:text-white bg-white/5'
                    : 'border-ink/15 text-ink hover:border-burgundy hover:text-burgundy bg-white/70'
                }`}
              >
                <Globe className="size-3.5" aria-hidden="true" />
                <span>{meta.short}</span>
              </button>

              {desktopLangOpen && (
                <div
                  role="menu"
                  aria-label={t.nav.chooseLanguage}
                  className="absolute end-0 mt-2 w-44 rounded-2xl bg-[#141110] border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.45)] p-1.5 z-80 flex flex-col gap-0.5"
                >
                  {LOCALES.map((item) => {
                    const active = item.code === locale;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          setLocale(item.code);
                          setDesktopLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#B91C2C] text-white font-medium'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
                            {item.short}
                          </span>
                          <span>{item.nativeName}</span>
                        </span>
                        {active && <Check className="size-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={onToggleMenu}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isOpen}
              className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 px-2 -me-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <span
                className={`block h-[2px] w-full rounded-full transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                  useLightHeader ? 'bg-[#B91C2C]' : 'bg-burgundy'
                } ${isOpen ? 'translate-y-[8px] rotate-45' : 'translate-y-0 rotate-0'}`}
              />
              <span
                className={`block h-[2px] w-full rounded-full transition-all duration-500 delay-150 motion-reduce:transition-none ${
                  useLightHeader ? 'bg-[#B91C2C]' : 'bg-burgundy'
                } ${isOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'}`}
              />
              <span
                className={`block h-[2px] w-full rounded-full transition-all duration-700 ease-in-out delay-150 motion-reduce:transition-none ${
                  useLightHeader ? 'bg-[#B91C2C]' : 'bg-burgundy'
                } ${isOpen ? '-translate-y-[8px] -rotate-45' : 'translate-y-0 rotate-0'}`}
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
            {translatedLinks.map((link, index) => (
              <div
                key={link.href}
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
            className="flex flex-col items-center text-center gap-4 pt-2 pb-1"
          >
            {/* Selector discreto de idioma dentro del menú móvil (debajo de las secciones, antes del botón mayorista) */}
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setMobileLangOpen(true)}
              className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-white/80 hover:border-white/35 hover:text-white active:scale-[0.98] transition-[border-color,color,transform] cursor-pointer"
            >
              <Globe className="size-3.5 text-[#B91C2C]" aria-hidden="true" />
              <span>{t.nav.languageLabel}:</span>
              <span className="font-semibold text-white">{meta.nativeName}</span>
              <ChevronRight className="size-3.5 opacity-65 rtl:rotate-180" aria-hidden="true" />
            </button>

            <div className="flex flex-col items-center gap-3 w-full">
              <p className="text-xs sm:text-sm text-white/60">
                {t.nav.wholesaleQuestion}
              </p>
              <a
                href="/mayoristas"
                tabIndex={isOpen ? 0 : -1}
                onClick={onCloseMenu}
                className="inline-flex items-center justify-center gap-2.5 w-[min(100%,18.5rem)] min-h-[46px] px-7 py-2.5 rounded-full border-[1.5px] border-[#B91C2C] text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#B91C2C] active:scale-[0.98] transition-[background-color,color,transform] duration-200"
              >
                <span>{t.nav.wholesaleCta}</span>
                <span aria-hidden="true" className="text-white rtl:rotate-180">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Panel lateral deslizante de idiomas en móvil (se abre al tocar y se cierra al elegir) */}
        <div
          aria-hidden={!mobileLangOpen}
          className={`md:hidden fixed inset-0 z-10 bg-[#101014] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col justify-center px-6 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] ${
            mobileLangOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full rtl:-translate-x-full pointer-events-none'
          }`}
        >
          <div className="w-full max-w-xs mx-auto flex flex-col gap-5">
            <button
              type="button"
              tabIndex={mobileLangOpen ? 0 : -1}
              onClick={() => setMobileLangOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/60 hover:text-white w-fit cursor-pointer"
            >
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
              <span>{t.nav.back}</span>
            </button>

            <p className="font-serif text-2xl font-semibold text-white">
              {t.nav.chooseLanguage}
            </p>

            <div className="flex flex-col gap-2">
              {LOCALES.map((item) => {
                const active = item.code === locale;
                return (
                  <button
                    key={item.code}
                    type="button"
                    tabIndex={mobileLangOpen ? 0 : -1}
                    onClick={() => {
                      setLocale(item.code);
                      setMobileLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-base transition-colors cursor-pointer ${
                      active
                        ? 'border-[#B91C2C] bg-[#B91C2C]/15 text-white font-semibold'
                        : 'border-white/12 bg-white/[0.03] text-white/80 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/55">
                        {item.short}
                      </span>
                      <span>{item.nativeName}</span>
                    </span>
                    {active && <Check className="size-4 text-[#B91C2C] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
