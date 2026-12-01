import React, { useEffect, useRef, useState } from 'react';

interface SplitFloatTextProps {
  text: string;
  italicWords?: string[];
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  /** Strength of float dispersion in px when outside center focus */
  spread?: number;
}

/**
 * Lusion-inspired SplitType floating word engine:
 * Each word floats gently outward with staggered X/Y offsets & micro-rotation
 * as the element enters or exits the viewport, and glides cleanly back to rest
 * (translate3d(0,0,0) rotate(0deg)) as you scroll it into view.
 */
export function SplitFloatText({
  text,
  italicWords = [],
  className = '',
  style,
  as: Tag = 'h2',
  spread = 48,
}: SplitFloatTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tokens = text.split(' ');
  const italicSet = new Set(italicWords.map((w) => w.toLowerCase()));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number;
    // Current smoothed dispersion ratio (-1 above viewport, 0 centered/settled, +1 below viewport)
    let smoothedDrift = 0;

    const tick = () => {
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const vw = window.innerWidth || 1200;
        const center = rect.top + rect.height * 0.5;

        // Deadzone in middle 58% of screen where words sit perfectly aligned in place!
        let targetDrift = 0;
        const enterStart = vh * 1.06;
        const enterEnd = vh * 0.72;
        const exitStart = vh * 0.14;
        const exitEnd = -vh * 0.18;

        if (rect.top > enterEnd) {
          targetDrift = Math.min(1, Math.max(0, (rect.top - enterEnd) / (enterStart - enterEnd)));
        } else if (center < exitStart) {
          targetDrift = -Math.min(1, Math.max(0, (exitStart - center) / (exitStart - exitEnd)));
        } else {
          targetDrift = 0;
        }

        smoothedDrift += (targetDrift - smoothedDrift) * 0.14;
        if (Math.abs(smoothedDrift) < 0.001) smoothedDrift = 0;

        // For body paragraphs OR mobile viewports (<= 812px), animate as a unified block
        // so wrapped heading lines and adjacent paragraphs never collide during scroll.
        const isParagraph = Tag === 'p';
        const useUnifiedBlock = isParagraph || vw <= 812;

        if (useUnifiedBlock) {
          const py = smoothedDrift * (vw <= 812 ? 8 : 14);
          const pOpacity = 1 - Math.min(0.45, Math.abs(smoothedDrift) * 0.45);
          el.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0)`;
          el.style.opacity = `${pOpacity.toFixed(3)}`;
          for (let i = 0; i < wordRefs.current.length; i++) {
            const span = wordRefs.current[i];
            if (span) {
              span.style.transform = 'none';
              span.style.opacity = '1';
            }
          }
        } else {
          el.style.transform = 'none';
          el.style.opacity = '1';
          for (let i = 0; i < wordRefs.current.length; i++) {
            const span = wordRefs.current[i];
            if (!span) continue;
            const seed = ((i * 37) % 11) - 5; // -5..5 deterministic per word
            const stagger = 0.7 + ((i % 4) * 0.22);
            const dy = smoothedDrift * spread * stagger + smoothedDrift * seed * 2.5;
            const dx = Math.abs(smoothedDrift) * seed * 3.5;
            const rot = smoothedDrift * seed * 0.9;
            const opacity = 1 - Math.min(0.55, Math.abs(smoothedDrift) * 0.5);

            span.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
            span.style.opacity = `${opacity.toFixed(3)}`;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [spread, Tag]);

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className} style={style}>
      {tokens.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?;:—]/g, '').toLowerCase();
        const isItalic = italicSet.has(cleanWord);
        return (
          <span
            key={idx}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            className="split-float-word"
            style={{
              display: 'inline-block',
              willChange: 'transform, opacity',
              marginRight: idx < tokens.length - 1 ? '0.26em' : 0,
            }}
          >
            {isItalic ? <em>{word}</em> : word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Lusion-style hover character scramble that resolves back cleanly.
 */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789•+';

export function ScrambleFloatText({
  text,
  triggerHover = false,
  className = '',
  style,
}: {
  text: string;
  triggerHover?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    if (!triggerHover) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = 14;
    let rafId: number;

    const step = () => {
      frame++;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '•' || ch === '·') {
          out += ch;
        } else if (i <= revealedCount) {
          out += ch;
        } else {
          out += SCRAMBLE_CHARS[(frame + i * 7) % SCRAMBLE_CHARS.length];
        }
      }
      setDisplay(out);

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [triggerHover, text]);

  return (
    <span className={className} style={style}>
      {display}
    </span>
  );
}

export default SplitFloatText;
