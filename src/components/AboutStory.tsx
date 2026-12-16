import { motion } from 'framer-motion';

interface Props {
  tagline: string;
  imageSrc: string;
  imageAlt: string;
}

const PARAGRAPHS = [
  'Asalam Halal nació en Palma de Mallorca en 2018 con la ilusión de acercar carne halal de calidad a la comunidad musulmana de nuestra ciudad. Desde entonces, hemos trabajado para ofrecer productos de confianza y un trato cercano, con las puertas abiertas a todo el mundo.',
  'Hoy atendemos tanto a particulares como a restaurantes y profesionales de la hostelería, desde establecimientos locales mallorquines hasta restaurantes de cocina marroquí y otras especialidades que confían en nuestros productos.',
  'Seguimos creciendo sin perder de vista aquello que nos trajo hasta aquí: calidad, cercanía y confianza.',
];

function AnimatedWords({
  text,
  baseDelay = 0,
  className = '',
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <motion.p
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={{
            hidden: { filter: 'blur(8px)', opacity: 0, y: 5 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.24,
                ease: 'easeOut',
                delay: baseDelay + i * 0.018,
              },
            },
          }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export default function AboutStory({ tagline, imageSrc, imageAlt }: Props) {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-paper"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Texto arriba en móvil / izquierda en tablet y ordenador */}
        <div className="md:col-span-7 flex flex-col gap-5">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            01 · Sobre nosotros
          </span>

          <motion.h2
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ink leading-[1.08] tracking-[-0.015em]"
          >
            {tagline}
          </motion.h2>

          <div className="flex flex-col gap-4 text-base sm:text-lg text-ink/85 leading-relaxed max-w-[58ch]">
            <AnimatedWords text={PARAGRAPHS[0]} baseDelay={0.05} />
            <AnimatedWords text={PARAGRAPHS[1]} baseDelay={0.25} />
            <AnimatedWords
              text={PARAGRAPHS[2]}
              baseDelay={0.45}
              className="font-medium text-ink"
            />
          </div>
        </div>

        {/* Foto debajo en móvil / derecha en tablet y ordenador */}
        <motion.figure
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex flex-col gap-3"
        >
          <div className="overflow-hidden rounded-2xl shadow-[0_18px_45px_rgba(22,18,17,0.14)] bg-ink">
            <img
              src={imageSrc}
              alt={imageAlt}
              width="896"
              height="1119"
              className="w-full h-auto aspect-[4/5] object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="flex items-center justify-between px-1 text-xs text-ink-muted">
            <span className="font-serif text-sm font-semibold text-ink">Mohammed</span>
            <span className="uppercase tracking-[0.12em] text-[11px]">Fundador · Asalam Halal</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
