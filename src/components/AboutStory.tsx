import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n';
import { TextRoll } from './ui/text-roll';
import AppccSeal from './ui/AppccSeal';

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

const EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedWords({
  text,
  baseDelay = 0,
  className = '',
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) {
    return <p className={className}>{text}</p>;
  }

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
          className="inline-block me-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export default function AboutStory({ imageSrc, imageAlt }: Props) {
  const reduce = useReducedMotion();
  const { t, locale } = useI18n();

  return (
    <section
      id="nosotros"
      data-zone="about"
      className="relative overflow-hidden bg-paper"
    >
      <div className="site-rail pt-14 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Texto arriba en móvil / izquierda en tablet y ordenador */}
        <div className="md:col-span-7 flex flex-col gap-3.5 sm:gap-4">
          <h2 className="t-h2 text-ink">
            <TextRoll>{t.nav.about}</TextRoll>
          </h2>

          <p className="t-lead font-medium text-burgundy">
            {t.about.tagline}
          </p>

          <div key={locale} className="flex flex-col gap-4 t-body text-ink/85 max-w-[58ch] pt-1">
            <AnimatedWords text={t.about.paragraphs[0]} baseDelay={0.05} />
            <AnimatedWords text={t.about.paragraphs[1]} baseDelay={0.25} />
            <AnimatedWords
              text={t.about.paragraphs[2]}
              baseDelay={0.45}
              className="font-medium text-ink"
            />
          </div>

          {/* Sello vectorial APPCC limpio debajo del texto con aire antes de la foto en móvil */}
          <div className="pt-3 pb-4 md:pb-0">
            <AppccSeal variant="light" className="w-[92px] sm:w-[104px] h-auto" />
          </div>
        </div>

        {/* Foto más compacta y alargada en móvil; reveal lateral suave al hacer scroll */}
        <motion.figure
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, x: 28, clipPath: 'inset(0% 0% 0% 100%)' }
          }
          whileInView={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0%)' }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="md:col-span-5 w-full max-w-[260px] sm:max-w-[300px] md:max-w-none mx-auto flex flex-col gap-3"
        >
          <div className="overflow-hidden rounded-2xl border border-hairline">
            <img
              src={imageSrc}
              alt={imageAlt}
              width="896"
              height="1119"
              className="w-full h-auto aspect-[3/4] object-cover object-top block"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="px-1 text-center md:text-left">
            <span className="font-display italic text-base sm:text-lg font-extrabold text-burgundy tracking-[-0.01em]">
              Mohammed
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
