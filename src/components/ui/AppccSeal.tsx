interface Props {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Logo vectorial SVG del sello APPCC (3 aros verde oscuro + 3 checks verde lima
 * rematados en tenedor, cuchara y cuchillo + siglas APPCC, fondo 100% transparente).
 */
export default function AppccSeal({ variant = 'light', className = '' }: Props) {
  const textColor = variant === 'dark' ? '#F5EDE2' : '#161211';

  return (
    <svg
      viewBox="0 0 280 162"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="APPCC"
      className={className}
    >
      {/* 1. Aro izquierdo + check-tenedor */}
      <circle cx="44" cy="64" r="30" stroke="#2E8B40" strokeWidth="8.5" />
      <path
        d="M28 61 L44 77 L75 44"
        stroke="#82BE37"
        strokeWidth="8.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      {/* Cabeza del tenedor */}
      <g transform="translate(77 41) rotate(-45)">
        <path
          d="M-3 -7 H8 C11 -7 13 -5 13 -2 V2 C13 5 11 7 8 7 H-3 Z"
          fill="#82BE37"
        />
        <rect x="11" y="-7" width="17" height="2.4" rx="1.2" fill="#82BE37" />
        <rect x="11" y="-3" width="18" height="2.2" rx="1.1" fill="#82BE37" />
        <rect x="11" y="0.8" width="18" height="2.2" rx="1.1" fill="#82BE37" />
        <rect x="11" y="4.6" width="17" height="2.4" rx="1.2" fill="#82BE37" />
      </g>

      {/* 2. Aro central + check-cuchara */}
      <circle cx="126" cy="64" r="30" stroke="#2E8B40" strokeWidth="8.5" />
      <path
        d="M110 61 L126 77 L159 42"
        stroke="#82BE37"
        strokeWidth="8.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      {/* Cabeza de la cuchara */}
      <ellipse
        cx="172"
        cy="29"
        rx="18.5"
        ry="11.5"
        transform="rotate(-44 172 29)"
        fill="#82BE37"
      />

      {/* 3. Aro derecho + check-cuchillo */}
      <circle cx="208" cy="64" r="30" stroke="#2E8B40" strokeWidth="8.5" />
      <path
        d="M192 61 L208 77 L237 47"
        stroke="#82BE37"
        strokeWidth="8.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      {/* Hoja del cuchillo */}
      <path
        d="M233 49 L264 17 C271 11 275 13 271 21 C264 33 250 45 239 53 Z"
        fill="#82BE37"
      />

      {/* Siglas APPCC */}
      <text
        x="140"
        y="150"
        textAnchor="middle"
        fill={textColor}
        fontSize="60"
        fontWeight="800"
        letterSpacing="4"
        fontFamily="var(--font-sans), -apple-system, BlinkMacSystemFont, sans-serif"
      >
        APPCC
      </text>
    </svg>
  );
}
