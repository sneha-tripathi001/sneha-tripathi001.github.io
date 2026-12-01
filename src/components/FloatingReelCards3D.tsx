import { useEffect, useRef, useState } from 'react';
import { creativeActivities, CreativeActivity } from '../data/profile';
import { asset } from '../lib/asset';

interface FloatingReelCards3DProps {
  onSelectCard?: (item: CreativeActivity) => void;
}

const CARD_LAYOUTS = [
  { x: -30, y: -15, ry: 11, rx: 4, baseZ: 0.04 },
  { x: 29, y: -12, ry: -11, rx: 4, baseZ: 0.14 },
  { x: -26, y: 15, ry: 9, rx: -3, baseZ: 0.25 },
  { x: 30, y: 13, ry: -9, rx: -3, baseZ: 0.36 },
  { x: -29, y: -13, ry: 12, rx: 3, baseZ: 0.47 },
  { x: 27, y: 15, ry: -12, rx: -4, baseZ: 0.58 },
  { x: -25, y: 11, ry: 8, rx: 3, baseZ: 0.69 },
  { x: 28, y: -11, ry: -9, rx: -3, baseZ: 0.80 },
  { x: -27, y: 14, ry: 10, rx: -2, baseZ: 0.90 },
];

/**
 * Adaptive Creative Reel Cards Deck:
 * - Desktop (>1024px): Lusion-inspired 3D spatial flying cards deck gliding through Z-depth past camera.
 * - Mobile & Tablet (<=1024px): Dedicated touch-optimized responsive card reel with 16:9 continuous videos,
 *   crisp metadata tags, and zero card/text overlap.
 */
export function FloatingReelCards3D(_props: FloatingReelCards3DProps = {}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const countLabel = String(creativeActivities.length).padStart(2, '0');

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let smoothProgress = 0.08;
    let rafId: number;

    const tick = () => {
      const stage = stageRef.current;
      if (stage && window.innerWidth > 1024) {
        const rect = stage.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        // Begin advancing smoothly as soon as stage enters viewport
        const rawProgress = Math.min(1, Math.max(0, (-rect.top + window.innerHeight * 0.25) / (scrollable + window.innerHeight * 0.25)));
        smoothProgress += (rawProgress - smoothProgress) * 0.12;

        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const layout = CARD_LAYOUTS[idx % CARD_LAYOUTS.length];
          const rel = smoothProgress * 1.15 - layout.baseZ * 0.88;
          const zPx = -500 + rel * 980;
          const fadeIn = Math.min(1, Math.max(0, (rel + 0.55) / 0.35));
          const fadeOut = Math.min(1, Math.max(0, (0.92 - rel) / 0.22));
          const opacity = Math.min(fadeIn, fadeOut);
          const scale = Math.max(0.66, Math.min(1.12, 0.8 + rel * 0.34));

          const xShift = layout.x + pointerRef.current.x * -2.2;
          const yShift = layout.y * (1 - Math.min(0.35, Math.max(-0.25, rel * 0.22))) + pointerRef.current.y * -1.8;

          const ry = layout.ry + pointerRef.current.x * 3.0;
          const rx = layout.rx - pointerRef.current.y * 2.2;

          el.style.opacity = `${Math.max(0.06, opacity).toFixed(3)}`;
          el.style.zIndex = `${Math.round(50 + rel * 40)}`;
          el.style.pointerEvents = opacity > 0.4 ? 'auto' : 'none';
          el.style.transform = `translate3d(calc(-50% + ${xShift.toFixed(1)}vw), calc(-50% + ${yShift.toFixed(1)}vh), ${zPx.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="floating-reel-deck-wrapper">
      {/* ================================================================
          1. DESKTOP 3D PERSPECTIVE TUNNEL (>1024px)
          ================================================================ */}
      <div ref={stageRef} className="floating-tunnel-stage desktop-only-tunnel">
        <div className="floating-tunnel-sticky">
          <div className="floating-tunnel-center-label" aria-hidden="true">
            <span className="lusion-hud-tag">{countLabel} AUTHENTIC CREATIVE PRACTICES IN CONTINUOUS MOTION</span>
            <h3 className="floating-tunnel-backdrop-word">CREATIVE DISCIPLINES</h3>
          </div>

          <div className="floating-tunnel-perspective">
            {creativeActivities.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="floating-3d-video-card"
              >
                <div className="floating-3d-video-media">
                  <video
                    src={asset(`/assets/films/${item.film}.mp4`)}
                    poster={asset(`/assets/films/${item.film}.jpg`)}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
                <div className="floating-3d-card-meta">
                  <div>
                    <span className="floating-3d-card-cat">{item.aspect}</span>
                    <div className="floating-3d-card-title">{item.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================================================================
          2. MOBILE & TABLET RESPONSIVE DECK (<=1024px)
          ================================================================ */}
      <div className="mobile-tablet-reel-deck">
        <div className="mobile-reel-track-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            <span className="status-dot-lusion" style={{ flexShrink: 0 }} />
            <span className="lusion-hud-tag" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {countLabel} PRACTICES IN MOTION
            </span>
          </div>
          <span className="mobile-reel-counter" style={{ flexShrink: 0 }}>
            {String(activeMobileIndex + 1).padStart(2, '0')} / {countLabel}
          </span>
        </div>

        <div
          className="mobile-reel-horizontal-track"
          onScroll={(e) => {
            const target = e.currentTarget;
            const scrollLeft = target.scrollLeft;
            const cardWidth = target.clientWidth * 0.82;
            const newIndex = Math.min(
              creativeActivities.length - 1,
              Math.max(0, Math.round(scrollLeft / cardWidth))
            );
            setActiveMobileIndex(newIndex);
          }}
        >
          {creativeActivities.map((item) => (
            <div key={item.id} className="mobile-reel-card">
              <div className="mobile-reel-media">
                <video
                  src={asset(`/assets/films/${item.film}.mp4`)}
                  poster={asset(`/assets/films/${item.film}.jpg`)}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <span className="mobile-reel-index-badge">{item.index}</span>
              </div>

              <div className="mobile-reel-content">
                <span className="mobile-reel-aspect">{item.aspect.toUpperCase()}</span>
                <h4 className="mobile-reel-title">{item.title}</h4>
                <div className="mobile-reel-tags">
                  {item.tags.slice(0, 3).map((tag, tIdx) => (
                    <span key={tIdx} className="mobile-reel-tag-chip">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Swipe navigation indicator dots */}
        <div className="mobile-reel-dots">
          {creativeActivities.map((item, idx) => (
            <span
              key={item.id}
              className={`mobile-reel-dot ${activeMobileIndex === idx ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FloatingReelCards3D;
