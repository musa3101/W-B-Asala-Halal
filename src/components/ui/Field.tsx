import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  invalid?: boolean;
  errorText?: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  label,
  htmlFor,
  required,
  invalid,
  errorText,
  children,
  className,
}: FieldProps) {
  return (
    <div
      data-invalid={invalid ? '' : undefined}
      className={cn('flex flex-col gap-2', className)}
    >
      <label
        htmlFor={htmlFor}
        className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted"
      >
        {label}
        {required ? ' *' : ''}
      </label>
      {children}
      {invalid && errorText && (
        <p className="text-xs text-burgundy font-medium">{errorText}</p>
      )}
    </div>
  );
}
