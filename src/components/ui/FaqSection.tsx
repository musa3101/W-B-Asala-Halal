import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { useI18n } from '../../i18n';
import { TextRoll } from './text-roll';
import AppccSeal from './AppccSeal';

const FAQ_SLIDES = [
  {
    src: '/faq/faq-01.webp',
    alt: 'Despiece artístico de ternera halal sobre fondo oscuro',
    width: 736,
    height: 1308,
  },
  {
    src: '/faq/faq-02.webp',
    alt: 'Cortes seleccionados de ternera halal sobre papel artesanal crema',
    width: 658,
    height: 778,
  },
] as const;

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: '¿Toda la carne es 100% halal certificada?',
    answer:
      'Sí. Trabajamos únicamente con proveedores certificados halal y trazabilidad completa en ternera, cordero, pollo y elaborados propios.',
  },
  {
    question: '¿Preparáis los cortes al momento o por encargo?',
    answer:
      'Cortamos cada pieza al grosor y estilo que necesites en el mostrador. También puedes reservar tu pedido con antelación por WhatsApp o teléfono para recogerlo listo.',
  },
  {
    question: '¿Suministráis a restaurantes y hostelería en Mallorca?',
    answer:
      'Sí, servimos a restaurantes, hoteles y cocinas profesionales en Palma y toda la isla con cortes a medida y suministro regular.',
  },
  {
    question: '¿Cómo puedo consultar disponibilidad o hacer un pedido?',
    answer:
      'Puedes llamarnos directamente, escribirnos por WhatsApp o enviarnos un correo. Te confirmamos disponibilidad al momento y te lo dejamos preparado.',
  },
];

export default function FaqSection() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FAQ_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section
      id="preguntas-frecuentes"
      data-zone="faq"
      aria-label={t.faq.kicker}
      className="bg-[#141110] text-paper py-14 sm:py-18 md:py-22 border-t border-white/10"
    >
      <div className="site-rail grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Fotos editoriales con crossfade suave cada 5s (más compacto en móvil; items-start evita saltos al abrir acordeones) */}
        <div className="lg:col-span-5 w-full">
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[460px] lg:max-w-none overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b0a] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-[16/10] lg:aspect-[4/5]">
            {FAQ_SLIDES.map((slide, idx) => {
              const isActive = prefersReducedMotion ? idx === 0 : idx === activeSlide;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={!isActive}
                  className={cn(
                    'absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none',
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none',
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Columna de cabecera + acordeón limpio */}
        <div className="lg:col-span-7 flex flex-col">
          <h2 className="t-h2 text-paper">
            <TextRoll>{t.faq.kicker}</TextRoll>
          </h2>
          <p className="t-lead font-medium text-gold-light mt-1.5">
            {t.faq.title}
          </p>
          <p className="t-body text-paper/75 mt-2 pb-6 max-w-[46ch]">
            {t.faq.subtitle}
          </p>

          <div className="border-t border-white/12">
            {t.faq.items.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div key={faq.question} className="border-b border-white/12">
                  <h3 className="font-sans">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full py-5 min-h-[52px] flex items-center justify-between gap-4 text-left cursor-pointer group rounded-sm focus-visible:outline-2 focus-visible:outline-gold-light focus-visible:outline-offset-2"
                    >
                      <span className="text-base sm:text-[1.0625rem] font-medium text-paper group-hover:text-gold-light group-focus-visible:text-gold-light transition-colors leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-5 text-paper/70 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:text-gold-light group-focus-visible:text-gold-light',
                          isOpen && 'rotate-180 text-gold-light'
                        )}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
                      isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="t-body text-paper/75 pb-5 pr-6 max-w-[54ch]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Sello vectorial APPCC centrado al pie del acordeón */}
          <div className="mt-7 pt-2 flex justify-center">
            <AppccSeal variant="dark" className="w-[96px] sm:w-[108px] h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
