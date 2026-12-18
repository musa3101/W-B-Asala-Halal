import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type VariantLabels,
  type Target,
  type TargetAndTransition,
  type Transition,
} from 'framer-motion';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/utils';

export type TextRollProps = {
  children?: string;
  /** Optional i18n dot-path (e.g. "hero.title", "location.title") for Astro pages */
  i18nKey?: string;
  /** Fallback text used when children is omitted */
  fallback?: string;
  duration?: number;
  getEnterDelay?: (index: number) => number;
  getExitDelay?: (index: number) => number;
  className?: string;
  transition?: Transition;
  /** Trigger animation when entering the viewport (default true). Set false to animate immediately. */
  inView?: boolean;
  variants?: {
    enter: {
      initial: Target | VariantLabels | boolean;
      animate: TargetAndTransition | VariantLabels;
    };
    exit: {
      initial: Target | VariantLabels | boolean;
      animate: TargetAndTransition | VariantLabels;
    };
  };
  onAnimationComplete?: () => void;
};

const ARABIC_RE = /[\u0600-\u06FF]/;

function resolveI18nKey(obj: unknown, path: string): string | undefined {
  const val = path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
  return typeof val === 'string' ? val : undefined;
}

export function TextRoll({
  children,
  i18nKey,
  fallback,
  duration = 0.42,
  getEnterDelay = (i) => Math.min(i * 0.032, 0.55),
  getExitDelay = (i) => Math.min(i * 0.032, 0.55) + 0.14,
  className,
  transition = { ease: 'easeIn' },
  inView = true,
  variants,
  onAnimationComplete,
}: TextRollProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const { t, locale } = useI18n();

  const resolvedText =
    children ?? (i18nKey ? resolveI18nKey(t, i18nKey) : undefined) ?? fallback ?? '';

  const shouldAnimate = !inView || isInView;

  const defaultVariants = {
    enter: {
      initial: { rotateX: 0 },
      animate: { rotateX: 90 },
    },
    exit: {
      initial: { rotateX: 90 },
      animate: { rotateX: 0 },
    },
  } as const;

  if (prefersReducedMotion || !resolvedText) {
    return (
      <span ref={ref} className={className}>
        {resolvedText}
      </span>
    );
  }

  // Arabic script must keep cursive ligatures connected — animate word-by-word instead of char-by-char
  const isArabic = locale === 'ar' || ARABIC_RE.test(resolvedText);

  if (isArabic) {
    const tokens = resolvedText.split(/(\s+)/);
    let unitIndex = 0;
    const totalWords = tokens.filter((tk) => tk.trim().length > 0).length;

    return (
      <span ref={ref} key={`${locale}-${resolvedText}`} className={cn('inline', className)}>
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return <span key={`sp-${idx}`}> </span>;
          }
          const current = unitIndex++;
          const isLast = current + 1 === totalWords;
          return (
            <span
              key={`w-${idx}`}
              className="relative inline-block [perspective:10000px] [transform-style:preserve-3d] whitespace-nowrap"
              aria-hidden="true"
            >
              <motion.span
                className="absolute inset-0 inline-block [backface-visibility:hidden] [transform-origin:50%_25%]"
                initial={variants?.enter?.initial ?? defaultVariants.enter.initial}
                animate={
                  shouldAnimate
                    ? (variants?.enter?.animate ?? defaultVariants.enter.animate)
                    : (variants?.enter?.initial ?? defaultVariants.enter.initial)
                }
                transition={{
                  ...transition,
                  duration,
                  delay: getEnterDelay(current * 2),
                }}
              >
                {token}
              </motion.span>
              <motion.span
                className="absolute inset-0 inline-block [backface-visibility:hidden] [transform-origin:50%_100%]"
                initial={variants?.exit?.initial ?? defaultVariants.exit.initial}
                animate={
                  shouldAnimate
                    ? (variants?.exit?.animate ?? defaultVariants.exit.animate)
                    : (variants?.exit?.initial ?? defaultVariants.exit.initial)
                }
                transition={{
                  ...transition,
                  duration,
                  delay: getExitDelay(current * 2),
                }}
                onAnimationComplete={isLast ? onAnimationComplete : undefined}
              >
                {token}
              </motion.span>
              <span className="invisible">{token}</span>
            </span>
          );
        })}
        <span className="sr-only">{resolvedText}</span>
      </span>
    );
  }

  // Latin scripts: keep words grouped so mobile wrapping never breaks mid-word, while rolling each letter
  const tokens = resolvedText.split(/(\s+)/);
  const totalLetters = resolvedText.replace(/\s+/g, '').length;
  let letterIndex = 0;

  return (
    <span ref={ref} key={`${locale}-${resolvedText}`} className={cn('inline', className)}>
      {tokens.map((token, tokenIdx) => {
        if (/^\s+$/.test(token)) {
          return <span key={`sp-${tokenIdx}`}> </span>;
        }
        const chars = Array.from(token);
        return (
          <span key={`word-${tokenIdx}`} className="inline-block whitespace-nowrap">
            {chars.map((letter, charIdx) => {
              const currentIdx = letterIndex++;
              const isLast = currentIdx + 1 === totalLetters;
              return (
                <span
                  key={`${tokenIdx}-${charIdx}`}
                  className="relative inline-block [perspective:10000px] [transform-style:preserve-3d] [width:auto]"
                  aria-hidden="true"
                >
                  <motion.span
                    className="absolute inset-0 inline-block [backface-visibility:hidden] [transform-origin:50%_25%]"
                    initial={variants?.enter?.initial ?? defaultVariants.enter.initial}
                    animate={
                      shouldAnimate
                        ? (variants?.enter?.animate ?? defaultVariants.enter.animate)
                        : (variants?.enter?.initial ?? defaultVariants.enter.initial)
                    }
                    transition={{
                      ...transition,
                      duration,
                      delay: getEnterDelay(currentIdx),
                    }}
                  >
                    {letter}
                  </motion.span>
                  <motion.span
                    className="absolute inset-0 inline-block [backface-visibility:hidden] [transform-origin:50%_100%]"
                    initial={variants?.exit?.initial ?? defaultVariants.exit.initial}
                    animate={
                      shouldAnimate
                        ? (variants?.exit?.animate ?? defaultVariants.exit.animate)
                        : (variants?.exit?.initial ?? defaultVariants.exit.initial)
                    }
                    transition={{
                      ...transition,
                      duration,
                      delay: getExitDelay(currentIdx),
                    }}
                    onAnimationComplete={isLast ? onAnimationComplete : undefined}
                  >
                    {letter}
                  </motion.span>
                  <span className="invisible">{letter}</span>
                </span>
              );
            })}
          </span>
        );
      })}
      <span className="sr-only">{resolvedText}</span>
    </span>
  );
}

export default TextRoll;
