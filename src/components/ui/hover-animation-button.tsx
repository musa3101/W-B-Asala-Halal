import type { MouseEventHandler, ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface HoverAnimationButtonProps {
  text?: string;
  href?: string;
  target?: string;
  rel?: string;
  smartBack?: boolean;
  i18nKey?: string;
  variant?: 'dark' | 'light';
  showArrow?: boolean;
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
}

export default function HoverAnimationButton({
  text = 'Volver atrás',
  href,
  target,
  rel,
  smartBack = false,
  i18nKey,
  variant = 'dark',
  showArrow = true,
  icon,
  className,
  type = 'button',
  onClick,
}: HoverAnimationButtonProps) {
  const variantClass = variant === 'light' ? 'btn-17--light' : 'btn-17--dark';

  const content = (
    <span className="btn-17-text-container">
      <span className="btn-17-text inline-flex items-center justify-center gap-2">
        {icon && (
          <span aria-hidden="true" className="inline-flex items-center shrink-0">
            {icon}
          </span>
        )}
        {showArrow && (
          <span aria-hidden="true" className="rtl:rotate-180">
            ←
          </span>
        )}
        <span data-i18n={i18nKey}>{text}</span>
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        data-smart-back={smartBack ? '' : undefined}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement>}
        className={cn('btn-17', variantClass, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
      className={cn('btn-17', variantClass, className)}
    >
      {content}
    </button>
  );
}
