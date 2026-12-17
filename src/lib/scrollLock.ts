/**
 * Bloqueo de scroll centralizado e iOS-safe para menús, modales, visores y overlays.
 * Usa `position: fixed` + `top: -scrollY` para congelar el fondo también en Safari iOS
 * (donde `body { overflow: hidden }` no bloquea el scroll táctil).
 */

interface SavedBodyStyles {
  position: string;
  top: string;
  left: string;
  right: string;
  width: string;
  overflow: string;
  overscrollHtml: string;
}

let lockCount = 0;
let savedScrollY = 0;
let savedStyles: SavedBodyStyles | null = null;

export function lockScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  lockCount += 1;
  if (lockCount > 1) return;

  savedScrollY = window.scrollY || window.pageYOffset || 0;

  const { body, documentElement } = document;
  savedStyles = {
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
    overflow: body.style.overflow,
    overscrollHtml: documentElement.style.overscrollBehavior,
  };

  documentElement.style.overscrollBehavior = 'none';
  body.style.position = 'fixed';
  body.style.top = `-${savedScrollY}px`;
  body.style.left = '0';
  body.style.right = '0';
  body.style.width = '100%';
  body.style.overflow = 'hidden';
}

export function unlockScroll(options?: { restoreScroll?: boolean }): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (lockCount === 0) return;

  lockCount -= 1;
  if (lockCount > 0) return;

  const { body, documentElement } = document;
  if (savedStyles) {
    body.style.position = savedStyles.position;
    body.style.top = savedStyles.top;
    body.style.left = savedStyles.left;
    body.style.right = savedStyles.right;
    body.style.width = savedStyles.width;
    body.style.overflow = savedStyles.overflow;
    documentElement.style.overscrollBehavior = savedStyles.overscrollHtml;
    savedStyles = null;
  }

  if (options?.restoreScroll !== false) {
    const targetY = savedScrollY;
    try {
      window.scrollTo({ top: targetY, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, targetY);
    }
  }
}

export function isScrollLocked(): boolean {
  return lockCount > 0;
}

export function getEffectiveScrollY(): number {
  if (typeof window === 'undefined') return 0;
  return lockCount > 0 ? savedScrollY : window.scrollY || window.pageYOffset || 0;
}
