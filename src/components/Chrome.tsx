import { useEffect, useState } from 'react';

/**
 * Lusion-style right-edge pill scroll indicator + subtle top hairline progress bar
 */
export function ScrollProgress() {
  const [ratio, setRatio] = useState(0);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setRatio(Math.min(Math.max(window.scrollY / scrollHeight, 0), 1));
      }
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 750);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Subtle Lusion Blue Hairline Progress */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: 'transparent',
          zIndex: 9999,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <div
          style={{
            height: '100%',
            width: `${ratio * 100}%`,
            background: 'linear-gradient(90deg, #1a2ffb 0%, #38bdf8 100%)',
            transition: 'width 0.08s linear',
          }}
        />
      </div>

      {/* Lusion Vertical Pill Scrollbar Indicator on Right Edge */}
      <div
        className={`lusion-scroll-indicator ${scrolling ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <div
          className="lusion-scroll-indicator-bar"
          style={{
            transform: `translate3d(0, ${ratio * 96}px, 0)`,
          }}
        />
      </div>
    </>
  );
}
