import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n';

/**
 * Tres pasos en horizontal (móvil compacto en 1 fila; tablet/desktop con texto).
 * Ilustraciones SVG artesanales a medida en burdeos y dorado + jerarquía H2/H3 clara.
 */

function OrderNoteIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="size-7 sm:size-8"
    >
      {/* Hoja de comanda */}
      <path
        d="M10 6.5h13.5L27 10v19.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 9 29.5V8a1.5 1.5 0 0 1 1-1.5Z"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M23 6.5V10.5H27"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Líneas de pedido */}
      <path
        d="M13 15.5h10M13 20h7.5"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Sello dorado de confirmación */}
      <circle cx="22.5" cy="24.5" r="3.5" fill="#EDE6DC" stroke="#9E7A53" strokeWidth="1.35" />
      <path
        d="m21.1 24.5 1 1 2-2"
        stroke="#9E7A53"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ButcherPrepIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="size-7 sm:size-8"
    >
      {/* Hoja de cuchillo de carnicero artesanal */}
      <path
        d="M7 22.5 19.5 10c1.4-1.4 3.6-1.4 5 0l3.5 3.5c.8.8.8 2 0 2.8L17.5 26.8a3.2 3.2 0 0 1-4.5 0L7 22.5Z"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Mango */}
      <path
        d="m23.8 11.4 3.4-3.4a1.5 1.5 0 0 1 2.1 2.1l-3.4 3.4"
        stroke="#9E7A53"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Remache dorado */}
      <circle cx="19.5" cy="15.5" r="1.15" fill="#9E7A53" />
      {/* Base / tabla de corte */}
      <path
        d="M6.5 29.5h23"
        stroke="#9E7A53"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HandoverIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="size-7 sm:size-8"
    >
      {/* Paquete / bolsa artesanal de carnicería */}
      <path
        d="M8.5 13.5h19l-1.3 15a2 2 0 0 1-2 1.8H11.8a2 2 0 0 1-2-1.8l-1.3-15Z"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Asa */}
      <path
        d="M13.5 13.5V11a4.5 4.5 0 0 1 9 0v2.5"
        stroke="#6D0E18"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Precinto / cinta dorada */}
      <path
        d="M14.5 21.5h7"
        stroke="#9E7A53"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="18" cy="21.5" r="2.1" fill="#EDE6DC" stroke="#9E7A53" strokeWidth="1.35" />
    </svg>
  );
}

interface StepItem {
  n: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

const STEPS: StepItem[] = [
  {
    n: '01',
    title: 'Nos envías tu pedido',
    desc: 'Nos escribes con lo que necesite tu cocina.',
    icon: <OrderNoteIcon />,
  },
  {
    n: '02',
    title: 'Lo preparamos',
    desc: 'Al momento, con la frescura y el cuidado de siempre.',
    icon: <ButcherPrepIcon />,
  },
  {
    n: '03',
    title: 'Te lo llevamos o vienes',
    desc: 'Entrega directa en tu restaurante o recogida en la carnicería.',
    icon: <HandoverIcon />,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HospitalitySteps() {
  const reduce = useReducedMotion();
  const { t } = useI18n();

  const localizedSteps = STEPS.map((step, idx) => ({
    ...step,
    title: t.hospitality.steps[idx]?.title ?? step.title,
    desc: t.hospitality.steps[idx]?.desc ?? step.desc,
  }));

  return (
    <section
      className="bg-paper-alt py-14 sm:py-20 border-y border-hairline"
      aria-labelledby="como-trabajamos"
    >
      <div className="site-rail">
        <div className="mb-10 sm:mb-14">
          <h2
            id="como-trabajamos"
            className="t-h2 text-ink"
          >
            {t.hospitality.stepsTitle}
          </h2>
        </div>

        <div className="relative">
          {/* Línea conectora horizontal detrás de las tarjetas de icono */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
            style={{ originX: 0 }}
            className="absolute top-6 sm:top-7 left-[16.666%] right-[16.666%] h-px bg-gold/40"
          />

          <ol className="relative grid grid-cols-3 gap-3 sm:gap-8 md:gap-12">
            {localizedSteps.map(({ n, title, desc, icon }, index) => (
              <motion.li
                key={n}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: reduce ? 0 : 0.08 + index * 0.1,
                }}
                className="flex flex-col items-center text-center gap-3 sm:gap-4"
              >
                <div className="relative z-10 flex items-center justify-center size-12 sm:size-14 rounded-2xl bg-paper border border-ink/10 shadow-[0_2px_10px_rgba(22,18,17,0.04)]">
                  {icon}
                  <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-paper-alt border border-gold/40 font-sans text-[11px] font-semibold tracking-[0.04em] text-gold leading-none">
                    {n}
                  </span>
                </div>

                <h3 className="t-h4 text-ink px-0.5">
                  {title}
                </h3>

                {/* Descripción solo en tablet y ordenador para mantener el móvil limpio */}
                <p className="hidden md:block t-body text-ink-muted max-w-[26ch]">
                  {desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
