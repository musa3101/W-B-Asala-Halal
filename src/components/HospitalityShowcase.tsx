import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useI18n } from '../i18n';

/**
 * Sección de hostelería con foto de ambiente responsive (<picture>).
 * - Sin filtros CSS ni parallax sobre <img> para mantener nitidez nativa en Safari iOS.
 * - variant="teaser": bloque 03 de la home, con botón compacto a /mayoristas.
 * - variant="page":   cabecera de /mayoristas (h1), sin botón (scroll natural a pasos).
 */
interface Props {
  variant?: 'teaser' | 'page';
  mobileSrc: string;
  desktopSrc: string;
  imageAlt?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HospitalityShowcase({
  variant = 'teaser',
  mobileSrc,
  desktopSrc,
  imageAlt = '',
}: Props) {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const isPage = variant === 'page';

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: isPage ? 0.08 : 0.04 } },
  };

  const item: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE },
        },
      };

  const Heading = isPage ? motion.h1 : motion.h2;

  if (isPage) {
    return (
      <section aria-labelledby="hosteleria-title-page" className="bg-paper text-ink">
        {/* Título limpio fuera de la foto, justo debajo del header */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="site-rail pt-8 pb-6 sm:pt-12 sm:pb-8 text-center"
        >
          <motion.h1
            id="hosteleria-title-page"
            variants={item}
            className="t-h1 text-ink"
          >
            {t.hospitality.pageTitlePrefix}{' '}
            <span className="text-burgundy">{t.hospitality.pageTitleAccent}</span>
          </motion.h1>
        </motion.div>

        {/* Foto limpia del restaurante con solo el subtítulo al pie */}
        <div className="relative isolate overflow-hidden bg-[#0d0b0a] text-paper min-h-[44svh] sm:min-h-[52svh] flex items-end">
          <picture
            aria-hidden={imageAlt ? undefined : true}
            className="absolute inset-0 -z-20 block h-full w-full"
          >
            <source media="(min-width: 768px)" srcSet={desktopSrc} />
            <img
              src={mobileSrc}
              alt={imageAlt}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-[center_78%] md:object-center"
            />
          </picture>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 -z-10 bg-gradient-to-t from-[#0d0b0a]/90 via-[#0d0b0a]/40 to-transparent"
          />

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative w-full site-rail pb-7 sm:pb-10 pt-24"
          >
            <motion.p
              variants={item}
              className="t-lead text-paper/90 max-w-[42ch]"
            >
              {t.hospitality.pageSubtitle}
            </motion.p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="mayoristas"
      aria-labelledby="hosteleria-title"
      className="bg-paper text-ink pt-10 sm:pt-14 lg:pt-16"
    >
      {/* Título grande y subtítulo más pequeño arriba, fuera de la foto */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="site-rail pb-6 sm:pb-8 flex flex-col gap-1.5"
      >
        <Heading
          id="hosteleria-title"
          variants={item}
          className="t-h2 text-ink"
        >
          {t.hospitality.teaserTitle}
        </Heading>
        <motion.p
          variants={item}
          className="t-lead font-medium text-burgundy max-w-[44ch]"
        >
          {t.hospitality.pageSubtitle}
        </motion.p>
      </motion.div>

      {/* Foto más alargada en móvil (74svh) con frase y botón abajo */}
      <div className="relative isolate overflow-hidden bg-[#0d0b0a] text-paper flex items-end min-h-[74svh] sm:min-h-[64svh] lg:min-h-[68svh]">
        <picture
          aria-hidden={imageAlt ? undefined : true}
          className="absolute inset-0 -z-20 block h-full w-full"
        >
          <source media="(min-width: 768px)" srcSet={desktopSrc} />
          <img
            src={mobileSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[center_78%] md:object-center"
          />
        </picture>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 -z-10 bg-gradient-to-t from-[#0d0b0a]/92 via-[#0d0b0a]/50 to-transparent"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="relative w-full site-rail flex flex-col gap-4 pb-10 sm:pb-14 pt-24"
        >
          <motion.p
            variants={item}
            className="t-lead text-paper/90 max-w-[40ch]"
          >
            {t.hospitality.teaserSubtitle}
          </motion.p>

          <motion.div variants={item}>
            <motion.a
              href="/mayoristas"
              whileHover={reduce ? undefined : { y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="group inline-flex w-fit items-center justify-center gap-2.5 px-5 py-3 min-h-[44px] bg-paper text-ink text-xs font-semibold uppercase tracking-[0.14em] hover:bg-gold-light transition-colors duration-200 touch-manipulation"
            >
              <span>{t.hospitality.teaserCta}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
              >
                →
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
