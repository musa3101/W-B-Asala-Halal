import { useEffect, useRef, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import { TextRoll } from './ui/text-roll';

/**
 * Sección «Cómo trabajamos» en /mayoristas:
 * - 100% animaciones GPU en CSS puro (solo transform + opacity, sin setInterval ni re-renders React)
 *   para fluidez constante de 60/120 fps en Safari iOS incluso haciendo scroll.
 * - Arriba: resumen visual horizontal de los 3 iconos (sin badges 01/02/03) con progreso vivo 1 -> 2 -> 3.
 * - Abajo: recorrido vertical detallado con aparición progresiva vía IntersectionObserver ligero.
 */

function OrderNoteIcon({ className = 'size-6 sm:size-7 md:size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M13 8.5H10.5A2.5 2.5 0 0 0 8 11v17.5A2.5 2.5 0 0 0 10.5 31h15a2.5 2.5 0 0 0 2.5-2.5V11a2.5 2.5 0 0 0-2.5-2.5H23"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 7.2a2.8 2.8 0 0 1 5.6 0H22a1 1 0 0 1 1 1v2.3a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1V8.2a1 1 0 0 1 1-1h1.2Z"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 16.5h6.5M12.5 21.2h2M12.5 26h10.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="m17.2 20.5 2.6 2.8 5.2-6.8"
        stroke="#9E7A53"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlatformOrderIcon({ className = 'size-6 sm:size-7 md:size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <rect
        x="9.5"
        y="5.5"
        width="17"
        height="25"
        rx="3"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 9.2h7"
        stroke="#9E7A53"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M13 14.5h10M13 18.8h6.5M13 23h4.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="m19.5 22.8 2 2 3.8-4.6"
        stroke="#9E7A53"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 27.5h4"
        stroke="#6D0E18"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ButcherPrepIcon({ className = 'size-6 sm:size-7 md:size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7.5 19.8 18.8 8.5a2 2 0 0 1 2.8 0l5.6 5.6a2 2 0 0 1 0 2.8L17.6 26.5a2.5 2.5 0 0 1-3.5 0l-6.6-6.7Z"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m23.8 11.2 4-4a1.65 1.65 0 0 1 2.35 2.35l-4 4"
        stroke="#9E7A53"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="19.5" r="1.35" stroke="#9E7A53" strokeWidth="1.5" />
      <path
        d="M6.5 30h23"
        stroke="#9E7A53"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface StepItem {
  n: string;
  id: string;
  title: string;
  desc: string;
  icon: ReactNode;
  delayClass: string;
}

const STEPS: StepItem[] = [
  {
    n: '01',
    id: 'paso-01',
    title: 'Solicita tu acceso',
    desc: 'Si tienes un restaurante o negocio de hostelería, rellena el formulario que encontrarás a continuación. Nos pondremos en contacto contigo para gestionar tu alta y facilitarte el acceso a nuestra plataforma privada de pedidos.',
    icon: <OrderNoteIcon />,
    delayClass: 'hs-delay-0',
  },
  {
    n: '02',
    id: 'paso-02',
    title: 'Realiza tus pedidos',
    desc: 'Una vez tengas tu cuenta, podrás acceder a nuestro catálogo, seleccionar los productos que necesitas y enviarnos tus pedidos directamente desde la plataforma. También podrás consultar tus pedidos anteriores y repetirlos cuando lo necesites.',
    icon: <PlatformOrderIcon />,
    delayClass: 'hs-delay-1',
  },
  {
    n: '03',
    id: 'paso-03',
    title: 'Lo preparamos para ti',
    desc: 'Recibimos tu pedido directamente en nuestra carnicería y nos encargamos de prepararlo. Una vez esté listo, podrás pasar a recogerlo en nuestro establecimiento.',
    icon: <ButcherPrepIcon />,
    delayClass: 'hs-delay-2',
  },
];

export default function HospitalitySteps() {
  const { t } = useI18n();
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>('.hs-reveal'));
    if (!cards.length) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      cards.forEach((el) => {
        el.dataset.visible = 'true';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -24px 0px' }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const localizedSteps = STEPS.map((step, idx) => ({
    ...step,
    title: t.hospitality.steps[idx]?.title ?? step.title,
    desc: t.hospitality.steps[idx]?.desc ?? step.desc,
  }));

  return (
    <section
      data-zone="wholesale-steps"
      className="bg-paper-alt pt-14 pb-16 sm:pt-20 sm:pb-24 border-t border-hairline"
      aria-labelledby="como-trabajamos"
    >
      <div className="site-rail">
        <div className="mb-12 sm:mb-16">
          <h2 id="como-trabajamos" className="t-h2 text-ink">
            <TextRoll>{t.hospitality.stepsTitle}</TextRoll>
          </h2>
        </div>

        {/* 1. Resumen visual rápido en horizontal con progreso GPU 1 -> 2 -> 3 */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-6 sm:top-7 md:top-8 left-[16.666%] right-[16.666%] h-[1.5px] bg-ink/15 overflow-hidden"
          >
            <div className="hs-progress-x h-full w-full bg-burgundy/70 origin-left rtl:origin-right" />
          </div>

          <ol className="relative grid grid-cols-3 gap-3 sm:gap-8 md:gap-12">
            {localizedSteps.map(({ n, id, title, icon, delayClass }) => (
              <li key={`summary-${n}`} className="min-w-0">
                <a
                  href={`#${id}`}
                  className="group flex flex-col items-center text-center gap-3 sm:gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 py-1 active:scale-[0.97] transition-transform duration-150 ease-out"
                >
                  <div
                    data-zone="wholesale-step-icon"
                    className={`hs-step-lift ${delayClass} relative z-10 flex items-center justify-center size-12 sm:size-14 md:size-16 rounded-2xl bg-paper border-[1.5px] border-[#18A352]/75 shadow-[0_4px_12px_rgba(22,18,17,0.06)]`}
                  >
                    {/* Aro verde bandera de Marruecos pre-pintado: solo anima opacity en GPU (0 repaints) */}
                    <span
                      aria-hidden="true"
                      className={`hs-step-glow ${delayClass} pointer-events-none absolute -inset-[1.5px] rounded-2xl border-[1.5px] border-[#18A352] shadow-[0_0_0_4px_rgba(24,163,82,0.16)]`}
                    />
                    {icon}
                  </div>

                  <span className="font-serif font-semibold text-[13px] leading-snug sm:text-base md:text-lg text-ink group-hover:text-burgundy transition-colors duration-150 px-0.5 text-balance break-words">
                    {title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* 2. Explicación detallada progresiva al hacer scroll */}
        <div className="relative max-w-3xl mx-auto mt-16 sm:mt-20">
          {/* Línea vertical conectora con progreso GPU */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 start-5 sm:start-7 w-[1.5px] bg-ink/15 overflow-hidden"
          >
            <div className="hs-progress-y w-full h-full bg-burgundy/70 origin-top" />
          </div>

          <ol ref={listRef} className="relative space-y-8 sm:space-y-10">
            {localizedSteps.map(({ n, id, title, desc, icon, delayClass }) => (
              <li
                key={id}
                id={id}
                className="hs-reveal relative flex items-start gap-4 sm:gap-6 scroll-mt-24"
              >
                {/* Nodo limpio con icono y borde verde bandera de Marruecos */}
                <div
                  data-zone="wholesale-step-icon"
                  className={`hs-step-lift ${delayClass} relative z-10 flex items-center justify-center size-10 sm:size-14 rounded-2xl bg-paper border-[1.5px] border-[#18A352]/75 shadow-[0_4px_12px_rgba(22,18,17,0.06)] shrink-0 mt-1`}
                >
                  <span
                    aria-hidden="true"
                    className={`hs-step-glow ${delayClass} pointer-events-none absolute -inset-[1.5px] rounded-2xl border-[1.5px] border-[#18A352] shadow-[0_0_0_4px_rgba(24,163,82,0.16)]`}
                  />
                  <div className="scale-75 sm:scale-95 flex items-center justify-center">
                    {icon}
                  </div>
                </div>

                {/* Tarjeta editorial con bordes definidos + halo activo 100% GPU */}
                <div data-zone="wholesale-step-card" className="relative flex-1 min-w-0 rounded-2xl bg-[#FAF7F2] border border-ink/20 shadow-[0_6px_18px_rgba(22,18,17,0.04)] p-6 sm:p-8">
                  <span
                    aria-hidden="true"
                    className={`hs-step-glow ${delayClass} pointer-events-none absolute -inset-px rounded-2xl border-[1.5px] border-burgundy/55`}
                  />
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-gold tabular-nums">
                      {n}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-gold/50" />
                  </div>
                  <h3 className="t-h3 text-ink mb-2.5">
                    {title}
                  </h3>
                  <p className="t-body text-ink-muted leading-relaxed">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
