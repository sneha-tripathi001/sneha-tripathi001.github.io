import React from 'react';
import {
  Palette,
  Music,
  Film,
  Mic,
  PenTool,
  Compass,
  Trophy,
  Layers,
  BookOpen,
  Sparkles,
} from './Icons';

interface AppIconItem {
  id: string;
  label: string;
  sub: string;
  accent: string;
  bg: string;
  Icon: React.FC<{ size?: number | string; className?: string }>;
}

const APP_ICONS: AppIconItem[] = [
  {
    id: 'art',
    label: 'Fine Art',
    sub: 'Watercolor & Sketch',
    accent: '#1a2ffb',
    bg: 'rgba(26, 47, 251, 0.08)',
    Icon: Palette,
  },
  {
    id: 'dance',
    label: 'Choreography',
    sub: 'Basti Stage 2nd',
    accent: '#e11d48',
    bg: 'rgba(225, 29, 72, 0.08)',
    Icon: Music,
  },
  {
    id: 'ink',
    label: 'Ink & Craft',
    sub: 'Royal Court Trio',
    accent: '#7c3aed',
    bg: 'rgba(124, 58, 237, 0.08)',
    Icon: PenTool,
  },
  {
    id: 'reels',
    label: 'Reels & Motion',
    sub: 'Short-Form Film',
    accent: '#0284c7',
    bg: 'rgba(2, 132, 199, 0.08)',
    Icon: Film,
  },
  {
    id: 'voice',
    label: 'Voice & Cast',
    sub: 'Storytelling & Mic',
    accent: '#ea580c',
    bg: 'rgba(234, 88, 12, 0.08)',
    Icon: Mic,
  },
  {
    id: 'design',
    label: 'Design Thinking',
    sub: 'Simplilearn Certified',
    accent: '#1a2ffb',
    bg: 'rgba(26, 47, 251, 0.08)',
    Icon: Compass,
  },
  {
    id: 'sports',
    label: 'State Athlete',
    sub: 'Basketball Captain',
    accent: '#059669',
    bg: 'rgba(5, 150, 105, 0.08)',
    Icon: Trophy,
  },
  {
    id: 'commerce',
    label: 'B.Com 72.8%',
    sub: 'Analytical Merit',
    accent: '#4f46e5',
    bg: 'rgba(79, 70, 229, 0.08)',
    Icon: BookOpen,
  },
  {
    id: 'mandala',
    label: 'Body Art',
    sub: 'Mandala Detail',
    accent: '#9333ea',
    bg: 'rgba(147, 51, 234, 0.08)',
    Icon: Sparkles,
  },
  {
    id: 'displays',
    label: 'Exhibition',
    sub: 'Thematic Craft',
    accent: '#0891b2',
    bg: 'rgba(8, 145, 178, 0.08)',
    Icon: Layers,
  },
];

interface MovingAppIconsProps {
  variant?: 'dock' | 'ribbon';
  subset?: 'all' | 'creative' | 'academic';
  className?: string;
}

export function MovingAppIcons({
  variant = 'ribbon',
  subset = 'all',
  className = '',
}: MovingAppIconsProps) {
  const filtered =
    subset === 'creative'
      ? APP_ICONS.slice(0, 6)
      : subset === 'academic'
      ? APP_ICONS.slice(4, 10)
      : APP_ICONS;

  if (variant === 'dock') {
    return (
      <div className={`moving-app-dock-grid ${className}`} aria-label="Creative Disciplines App Icons">
        {filtered.slice(0, 6).map((item) => {
          const IconComp = item.Icon;
          return (
            <div
              key={item.id}
              className="moving-app-tile"
            >
              <div
                className="moving-app-squircle"
                style={{
                  background: item.bg,
                  color: item.accent,
                  borderColor: `${item.accent}24`,
                }}
              >
                <IconComp size={20} />
              </div>
              <div className="moving-app-meta">
                <span className="moving-app-label">{item.label}</span>
                <span className="moving-app-sub">{item.sub}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Steady horizontal kinetic ribbon marquee (zero vertical bounce)
  const stream = [...filtered, ...filtered, ...filtered];

  return (
    <div className={`moving-app-ribbon-wrap ${className}`} aria-label="Interactive Disciplines Stream">
      <div className="moving-app-ribbon-track">
        {stream.map((item, idx) => {
          const IconComp = item.Icon;
          return (
            <div
              key={`${item.id}-${idx}`}
              className="moving-app-pill-card"
            >
              <div
                className="moving-app-squircle moving-app-squircle--sm"
                style={{
                  background: item.bg,
                  color: item.accent,
                  borderColor: `${item.accent}24`,
                }}
              >
                <IconComp size={18} />
              </div>
              <div className="moving-app-meta">
                <span className="moving-app-label">{item.label}</span>
                <span className="moving-app-sub">{item.sub}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MovingAppIcons;
