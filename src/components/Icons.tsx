import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
}

const baseProps = (size: number | string = 24, strokeWidth: number | string = 2, className = '') => ({
  xmlns: 'http://www.w3.org/2000/svg',
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
});

export const ArrowUpRight: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export const ArrowUp: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </svg>
);

export const X: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const Sparkles: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

export const RefreshCw: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </svg>
);

export const Plus: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

export const Play: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
);

export const Pause: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

export const Volume2: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const VolumeX: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="22" x2="16" y1="9" y2="15" />
    <line x1="16" x2="22" y1="9" y2="15" />
  </svg>
);

export const ZoomIn: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" x2="16.65" y1="21" y2="16.65" />
    <line x1="11" x2="11" y1="8" y2="14" />
    <line x1="8" x2="14" y1="11" y2="11" />
  </svg>
);

export const CheckCircle2: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const Copy: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

export const Check: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const MapPin: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const Mail: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const Palette: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
);

export const Music: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

export const Film: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 3v18" />
    <path d="M3 7.5h4" />
    <path d="M3 12h18" />
    <path d="M3 16.5h4" />
    <path d="M17 3v18" />
    <path d="M17 7.5h4" />
    <path d="M17 16.5h4" />
  </svg>
);

export const Mic: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" x2="12" y1="19" y2="22" />
  </svg>
);

export const PenTool: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
    <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
    <path d="m2.3 2.3 7.286 7.286" />
    <circle cx="11" cy="11" r="2" />
  </svg>
);

export const Compass: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

export const Trophy: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export const Layers: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </svg>
);

export const BookOpen: React.FC<IconProps> = ({ size, strokeWidth, className, ...props }) => (
  <svg {...baseProps(size, strokeWidth, className)} {...props}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

