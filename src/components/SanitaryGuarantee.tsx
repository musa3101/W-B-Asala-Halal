import { useI18n } from '../i18n';
import AppccSeal from './ui/AppccSeal';

/**
 * Bloque editorial limpio de garantía sanitaria APPCC + Alérgenos para /mayoristas.
 * Cero píldoras ni cajas recargadas: tipografía Fraunces/DM Sans, filetes finos y sello APPCC.
 */
export default function SanitaryGuarantee() {
  const { t } = useI18n();
  const h = t.hospitality;

  return (
    <section
      aria-labelledby="garantia-sanitaria-title"
      className="bg-[#E4D6C2] text-ink py-10 sm:py-14 border-t border-hairline"
    >
      <div className="site-rail">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-7 sm:pb-8 border-b border-ink/15">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <h2 id="garantia-sanitaria-title" className="t-h3 text-ink">
              {h.guaranteeTitle}
            </h2>
            <p className="t-body text-ink-muted">
              {h.guaranteeSubtitle}
            </p>
          </div>
          <AppccSeal variant="light" className="w-[108px] sm:w-[120px] h-auto shrink-0" />
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/15 pt-2 md:pt-6">
          {h.guaranteeItems.map((item, idx) => (
            <div
              key={item.label}
              className="py-4 md:py-0 md:px-6 first:md:ps-0 last:md:pe-0 flex flex-col gap-1"
            >
              <dt className="font-serif text-base sm:text-lg font-semibold text-ink flex items-center gap-2">
                <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-burgundy tabular-nums">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </dt>
              <dd className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
