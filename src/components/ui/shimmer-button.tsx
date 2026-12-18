import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import type { ReactNode, MouseEventHandler } from 'react';
import { cn } from '../../lib/utils';

export type ShimmerButtonVariant = 'dark' | 'light' | 'burgundy';

export interface ShimmerButtonProps {
  text?: string;
  children?: ReactNode;
  icon?: ReactNode;
  variant?: ShimmerButtonVariant;
  className?: string;
  textClassName?: string;
  duration?: number;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  ariaLabel?: string;
}

const CONTAINER_VARIANTS: Record<ShimmerButtonVariant, string> = {
  dark: 'bg-[#110e0d] border-[1.5px] border-[#B91C2C] hover:border-[#D92638] shadow-[0_8px_24px_rgba(185,28,44,0.22)]',
  light:
    'bg-white border-[1.5px] border-[#B91C2C] hover:border-[#9E1624] shadow-[0_6px_18px_rgba(185,28,44,0.12)]',
  burgundy:
    'bg-burgundy border-[1.5px] border-[#B91C2C] hover:bg-burgundy-dark hover:border-[#D92638] shadow-[0_8px_24px_rgba(185,28,44,0.32)]',
};

const TEXT_SHIMMER_VARIANTS: Record<ShimmerButtonVariant, string> = {
  dark: 'bg-[linear-gradient(110deg,#b8afa7_0%,#b8afa7_40%,#ffffff_50%,#b8afa7_60%,#b8afa7_100%)]',
  light:
    'bg-[linear-gradient(110deg,#5C544E_0%,#5C544E_40%,#161211_50%,#5C544E_60%,#5C544E_100%)]',
  burgundy:
    'bg-[linear-gradient(110deg,#ead8c7_0%,#ead8c7_40%,#ffffff_50%,#ead8c7_60%,#ead8c7_100%)]',
};

const STATIC_TEXT_VARIANTS: Record<ShimmerButtonVariant, string> = {
  dark: 'text-paper',
  light: 'text-ink',
  burgundy: 'text-white',
};

const RING_OFFSET_VARIANTS: Record<ShimmerButtonVariant, string> = {
  dark: 'focus-visible:ring-offset-[#0d0b0a]',
  light: 'focus-visible:ring-offset-paper',
  burgundy: 'focus-visible:ring-offset-[#0d0b0a]',
};

export default function ShimmerButton({
  text,
  children,
  icon,
  variant = 'dark',
  className,
  textClassName,
  duration = 1.6,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  onClick,
  ariaLabel,
}: ShimmerButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const label = children ?? text ?? 'Ver más';

  const baseClassName = cn(
    'group relative inline-flex items-center justify-center gap-2.5 min-h-[44px] sm:min-h-[48px] px-6 py-2.5 sm:px-8 sm:py-3 rounded-full cursor-pointer select-none touch-manipulation transition-[transform,border-color,background-color,box-shadow] duration-200 hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2',
    RING_OFFSET_VARIANTS[variant],
    CONTAINER_VARIANTS[variant],
    className,
  );

  const innerContent = (
    <span className="relative inline-flex items-center justify-center gap-2.5">
      {prefersReducedMotion ? (
        <span
          className={cn(
            'relative block font-medium text-sm sm:text-[15px] tracking-tight leading-snug',
            STATIC_TEXT_VARIANTS[variant],
            textClassName,
          )}
        >
          {label}
        </span>
      ) : (
        <m.span
          className={cn(
            'relative block bg-clip-text text-transparent bg-[length:200%_100%] font-medium text-sm sm:text-[15px] tracking-tight leading-snug',
            TEXT_SHIMMER_VARIANTS[variant],
            textClassName,
          )}
          animate={{
            backgroundPosition: ['0% 0%', '-200% 0%'],
          }}
          transition={{
            repeat: Infinity,
            duration,
            ease: 'linear',
          }}
        >
          {label}
        </m.span>
      )}
      {icon && (
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex items-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0',
            STATIC_TEXT_VARIANTS[variant],
          )}
        >
          {icon}
        </span>
      )}
    </span>
  );

  return (
    <LazyMotion features={domAnimation}>
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick as MouseEventHandler<HTMLAnchorElement>}
          className={baseClassName}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick as MouseEventHandler<HTMLButtonElement>}
          className={baseClassName}
        >
          {innerContent}
        </button>
      )}
    </LazyMotion>
  );
}
