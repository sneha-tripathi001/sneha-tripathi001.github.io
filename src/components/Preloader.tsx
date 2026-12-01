import { useCallback, useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import '../styles/preloader.css';

interface PreloaderProps {
  onDone: () => void;
}

const PRELOAD_IMAGES = [
  asset('/assets/work/dance_stage_gola.jpg'),
  asset('/assets/work/painting_dome_sunset.jpg'),
  asset('/assets/work/drawing_cards_trio.jpg'),
  asset('/assets/work/art_owl_bodyart.jpg'),
];

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function DigitColumn({ value }: { value: number }) {
  const safeVal = Math.max(0, Math.min(9, value));
  return (
    <div className="preloader-percent-digit" aria-hidden="true">
      <div
        className="preloader-percent-digit-reel"
        style={{ transform: `translate3d(0, -${safeVal * 1.2}em, 0)` }}
      >
        {DIGITS.map((d) => (
          <div key={d} className="preloader-percent-digit-num">
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Exact Lusion-style Preloader:
 * - Obsidian black canvas (#000) matching https://lusion.co/
 * - Giant bottom-left rolling odometer percent digits (000 -> 100)
 * - Centered glowing progress pill that morphs cleanly into Sneha's geometric "S" logo
 *   mark (replacing Lusion's modular "L" emblem) and expands to reveal the white site.
 */
export function Preloader({ onDone }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'morphed' | 'revealing' | 'done'>('loading');
  const assetsReadyRef = useRef(false);
  const completedRef = useRef(false);
  const doneCalledRef = useRef(false);

  const finishSequence = useCallback(() => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    document.body.classList.remove('is-locked');
    onDone();
    setPhase('done');
  }, [onDone]);

  // Lock body scroll during intro
  useEffect(() => {
    document.body.classList.add('is-locked');
    return () => {
      document.body.classList.remove('is-locked');
    };
  }, []);

  // Preload hero assets & fonts in background (hard cap 1.6s so we never stall)
  useEffect(() => {
    let loaded = 0;
    const total = PRELOAD_IMAGES.length + 1;
    const bump = () => {
      loaded += 1;
      if (loaded >= total) {
        assetsReadyRef.current = true;
      }
    };

    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(bump).catch(bump);
    } else {
      bump();
    }

    const fallbackTimer = window.setTimeout(() => {
      assetsReadyRef.current = true;
    }, 1500);

    return () => window.clearTimeout(fallbackTimer);
  }, []);

  // Lusion-paced smooth numeric ramp from 000 to 100
  useEffect(() => {
    const startTime = performance.now();
    const minDuration = 1650; // ms smooth odometer traversal
    let rafId = 0;

    const tick = (now: number) => {
      if (completedRef.current) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / minDuration);
      // Cubic ease-in-out curve for authentic Lusion cadence
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      let targetPct = Math.round(eased * 100);

      // Hold gently at 94% only if fonts/images are still settling past minDuration
      if (!assetsReadyRef.current && elapsed < 2200 && targetPct > 94) {
        targetPct = 94;
      }

      setPercent(targetPct);

      if (targetPct >= 100) {
        completedRef.current = true;
        setPhase('morphed');

        // Pause cleanly on crisp geometric "S" logo at 100%, then zoom-punch reveal
        window.setTimeout(() => {
          setPhase('revealing');
          window.setTimeout(() => {
            finishSequence();
          }, 760);
        }, 680);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finishSequence]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPercent(100);
    setPhase('morphed');
    window.setTimeout(() => {
      setPhase('revealing');
      window.setTimeout(finishSequence, 520);
    }, 240);
  };

  if (phase === 'done') return null;

  const padded = String(percent).padStart(3, '0');
  const d0 = Number(padded[0]);
  const d1 = Number(padded[1]);
  const d2 = Number(padded[2]);
  const showLogo = phase !== 'loading';

  return (
    <div
      id="preloader"
      className={`lusion-exact-preloader ${
        phase === 'revealing' ? 'is-revealing' : ''
      } ${phase === 'morphed' ? 'is-morphed' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${percent}%`}
    >
      <div className="lusion-preloader-backdrop" />

      <div className="lusion-preloader-center">
        <div className="lusion-preloader-stage">
          {/* Horizontal Lusion bar that fills to 100% then morphs into the S emblem */}
          <div className={`lusion-preloader-bar-wrap ${showLogo ? 'is-morphed' : ''}`}>
            <div
              className="lusion-preloader-bar-fill"
              style={{ width: `${percent}%` }}
            />
          </div>

          {/* Geometric modular "S" mark in Lusion's architectural proportions */}
          <div className={`lusion-preloader-s-mark ${showLogo ? 'is-visible' : ''}`}>
            <svg
              className="lusion-preloader-s-outline"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Crisp Lusion-style geometric slab "S" replacing the "L" emblem */}
              <path
                d="M90 18H44C28.536 18 16 30.536 16 46C16 61.464 28.536 70 44 70H74C78.4183 70 82 73.5817 82 78C82 82.4183 78.4183 86 74 86H24V104H76C91.464 104 104 91.464 104 76C104 60.536 91.464 52 76 52H46C41.5817 52 38 48.4183 38 44C38 39.5817 41.5817 36 46 36H90V18Z"
                fill="#FFFFFF"
              />
              {/* Accent Lusion Cobalt Spark Dot inside upper/lower counter rhythm */}
              <circle cx="98" cy="26" r="6" fill="#1A2FFB" />
            </svg>
          </div>
        </div>

        <div className="lusion-preloader-meta">
          SNEHA TRIPATHI · PORTFOLIO
        </div>
      </div>

      {/* Bottom-left Giant Rolling Digit Counter matching Lusion #preloader-percent-digits */}
      <div id="preloader-percent-digits" aria-label={`${percent}%`}>
        <DigitColumn value={d0} />
        <DigitColumn value={d1} />
        <DigitColumn value={d2} />
        <span className="preloader-percent-symbol">%</span>
      </div>

      <button
        type="button"
        className="lusion-preloader-skip"
        onClick={handleSkip}
        aria-label="Skip intro loader"
      >
        Skip
      </button>
    </div>
  );
}

export default Preloader;
