import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { BEYOND_MEAT_CATEGORIES, BEYOND_MEAT_COPY } from '../data/beyondMeat';
import ShimmerButton from './ui/shimmer-button';
import { TextRoll } from './ui/text-roll';
import { CircularGallery, type GalleryItem } from './ui/circular-gallery-2';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BeyondMeatTeaser() {
  const { locale } = useI18n();
  const reduce = useReducedMotion();
  const copy = BEYOND_MEAT_COPY[locale] ?? BEYOND_MEAT_COPY.es;

  const galleryItems: GalleryItem[] = BEYOND_MEAT_CATEGORIES.map((cat) => ({
    image: cat.image,
    imageMobile: cat.imageMobile,
    alt: copy.categories[cat.id]?.imageAlt ?? '',
  }));

  return (
    <section
      id="mas-que-carne"
      data-zone="beyond-teaser"
      aria-labelledby="mas-que-carne-title"
      className="bg-paper text-ink py-12 sm:py-16 lg:py-20 overflow-x-clip"
    >
      <div className="site-rail flex flex-col gap-6 sm:gap-8">
        {/* Bloque editorial: título, subtítulo burdeos, cuerpo y botón */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col gap-3 sm:gap-3.5 max-w-2xl"
        >
          <h2 id="mas-que-carne-title" className="t-h2 text-ink">
            <TextRoll>{copy.teaser.title}</TextRoll>
          </h2>

          <p className="t-lead font-medium text-burgundy max-w-[44ch]">
            {copy.teaser.lead}
          </p>

          <p className="t-body text-ink/85 max-w-[52ch] pt-0.5">
            {copy.teaser.body}
          </p>
        </motion.div>
      </div>

      {/* Mini galería circular curva en autoplay continuo (5 fotos de la tienda, arrastrable) */}
      <div className="mt-6 sm:mt-8 w-full">
        <CircularGallery items={galleryItems} bend={1} speed={34} />
      </div>

      {/* Botón compacto oscuro centrado debajo de la galería */}
      <div className="site-rail mt-4 sm:mt-6 flex justify-center">
        <ShimmerButton
          href="/mas-que-carne"
          variant="dark"
          text={copy.teaser.cta}
          className="w-fit !min-h-[40px] !px-5 !py-1.5 sm:!min-h-[44px] sm:!px-6 sm:!py-2"
          textClassName="!text-[12.5px] sm:!text-[13.5px] !tracking-[0.02em]"
          icon={
            <ArrowRight
              strokeWidth={2.35}
              className="size-3.5 sm:size-4 text-[#1DB95C] rtl:rotate-180"
            />
          }
        />
      </div>
    </section>
  );
}
