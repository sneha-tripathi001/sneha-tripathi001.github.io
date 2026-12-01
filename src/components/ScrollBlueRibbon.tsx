import { useEffect, useRef, useState } from 'react';

interface ScrollBlueRibbonProps {
  variant?: 'reel' | 'goal';
}

/**
 * Lusion's signature sweeping electric-blue -> cyan curved spline behind sections,
 * drawing progressively (`strokeDashoffset`) in sync with scroll progress.
 * Adaptive across mobile, tablet, and desktop screens with non-scaling stroke thickness.
 */
export function ScrollBlueRibbon({ variant = 'reel' }: ScrollBlueRibbonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const glowPathRef = useRef<SVGPathElement | null>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 812 : false
  );

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 812);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    const glowEl = glowPathRef.current;
    const wrapEl = wrapRef.current;
    if (!pathEl || !wrapEl) return;

    const totalLen = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLen}`;
    pathEl.style.strokeDashoffset = `${totalLen}`;
    if (glowEl) {
      glowEl.style.strokeDasharray = `${totalLen}`;
      glowEl.style.strokeDashoffset = `${totalLen}`;
    }

    let currentRatio = 0;
    let rafId: number;

    const tick = () => {
      const rect = wrapEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Compute normalized scroll ratio across section span
      const startY = vh * 0.94;
      const endY = -Math.max(rect.height * 0.78, 300);
      const rawRatio = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));

      currentRatio += (rawRatio - currentRatio) * 0.11;

      const drawLen = totalLen * Math.min(1, Math.max(0.03, currentRatio * 1.15));
      const dashOffset = Math.max(0, totalLen - drawLen);

      pathEl.style.strokeDashoffset = `${dashOffset.toFixed(1)}`;
      if (glowEl) {
        glowEl.style.strokeDashoffset = `${dashOffset.toFixed(1)}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, variant]);

  const isReel = variant === 'reel';
  const gradId = `lusion-blue-${variant}-${isMobile ? 'mob' : 'desk'}`;

  // Distinct fluid curves designed per screen geometry so it never stretches or pinches
  const viewBox = isMobile ? '0 0 400 860' : '0 0 1440 760';
  const dPath = isMobile
    ? isReel
      ? 'M -15 35 C 310 115, 395 245, 195 390 C -15 535, 85 695, 420 825'
      : 'M 415 40 C 110 135, -10 290, 200 440 C 390 565, 290 715, -20 830'
    : isReel
    ? 'M -80 80 C 260 -20, 480 260, 290 520 C 130 740, 40 540, 220 390 C 440 205, 860 110, 1280 410 C 1420 510, 1480 650, 1520 820'
    : 'M -60 140 C 310 -10, 560 440, 880 390 C 1180 340, 1290 40, 1020 -30 C 780 -90, 620 210, 890 510 C 1080 720, 1320 690, 1520 580';

  const coreStroke = isMobile ? 6 : isReel ? 16 : 15;
  const glowStroke = isMobile ? 20 : isReel ? 44 : 40;

  return (
    <div
      ref={wrapRef}
      className={`scroll-blue-ribbon scroll-blue-ribbon--${variant}`}
      aria-hidden="true"
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="none"
        className="scroll-blue-ribbon-svg"
      >
        <defs>
          {isReel ? (
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a2ffb" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          ) : (
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a2ffb" />
              <stop offset="52%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          )}
        </defs>

        {/* Soft volumetric halo behind stroke */}
        <path
          ref={glowPathRef}
          d={dPath}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={glowStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity={isMobile ? '0.14' : '0.16'}
        />

        {/* Crisp Lusion primary dynamic spline */}
        <path
          ref={pathRef}
          d={dPath}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={coreStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity={isMobile ? '0.42' : '0.82'}
        />
      </svg>
    </div>
  );
}

export default ScrollBlueRibbon;
