import React from 'react';

interface TopaCaseritaSealProps {
  size?: number;
  className?: string;
}

export const TopaCaseritaSeal: React.FC<TopaCaseritaSealProps> = ({
  size = 48,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`topa-seal ${className}`}
      role="img"
      aria-label="Logo Topa Caserita — Pastas y Algo Más"
    >
      {/* Warm cream/peach-yellow circular badge echoing Topa Caserita's real logo */}
      <circle cx="60" cy="60" r="56" fill="#FBEAC3" stroke="#18231C" strokeWidth="3.5" />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#D4A12A"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* Delicate animated steam curls */}
      <path
        className="seal-steam-1"
        d="M44 29 C45 23 50 23 49 28"
        stroke="#18231C"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        className="seal-steam-2"
        d="M59 24 C60 18 65 18 64 23"
        stroke="#18231C"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Tossed pasta/ingredients above skillet (playful toss on hover) */}
      <g className="seal-toss">
        <ellipse
          cx="46"
          cy="45"
          rx="6"
          ry="3.6"
          transform="rotate(-20 46 45)"
          fill="#C2492B"
        />
        <ellipse
          cx="61"
          cy="38"
          rx="6.8"
          ry="4.2"
          transform="rotate(12 61 38)"
          fill="#E5B230"
          stroke="#18231C"
          strokeWidth="1.2"
        />
        <circle cx="74" cy="46" r="3.6" fill="#5A6E59" />
        <circle cx="53" cy="52" r="2.2" fill="#18231C" opacity="0.7" />
        <circle cx="67" cy="50" r="2" fill="#C2492B" opacity="0.85" />
      </g>

      {/* Minimalist black skillet tossing ingredients */}
      <path
        d="M27 61 C31 71 43 74 59 72 C73 70 81 65 84 57 L27 61 Z"
        fill="#18231C"
      />
      <path
        d="M82 58.5 L100 52"
        stroke="#18231C"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      {/* Highlight rim on pan */}
      <path
        d="M35 63.5 C46 65.5 64 64.5 76 60.5"
        stroke="#FBEAC3"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Script-style Topa Caserita lettering */}
      <text
        x="60"
        y="90"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="14.5"
        fill="#18231C"
        letterSpacing="-0.3"
      >
        Topa Caserita
      </text>
      <text
        x="60"
        y="102"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="6.4"
        fill="#5A6E59"
        letterSpacing="1.3"
      >
        PASTAS Y ALGO MÁS
      </text>
    </svg>
  );
};
