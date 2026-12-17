import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useI18n } from '../../i18n';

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

  return (
    <section
      id="preguntas-frecuentes"
      aria-label={t.faq.kicker}
      className="bg-[#141110] text-paper py-14 sm:py-18 md:py-22 border-t border-white/10"
    >
      <div className="site-rail grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Foto real de la carnicería (items-start evita que salte al abrir acordeones) */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b0a] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]">
            <img
              src="/hero/hero-02.webp"
              alt="Carnicería Asalam Halal"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Columna de cabecera + acordeón limpio */}
        <div className="lg:col-span-7 flex flex-col">
          <h2 className="t-h2 text-paper">
            {t.faq.kicker}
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
        </div>
      </div>
    </section>
  );
}
