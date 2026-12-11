import React from "react";

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export const GavelIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M28 14L40 26M22 20L34 32M19 17L31 5L47 21L35 33L19 17Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M26 26L10 42C8.5 43.5 8.5 46 10 47.5C11.5 49 14 49 15.5 47.5L31.5 31.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M34 52H56M38 46H52C53.1 46 54 46.9 54 48V52H36V48C36 46.9 36.9 46 38 46Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ScalesIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 10V52M18 52H46M14 20H50"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 20L9 34H23L16 20Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M9 34C9 37.9 12.1 41 16 41C19.9 41 23 37.9 23 34"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M48 20L41 34H55L48 20Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M41 34C41 37.9 44.1 41 48 41C51.9 41 55 37.9 55 34"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <circle cx="32" cy="10" r="3" fill={color} />
  </svg>
);

export const LawBookIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M14 10H46C48.2 10 50 11.8 50 14V50C50 52.2 48.2 54 46 54H14C11.8 54 10 52.2 10 50V14C10 11.8 11.8 10 14 10Z"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path d="M18 10V54" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M25 22H43M25 30H43M25 38H37"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const ShieldAlertIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 8L52 16V31C52 44.5 43.2 53.5 32 58C20.8 53.5 12 44.5 12 31V16L32 8Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M32 22V35"
      stroke={color}
      strokeWidth={strokeWidth + 0.8}
      strokeLinecap="round"
    />
    <circle cx="32" cy="43" r="2.5" fill={color} />
  </svg>
);

export const PeopleGroupIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="20" r="7" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M18 48C18 40.3 24.3 34 32 34C39.7 34 46 40.3 46 48"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <circle cx="15" cy="24" r="5" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M6 47C6 41.5 10 37 15 37"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <circle cx="49" cy="24" r="5" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M58 47C58 41.5 54 37 49 37"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const HeartCrackIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 54C32 54 10 40 10 23C10 15.8 15.6 10 22.5 10C26.8 10 30.6 12.2 32 15.6C33.4 12.2 37.2 10 41.5 10C48.4 10 54 15.8 54 23C54 40 32 54 32 54Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M32 16L27 27L35 32L29 44"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect
      x="10"
      y="14"
      width="44"
      height="40"
      rx="5"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path
      d="M10 26H54M22 8V18M42 8V18"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <text
      x="32"
      y="46"
      textAnchor="middle"
      fill={color}
      fontSize="18"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      27
    </text>
  </svg>
);

export const ChildAgeIcon: React.FC<IconProps> = ({
  size = 88,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="24" stroke={color} strokeWidth={strokeWidth} />
    <text
      x="32"
      y="39"
      textAnchor="middle"
      fill={color}
      fontSize="21"
      fontWeight="900"
      fontFamily="sans-serif"
    >
      &lt;18
    </text>
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({
  size = 40,
  color = "#4ADE80",
  strokeWidth = 3,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M10 16.5L14.2 20.5L22.5 11.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CrossCircleIcon: React.FC<IconProps> = ({
  size = 40,
  color = "#EF4444",
  strokeWidth = 3,
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M11 11L21 21M21 11L11 21"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const WarningTriangleIcon: React.FC<IconProps> = ({
  size = 76,
  color = "#FACC15",
  strokeWidth = 2.4,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 10L56 52H8L32 10Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M32 26V39"
      stroke={color}
      strokeWidth={strokeWidth + 0.6}
      strokeLinecap="round"
    />
    <circle cx="32" cy="46" r="2.4" fill={color} />
  </svg>
);

export const MegaphoneIcon: React.FC<IconProps> = ({
  size = 76,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M14 26H24L46 14V48L24 36H14C11.8 36 10 34.2 10 32V30C10 27.8 11.8 26 14 26Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M20 36L24 50H30L26 36"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M52 24C54.5 27 54.5 35 52 38"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);
