import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n';
import { TextRoll } from './ui/text-roll';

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
      className="size-6 sm:size-7 md:size-8"
    >
      {/* Portapapeles (vectorizado de pedidos.png) */}
      <path
        d="M13 8.5H10.5A2.5 2.5 0 0 0 8 11v17.5A2.5 2.5 0 0 0 10.5 31h15a2.5 2.5 0 0 0 2.5-2.5V11a2.5 2.5 0 0 0-2.5-2.5H23"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Clip superior con arco */}
      <path
        d="M15.2 7.2a2.8 2.8 0 0 1 5.6 0H22a1 1 0 0 1 1 1v2.3a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1V8.2a1 1 0 0 1 1-1h1.2Z"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Líneas de pedido */}
      <path
        d="M12.5 16.5h6.5M12.5 21.2h2M12.5 26h10.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Check de confirmación en dorado */}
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

function ButcherPrepIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="size-6 sm:size-7 md:size-8"
    >
      {/* Hoja de cuchillo de carnicero (cleaver) en línea limpia */}
      <path
        d="M7.5 19.8 18.8 8.5a2 2 0 0 1 2.8 0l5.6 5.6a2 2 0 0 1 0 2.8L17.6 26.5a2.5 2.5 0 0 1-3.5 0l-6.6-6.7Z"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mango del cuchillo */}
      <path
        d="m23.8 11.2 4-4a1.65 1.65 0 0 1 2.35 2.35l-4 4"
        stroke="#9E7A53"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Orificio característico de hoja de carnicero */}
      <circle cx="13.5" cy="19.5" r="1.35" stroke="#9E7A53" strokeWidth="1.5" />
      {/* Tabla de corte inferior */}
      <path
        d="M6.5 30h23"
        stroke="#9E7A53"
        strokeWidth="1.65"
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
      className="size-6 sm:size-7 md:size-8 rtl:-scale-x-100"
    >
      {/* Caja de reparto trasera (vectorizado de recoger-envios.png) */}
      <path
        d="M5.5 24.5V11a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2v13.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cabina delantera */}
      <path
        d="M21 12.5h3.2a2.5 2.5 0 0 1 2.1 1.15l2.2 3.35 2.1.95a1.8 1.8 0 0 1 1.05 1.65v3.4a1.5 1.5 0 0 1-1.5 1.5H28.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ventana de cabina */}
      <path
        d="M22.8 14.8h1.8l2 2.9h-3.8v-2.9Z"
        stroke="#9E7A53"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Base / parachoques inferior */}
      <path
        d="M7.5 24.5H5a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h16M13.5 24.5h9.5"
        stroke="#6D0E18"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rueda trasera */}
      <circle cx="10.5" cy="25" r="3" stroke="#6D0E18" strokeWidth="1.65" fill="#F6F2EC" />
      <circle cx="10.5" cy="25" r="1.1" fill="#9E7A53" />
      {/* Rueda delantera */}
      <circle cx="25.8" cy="25" r="3" stroke="#6D0E18" strokeWidth="1.65" fill="#F6F2EC" />
      <circle cx="25.8" cy="25" r="1.1" fill="#9E7A53" />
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
            <TextRoll>{t.hospitality.stepsTitle}</TextRoll>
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
            style={{ originX: 0.5 }}
            className="absolute top-6 sm:top-7 md:top-8 left-[16.666%] right-[16.666%] h-px bg-gold/40"
          />

          <ol className="relative grid grid-cols-3 gap-2.5 sm:gap-8 md:gap-12">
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
                className="flex flex-col items-center text-center gap-2.5 sm:gap-4 min-w-0"
              >
                <div className="relative z-10 flex items-center justify-center size-12 sm:size-14 md:size-16 rounded-2xl bg-paper border border-ink/10 shadow-[0_4px_14px_rgba(22,18,17,0.05)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  {icon}
                  <span className="absolute -top-2 -end-2 px-1.5 py-0.5 rounded-full bg-paper-alt border border-gold/45 font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] text-ink-muted leading-none tabular-nums">
                    {n}
                  </span>
                </div>

                <h3 className="font-serif font-semibold text-[14px] leading-snug sm:text-lg md:text-xl text-ink px-0.5 text-balance break-words">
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
