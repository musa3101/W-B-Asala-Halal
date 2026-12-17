import { getEffectiveScrollY } from './scrollLock';

/**
 * Memoria de navegación por ruta (sessionStorage) y retorno inteligente.
 * Garantiza que volver atrás desde cualquier subpágina devuelva al usuario
 * al punto exacto de donde salió, sin saltos a inicio.
 */
const STORAGE_KEY = 'asalam:scroll-memory:v1';
const RETURN_FLAG_KEY = 'asalam:expect-restore:v1';

function readMap(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeMap(map: Record<string, number>): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Modo privado estricto o cuota llena: fallar en silencio.
  }
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function saveScrollPosition(pathname?: string, y?: number): void {
  if (typeof window === 'undefined') return;
  const key = normalizePath(pathname ?? window.location.pathname);
  const value = Math.max(0, Math.round(y ?? getEffectiveScrollY()));
  const map = readMap();
  map[key] = value;
  writeMap(map);
}

export function getSavedScrollPosition(pathname?: string): number | null {
  if (typeof window === 'undefined') return null;
  const key = normalizePath(pathname ?? window.location.pathname);
  const map = readMap();
  const value = map[key];
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}

/**
 * Vuelve a la página anterior del historial si el usuario llegó desde la propia web.
 * Marca el retorno en sessionStorage para restaurar sin salto incluso sin bfcache.
 */
export function goBackOr(fallbackHref: string): void {
  if (typeof window === 'undefined') return;

  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    const sameOrigin = ref !== null && ref.origin === window.location.origin;
    const differentPage =
      ref !== null && normalizePath(ref.pathname) !== normalizePath(window.location.pathname);

    if (sameOrigin && differentPage && window.history.length > 1) {
      try {
        window.sessionStorage.setItem(RETURN_FLAG_KEY, normalizePath(ref.pathname));
      } catch {
        // Ignorar si sessionStorage no está disponible
      }
      window.history.back();
      return;
    }
  } catch {
    // Referrer inválido: usar fallback.
  }

  window.location.href = fallbackHref;
}
