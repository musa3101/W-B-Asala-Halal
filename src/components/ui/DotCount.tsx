import { useEffect, useRef, useState } from 'react';
import {
  getLoadingCopy,
  type LoadingLocale,
} from './loading-i18n';

/*
 * Dot Count (21st.dev ReactHive UI) adaptado para Carnicería Asalam Halal.
 * - Pantalla intro en 1 solo <canvas> 2D: cuenta hasta 100 en matriz de puntos con anillo y cometa.
 * - Al llegar a 100 forma la marca (`Asalam` / `AH`) y se abre en círculo desde el centro revelando la web.
 * - Bloqueo real de fondo iOS-safe (touch-action: none + position: fixed durante el loading).
 * - Respeta prefers-reduced-motion.
 */

export type DotCountProps = {
  /** 'home' = intro completa (2.4s, solo 1ª vez en inicio); 'subpage' = versión ágil (~1.5s) para /catalogo y /mayoristas. */
  variant?: 'home' | 'subpage';
  /** Clave de sessionStorage para mostrarse solo una vez por sesión en esa ruta. */
  sessionKey?: string;
  /** Idioma opcional ('es' | 'en' | 'fr' | 'ar'). Si se omite, lee automáticamente `asalam-lang`. */
  locale?: LoadingLocale;
  /** Título elegante arriba del anillo mientras carga (si se omite, usa la traducción del idioma). */
  title?: string;
  /** Firma discreta debajo del anillo mientras carga (por defecto "By Musa"). */
  credit?: string;
  /** Palabra que forman los puntos al llegar a 100 (si se omite, usa la traducción del idioma). */
  mark?: string;
  /** Duración aproximada en segundos cuando no se pasa `progress`. */
  duration?: number;
  /** Progreso real (0–100) opcional. */
  progress?: number;
  /** Color de los puntos (por defecto burdeos luminoso `#B91C2C`). */
  color?: string;
  /** Color del fondo (por defecto negro Asalam `#0d0b0a`). */
  ground?: string;
  /** Peso tipográfico para números y marca. */
  weight?: number;
  /** Se dispara al empezar a abrirse el círculo. */
  onReveal?: () => void;
  /** Se dispara cuando termina por completo. */
  onDone?: () => void;
};

type Dot = {
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  a: number;
  sa: number;
  ta: number;
  t0: number;
};

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const MOVE = 0.4;
const SWEEP = 0.13;
const REVEAL = 1250;

function stops() {
  const n = 4 + Math.floor(Math.random() * 2);
  const out = [0];
  for (let i = 1; i < n; i++) {
    out.push(Math.round((i / n) * 100 + (Math.random() - 0.5) * (40 / n)));
  }
  out.push(100);
  return out;
}

type AsalamIntroWindow = Window & {
  __asalamIntroDone?: boolean;
  __asalamHomeIntroState?: 'pending' | 'playing' | 'revealing' | 'done';
};

