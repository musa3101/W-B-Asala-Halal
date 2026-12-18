import { useEffect, useState } from 'react';

/**
 * Comprueba si la fecha actual en España (Europe/Madrid) está entre el
 * 15 de noviembre y el 15 de enero (ambos inclusive), cada año.
 * Permite forzar vista previa en cualquier fecha con `?navidad=1` o `?navidad=0`.
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  if (typeof window !== 'undefined') {
    try {
      const param = new URLSearchParams(window.location.search).get('navidad');
      if (param === '1') return true;
      if (param === '0') return false;
    } catch {
      // Ignorar si URLSearchParams no está disponible
    }
  }

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Madrid',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(now);

    const month = Number(parts.find((p) => p.type === 'month')?.value);
    const day = Number(parts.find((p) => p.type === 'day')?.value);

    if (Number.isFinite(month) && Number.isFinite(day)) {
      return (month === 11 && day >= 15) || month === 12 || (month === 1 && day <= 15);
    }
  } catch {
    // Fallback a fecha local del navegador
  }

  const month = now.getMonth() + 1;
  const day = now.getDate();
  return (month === 11 && day >= 15) || month === 12 || (month === 1 && day <= 15);
}

const HAT_STYLES = `
.xmas-hat-wrap {
  position: absolute;
  top: -0.405em;
  left: 0.075em;
  width: 0.55em;
  height: 0.55em;
  pointer-events: none;
  user-select: none;
  transform-origin: 38% 80%;
  transform: scaleY(0.806) rotate(24deg);
  filter: drop-shadow(0 0.03em 0.06em rgba(13, 11, 10, 0.6));
}
.xmas-hat-crown {
  transform-origin: 38px 72px;
}
.xmas-hat-star {
  transform-origin: 83px 54px;
  filter: drop-shadow(0 0 4.5px rgba(255, 226, 112, 0.85));
}
@media (prefers-reduced-motion: no-preference) {
  .xmas-hat-crown {
    animation: xmas-wind-sway 3.6s ease-in-out infinite;
  }
  .xmas-hat-star {
    animation: xmas-star-twinkle 2.3s ease-in-out infinite 0.4s;
  }
}
@keyframes xmas-wind-sway {
  0%, 100% {
    transform: rotate(-3.2deg);
  }
  50% {
    transform: rotate(4.4deg);
  }
}
@keyframes xmas-star-twinkle {
  0%, 100% {
    transform: scale(0.94) rotate(-5deg);
    opacity: 0.86;
    filter: drop-shadow(0 0 3.5px rgba(255, 224, 102, 0.65));
  }
  50% {
    transform: scale(1.14) rotate(7deg);
    opacity: 1;
    filter: drop-shadow(0 0 7px rgba(255, 240, 150, 0.98));
  }
}
`;

export default function ChristmasHat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isChristmasSeason());
  }, []);

  if (!visible) return null;

  return (
    <span aria-hidden="true" className="xmas-hat-wrap">
      <style>{HAT_STYLES}</style>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="xmas-red" x1="18" y1="20" x2="78" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF3B42" />
            <stop offset="48%" stopColor="#C1272D" />
            <stop offset="100%" stopColor="#8E1B20" />
          </linearGradient>
          <linearGradient id="xmas-fur" x1="12" y1="68" x2="66" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="65%" stopColor="#F6F2EC" />
            <stop offset="100%" stopColor="#DDD5C9" />
          </linearGradient>
          <radialGradient id="xmas-star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="28%" stopColor="#FFF0A8" stopOpacity="0.72" />
            <stop offset="62%" stopColor="#F5C542" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F5C542" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Copa del gorro + punta caída con movimiento suave tipo viento */}
        <g className="xmas-hat-crown">
          {/* Cuerpo principal rojo bandera de Marruecos */}
          <path
            d="M17 72 C20 40, 41 18, 63 22 C76 24, 83 36, 83 51 C76 47, 68 44, 61 48 C59 56, 60 65, 62 72 Z"
            fill="url(#xmas-red)"
          />
          {/* Pliegue interior oscuro para dar volumen */}
          <path
            d="M52 24 C63 24, 74 33, 81 48 C72 42, 62 41, 56 46 C59 38, 57 29, 52 24 Z"
            fill="#8E1B20"
            opacity="0.55"
          />
          {/* Brillo sutil en la curva superior */}
          <path
            d="M25 62 C28 41, 41 27, 56 26"
            stroke="#FF8A8E"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* Estrellita navideña dorada en la punta con halo luminoso visible */}
          <g className="xmas-hat-star">
            <circle cx="83" cy="54" r="21" fill="url(#xmas-star-glow)" />
            {/* Destellos finos en cruz (luz navideña elegante, sin exagerar) */}
            <path
              d="M83 38.5 V69.5 M67.5 54 H98.5"
              stroke="#FFF6C7"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M83 43 L85.9 50.1 L93.5 50.6 L87.7 55.4 L89.5 62.8 L83 58.8 L76.5 62.8 L78.3 55.4 L72.5 50.6 L80.1 50.1 Z"
              fill="#FFD24C"
              stroke="#FFF8D4"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            <circle cx="83" cy="53.6" r="2.6" fill="#FFFFFF" opacity="0.95" />
          </g>
        </g>

        {/* Banda de pelo blanco crema asentada arriba de la «l» */}
        <rect
          x="10"
          y="67"
          width="58"
          height="16"
          rx="8"
          fill="url(#xmas-fur)"
          stroke="#E4DDD3"
          strokeWidth="1"
        />
        <path
          d="M16 72.5 C27 70.8, 50 70.8, 61 72.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
    </span>
  );
}

/**
 * Acumulación sutil y orgánica de nieve en el borde inferior del footer.
 * Comparte exactamente la misma ventana automática (15 nov – 15 ene y ?navidad=1/0).
 */
export function ChristmasSnowDrift() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isChristmasSeason());
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-10 h-3.5 sm:h-5 md:h-6 lg:h-7"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block drop-shadow-[0_-4px_12px_rgba(255,253,249,0.28)]"
      >
        <defs>
          <linearGradient id="xmas-snow-front" x1="720" y1="6" x2="720" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#F6F2EC" />
            <stop offset="100%" stopColor="#DCD5CA" />
          </linearGradient>
        </defs>

        {/* Capa trasera suave para dar relieve natural de ventisca */}
        <path
          d="M0 28 C65 12, 130 34, 210 20 C290 8, 365 32, 455 18 C540 6, 620 30, 715 17 C805 6, 885 31, 975 19 C1065 8, 1150 32, 1245 18 C1325 8, 1390 25, 1440 16 L1440 48 L0 48 Z"
          fill="#CFC8BE"
          opacity="0.52"
        />

        {/* Manto principal de nieve posada con montículos suaves, fino y sin exagerar */}
        <path
          d="M0 33 C55 20, 115 13, 180 26 C245 38, 315 12, 390 24 C465 36, 535 14, 615 27 C695 39, 770 11, 855 24 C935 36, 1015 15, 1095 27 C1175 38, 1255 12, 1340 25 C1385 32, 1415 22, 1440 26 L1440 48 L0 48 Z"
          fill="url(#xmas-snow-front)"
        />

        {/* Brillo fino en las crestas superiores */}
        <path
          d="M0 33 C55 20, 115 13, 180 26 C245 38, 315 12, 390 24 C465 36, 535 14, 615 27 C695 39, 770 11, 855 24 C935 36, 1015 15, 1095 27 C1175 38, 1255 12, 1340 25 C1385 32, 1415 22, 1440 26"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeOpacity="0.95"
        />
      </svg>
    </div>
  );
}