function shouldPlayLoading(variant: 'home' | 'subpage', sessionKey?: string): boolean {
  if (typeof window === 'undefined') return false;

  if (variant === 'home') {
    const preset = (window as AsalamIntroWindow).__asalamHomeIntroState;
    if (preset === 'pending') return true;
    if (preset === 'done') return false;
  }

  // Nunca mostrar al volver atrás (back_forward) para respetar la memoria de navegación
  const navEntry = performance.getEntriesByType?.('navigation')?.[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (navEntry?.type === 'back_forward') return false;

  // En inicio: nunca si hay hash (#nosotros, #productos...) o si el usuario ya está desplazado
  if (variant === 'home') {
    if (window.location.hash && window.location.hash !== '#inicio') return false;
    if ((window.scrollY || window.pageYOffset || 0) > 40) return false;
  }

  // Solo 1 vez por sesión por ruta si hay sessionKey (solo lectura aquí; se escribe en useEffect)
  if (sessionKey) {
    try {
      if (window.sessionStorage.getItem(sessionKey) === '1') return false;
    } catch {
      // Modo privado estricto: permitir reproducción normal
    }
  }

  return true;
}

export function DotCount({
  variant = 'home',
  sessionKey,
  locale,
  title,
  credit,
  mark,
  duration,
  progress,
  color = '#B91C2C',
  ground = '#0d0b0a',
  weight = 700,
  onReveal,
  onDone,
}: DotCountProps) {
  const isFast = variant === 'subpage';
  const effectiveDuration = duration ?? (isFast ? 1.5 : 2.4);
  const moveSec = isFast ? 0.28 : MOVE;
  const sweepSec = isFast ? 0.09 : SWEEP;
  const revealMs = isFast ? 850 : REVEAL;
  const markHoldMs = isFast ? 360 : 600;
  const countHoldMs = isFast ? 140 : 260;

  const copy = getLoadingCopy(locale);
  const resolvedTitle = title ?? copy.title;
  const resolvedMark = mark ?? copy.mark;
  const resolvedCredit = credit ?? copy.credit;

  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gone, setGone] = useState<boolean>(() => !shouldPlayLoading(variant, sessionKey));
  const [revealing, setRevealing] = useState(false);
  const [value, setValue] = useState(0);
  const target = useRef(progress);
  const done = useRef(onDone);
  const opening = useRef(onReveal);

  useEffect(() => {
    target.current = progress;
    done.current = onDone;
    opening.current = onReveal;
  }, [progress, onDone, onReveal]);

  useEffect(() => {
    const isHome = variant === 'home';
    const win = window as AsalamIntroWindow;
    if (gone) {
      if (isHome) {
        win.__asalamHomeIntroState = 'done';
        win.__asalamIntroDone = true;
        window.dispatchEvent(new CustomEvent('asalam:intro-done'));
      }
      return;
    }
    if (isHome) {
      win.__asalamHomeIntroState = 'playing';
      win.__asalamIntroDone = false;
    }
    if (sessionKey) {
      try {
        window.sessionStorage.setItem(sessionKey, '1');
      } catch {
        // Ignorar en modo privado estricto
      }
    }
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Bloqueo iOS-safe mientras el loading está activo
    const { body, documentElement: html } = document;
    const savedY = window.scrollY || 0;
    const prevPos = body.style.position;
    const prevTop = body.style.top;
    const prevWidth = body.style.width;
    const prevOverflow = body.style.overflow;
    const prevOverscroll = html.style.overscrollBehavior;

    html.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${savedY}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';

    const restoreBody = () => {
      body.style.position = prevPos;
      body.style.top = prevTop;
      body.style.width = prevWidth;
      body.style.overflow = prevOverflow;
      html.style.overscrollBehavior = prevOverscroll;
      window.scrollTo(0, savedY);
    };

    let w = 0;
    let h = 0;
    let dpr = 1;
    let pitch = 8;
    let cx = 0;
    let cy = 0;
    let ringR = 0;
    let cachedFontFamily = 'sans-serif';
    let dots: Dot[] = [];
    const RING = 96;
    let shown = -1;
    let pct = 0;
    let phase: 'count' | 'mark' | 'reveal' = 'count';
    let phaseAt = 0;
    let moveAt = -1e6;
    let raf = 0;
    let timer = 0;
    let last = 0;
    const plan = stops();
    let planAt = 0;
    const cache = new Map<string, { x: number; y: number }[]>();

    ctx.fillStyle = color;
    const rgb = ctx.fillStyle.startsWith('#')
      ? [1, 3, 5]
          .map((i) => parseInt((ctx.fillStyle as string).slice(i, i + 2), 16))
          .join(',')
      : (ctx.fillStyle.match(/[\d.]+/g) ?? ['246', '242', '236']).slice(0, 3).join(',');

    const glow = document.createElement('canvas');
    glow.width = glow.height = 128;
    const gg = glow.getContext('2d')!;
    const grad = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, `rgba(${rgb},0.55)`);
    grad.addColorStop(0.35, `rgba(${rgb},0.18)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    gg.fillStyle = grad;
    gg.fillRect(0, 0, 128, 128);

    const size = () => {
      const r = el.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const m = Math.min(w, h);
      // En apaisado (iPad landscape / portátil / monitor) reducimos ligeramente ringR para dar aire a título y firma
      pitch = Math.max(4.5, m * 0.0118);
      cx = w / 2;
      cy = h / 2;
      ringR = m * (w > h ? 0.295 : 0.34);
      cachedFontFamily = getComputedStyle(el).fontFamily || 'sans-serif';
      cache.clear();
    };

    const points = (text: string, wide: boolean) => {
      const key = text + wide;
      const hit = cache.get(key);
      if (hit) return hit;

      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.ceil(w));
      c.height = Math.max(1, Math.ceil(h));
      const g = c.getContext('2d', { willReadFrequently: true })!;
      const family = getComputedStyle(el).fontFamily || 'sans-serif';
      g.font = `${weight} 100px ${family}`;
      const mt = g.measureText(text);
      const cap = (mt.actualBoundingBoxAscent || 72) + (mt.actualBoundingBoxDescent || 0);
      const maxW = wide ? Math.min(w * 0.78, ringR * 2.4) : ringR * 1.2;
      const fs =
        Math.min(maxW / Math.max(1, mt.width), (ringR * (wide ? 0.5 : 0.74)) / cap) * 100;
      g.font = `${weight} ${fs}px ${family}`;
      g.textAlign = 'center';
      const fm = g.measureText(text);
      g.fillText(text, cx, cy + (fm.actualBoundingBoxAscent - fm.actualBoundingBoxDescent) / 2);

      const data = g.getImageData(0, 0, c.width, c.height).data;
      const ox = cx % pitch;
      const oy = cy % pitch;
      const out: { x: number; y: number }[] = [];
      for (let y = oy; y < h; y += pitch) {
        for (let x = ox; x < w; x += pitch) {
          if (data[(Math.floor(y) * c.width + Math.floor(x)) * 4 + 3] > 128) {
            out.push({ x, y });
          }
        }
      }
      cache.set(key, out);
      return out;
    };

    const morph = (pts: { x: number; y: number }[], now: number) => {
      const live = dots.filter((d) => d.ta > 0);
      const free = new Set(live);
      const goal = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
      const next: Dot[] = [];

      for (const p of goal) {
        let best: Dot | null = null;
        let bd = Infinity;
        for (const d of free) {
          const dd = (d.tx - p.x) ** 2 + (d.ty - p.y) ** 2;
          if (dd < bd) {
            bd = dd;
            best = d;
          }
        }
        if (best) {
          free.delete(best);
          best.sx = best.x;
          best.sy = best.y;
          best.sa = best.a;
          best.tx = p.x;
          best.ty = p.y;
          best.ta = 1;
          next.push(best);
        } else {
          let src: Dot | null = null;
          let sd = Infinity;
          for (const d of next) {
            const dd = (d.sx - p.x) ** 2 + (d.sy - p.y) ** 2;
            if (dd < sd) {
              sd = dd;
              src = d;
            }
          }
          next.push({
            x: src?.sx ?? p.x,
            y: src?.sy ?? p.y,
            sx: src?.sx ?? p.x,
            sy: src?.sy ?? p.y,
            tx: p.x,
            ty: p.y,
            a: 0,
            sa: 0,
            ta: 1,
            t0: now,
          });
        }
      }

      for (const d of free) {
        let to = { x: d.x, y: d.y };
        let td = Infinity;
        for (const p of pts) {
          const dd = (d.x - p.x) ** 2 + (d.y - p.y) ** 2;
          if (dd < td) {
            td = dd;
            to = p;
          }
        }
        d.sx = d.x;
        d.sy = d.y;
        d.sa = d.a;
        d.tx = to.x;
        d.ty = to.y;
        d.ta = 0;
      }

      dots = [...next, ...free];
      for (const d of dots) {
        d.t0 = now + (reduced ? 0 : (d.tx / Math.max(1, w)) * sweepSec * 1000);
      }
      moveAt = now;
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const rt = phase === 'reveal' ? Math.min(1, (now - phaseAt) / revealMs) : 0;
      const open = ((1 - Math.cos(Math.PI * rt)) / 2) * Math.hypot(w, h) * 0.6;

      ctx.fillStyle = ground;
      ctx.fillRect(0, 0, w, h);
      if (rt > 0) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(cx, cy, open, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }

      const dr = pitch * 0.36;
      ctx.fillStyle = color;
      const ringFade = phase === 'mark' ? Math.max(0.45, 1 - (now - phaseAt) / 900) : 1;
      const out = 1 - Math.max(0, rt - 0.5) * 2;
      const rr = Math.max(ringR, open);
      const lit = (pct / 100) * RING;
      const comet =
        phase === 'count'
          ? Math.min(1, lit / 3)
          : phase === 'mark'
            ? Math.max(0, 1 - (now - phaseAt) / 500)
            : 0;

      for (let i = 0; i < RING; i++) {
        const a = -Math.PI / 2 + (i / RING) * Math.PI * 2;
        const on = Math.max(0, Math.min(1, lit - i));
        const behind = lit - i - 0.5;
        const tail = behind >= 0 ? Math.exp(-behind / 5) * comet : 0;
        const alpha = (0.14 + 0.86 * on) * ringFade * out;
        if (alpha < 0.01) continue;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, dr * (0.85 + tail * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      if (comet > 0.01 && lit > 0.2) {
        const a = -Math.PI / 2 + (lit / RING) * Math.PI * 2;
        const g = pitch * 7;
        ctx.globalAlpha = comet * out;
        ctx.drawImage(glow, cx + Math.cos(a) * rr - g / 2, cy + Math.sin(a) * rr - g / 2, g, g);
      }

      for (const d of dots) {
        if (d.a < 0.01) continue;
        const shrink =
          rt > 0
            ? 1 -
              easeOut(
                Math.max(0, Math.min(1, rt * 2.2 - Math.hypot(d.x - cx, d.y - cy) / (ringR * 3)))
              )
            : 1;
        if (shrink <= 0.01) continue;
        ctx.globalAlpha = d.a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, dr * Math.min(1, d.a) * shrink, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signo "%" discreto y nítido en la parte superior derecha del número durante el conteo
      const pctAlpha =
        phase === 'count' && shown >= 0
          ? 0.9
          : phase === 'mark'
            ? Math.max(0, 0.9 * (1 - (now - phaseAt) / 260))
            : 0;
      if (pctAlpha > 0.01) {
        const pctSize = Math.max(13, Math.round(ringR * 0.17));
        const numOffset = shown === 100 ? ringR * 0.66 : shown >= 10 ? ringR * 0.64 : ringR * 0.38;
        ctx.globalAlpha = pctAlpha;
        ctx.font = `600 ${pctSize}px ${cachedFontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('%', cx + numOffset, cy - ringR * 0.24);
      }

      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      for (const d of dots) {
        const t = Math.max(0, Math.min(1, (now - d.t0) / 1000 / moveSec));
        const e = easeInOut(t);
        d.x = d.sx + (d.tx - d.sx) * e;
        d.y = d.sy + (d.ty - d.sy) * e;
        d.a = d.sa + (d.ta - d.sa) * easeOut(t);
      }
      dots = dots.filter((d) => d.ta > 0 || d.a > 0.01);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const settled = now - moveAt > (moveSec + sweepSec) * 1000;

      if (phase === 'count') {
        const real = target.current;
        const gap = Math.max((moveSec + sweepSec) * 1000 + 60, (effectiveDuration * 1000) / (plan.length - 1));
        if (real == null && shown === plan[planAt] && planAt < plan.length - 1 && now - moveAt > gap) {
          planAt++;
        }
        const want = real != null ? Math.max(0, Math.min(100, Math.round(real))) : plan[planAt];
        pct += (want - pct) * (1 - Math.exp(-dt * (isFast ? 9 : 6)));
        if (want !== shown && now - moveAt > (moveSec + sweepSec) * 1000 + 60) {
          shown = want;
          morph(points(String(want), false), now);
          setValue(want);
        }
        if (shown === 100 && pct > 99.5 && settled && now - moveAt > (moveSec + sweepSec) * 1000 + countHoldMs) {
          phase = 'mark';
          phaseAt = now;
          pct = 100;
          morph(points(resolvedMark, true), now);
        }
      } else if (phase === 'mark' && now - phaseAt > (moveSec + sweepSec) * 1000 + markHoldMs) {
        phase = 'reveal';
        phaseAt = now;
        setRevealing(true);
        el.style.background = 'transparent';
        opening.current?.();
        if (isHome) {
          win.__asalamHomeIntroState = 'revealing';
          window.dispatchEvent(new CustomEvent('asalam:intro-reveal'));
        }
        if (reduced) {
          el.style.transition = 'opacity 0.4s ease';
          el.style.opacity = '0';
        }
      } else if (phase === 'reveal' && now - phaseAt > (reduced ? 450 : revealMs + 50)) {
        restoreBody();
        setGone(true);
        if (isHome) {
          win.__asalamHomeIntroState = 'done';
          win.__asalamIntroDone = true;
          window.dispatchEvent(new CustomEvent('asalam:intro-done'));
        }
        done.current?.();
        return;
      }

      step(now);
      if (!(reduced && phase === 'reveal')) draw(now);
      if (reduced) timer = window.setTimeout(() => frame(performance.now()), 120);
      else raf = requestAnimationFrame(frame);
    };

    size();
    const go = () => {
      last = performance.now();
      if (reduced) frame(last);
      else raf = requestAnimationFrame(frame);
    };
    if (document.fonts?.status === 'loaded') go();
    else document.fonts?.ready.then(go);

    const ro = new ResizeObserver(() => {
      size();
      if (shown >= 0) {
        morph(points(phase === 'count' ? String(shown) : resolvedMark, phase !== 'count'), performance.now());
      }
    });
    ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ro.disconnect();
      restoreBody();
    };
  }, [gone, variant, sessionKey, resolvedMark, effectiveDuration, color, ground, weight, moveSec, sweepSec, revealMs, markHoldMs, countHoldMs, isFast]);

  if (gone) return null;

  return (
    <div
      ref={box}
      role="progressbar"
      aria-label={copy.ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className="fixed inset-0 z-[100] touch-none select-none"
      style={{ background: ground }}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
      {resolvedTitle && (
        <div
          aria-hidden="true"
          dir={copy.dir}
          className={`pointer-events-none absolute inset-x-0 top-[calc(10svh+env(safe-area-inset-top))] sm:top-[calc(6.5svh+env(safe-area-inset-top))] z-10 flex flex-col items-center text-center px-6 transition-all duration-500 ease-out ${
            revealing ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          <span
            className={
              copy.isArabic
                ? 'font-sans text-[2rem] sm:text-[2.6rem] font-bold leading-snug text-[#F6F2EC]'
                : 'font-display italic text-[2rem] sm:text-[2.75rem] font-extrabold leading-none tracking-[-0.025em] text-[#F6F2EC]'
            }
            style={copy.isArabic ? undefined : { fontVariationSettings: '"opsz" 72, "SOFT" 50' }}
          >
            {resolvedTitle}
          </span>
        </div>
      )}
      {resolvedCredit && (
        <div
          aria-hidden="true"
          dir="ltr"
          className={`pointer-events-none absolute inset-x-0 bottom-[calc(8svh+env(safe-area-inset-bottom))] sm:bottom-[calc(6.5svh+env(safe-area-inset-bottom))] z-10 flex flex-col items-center text-center px-6 transition-all duration-500 ease-out ${
            revealing ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          <span className="font-display italic text-[1.2rem] sm:text-[1.4rem] leading-none font-semibold tracking-[0.06em] text-[#F6F2EC]">
            {resolvedCredit}
          </span>
        </div>
      )}
    </div>
  );
}

export default DotCount;
