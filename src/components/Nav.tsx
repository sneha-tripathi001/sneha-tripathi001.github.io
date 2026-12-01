import { useState, useEffect } from 'react';
import { useRouter, Link } from '../lib/router';
import { routes, profile } from '../data/profile';
import { useSound } from './Audio';
import { X, ArrowUpRight } from './Icons';

export function Nav() {
  const { path } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isPlaying, togglePlay, playChime, playTick } = useSound();

  // Track scroll position for header glassmorphism
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close nav on ESC key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    playChime(3);
    setIsOpen(false);
  };

  return (
    <>
      <header className={`lusion-header-wrap ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="lusion-header-inner">
          {/* Logo / Brand Mark with Frosted Pill Backing */}
          <Link
            to="/"
            className="lusion-header-logo"
            onMouseEnter={playTick}
            onClick={() => playChime(1)}
          >
            <span className="status-dot-lusion" />
            <span>SNEHA TRIPATHI</span>
          </Link>

          {/* Right Header Navigation Controls */}
          <div className="lusion-header-right">
            {/* Sound Toggle Button — Ludovico Einaudi · Nuvole Bianche */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {isPlaying && (
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-blue)',
                    padding: '6px 12px',
                    borderRadius: '99px',
                    background: 'rgba(26, 47, 251, 0.08)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(26, 47, 251, 0.14)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  className="desktop-track-indicator"
                >
                  <span className="status-dot-lusion" style={{ width: '6px', height: '6px' }} />
                  Nuvole Bianche · Einaudi
                </span>
              )}
              <button
                onClick={togglePlay}
                onMouseEnter={playTick}
                className={`lusion-sound-btn ${isPlaying ? 'is-unmuted' : ''}`}
                title={isPlaying ? 'Pause: Ludovico Einaudi — Nuvole Bianche' : 'Play: Ludovico Einaudi — Nuvole Bianche'}
                aria-label="Toggle Soundtrack"
              >
                {!isPlaying ? (
                  <span className="lusion-sound-muted-line" aria-hidden="true" />
                ) : (
                  <div className="lusion-sound-bars">
                    <div className="lusion-sound-bar playing" />
                    <div className="lusion-sound-bar playing" />
                    <div className="lusion-sound-bar playing" />
                    <div className="lusion-sound-bar playing" />
                  </div>
                )}
              </button>
            </div>

            {/* Lusion Expanding Pill ("Let's talk") */}
            <Link
              to="/contact"
              className="lusion-talk-btn"
              onMouseEnter={playTick}
              onClick={() => playChime(4)}
            >
              <span className="lusion-talk-btn-dot" />
              <span className="lusion-talk-btn-text">Let's talk</span>
              <span className="lusion-talk-btn-arrow">
                <ArrowUpRight size={15} />
              </span>
            </Link>

            {/* Lusion Menu Button with 2 Animated Rotating Dots */}
            <button
              onClick={() => {
                playChime(2);
                setIsOpen(true);
              }}
              onMouseEnter={playTick}
              className="lusion-menu-btn"
              aria-label="Open Navigation Menu"
            >
              <span>Menu</span>
              <div className="lusion-menu-dots">
                <span className="lusion-menu-dot" />
                <span className="lusion-menu-dot" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Architectural Nav Overlay */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(30px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'var(--base-padding-y) var(--base-padding-x)',
          }}
          role="dialog"
          aria-modal="true"
        >
          {/* Top Bar inside Overlay */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div className="lusion-header-logo">
              <span className="status-dot-lusion" />
              <span>NAVIGATION DIRECTORY</span>
            </div>

            <button
              onClick={() => {
                playChime(0);
                setIsOpen(false);
              }}
              className="lusion-menu-btn"
              style={{ background: 'var(--color-dark-white)' }}
            >
              <span>Close</span>
              <X size={15} />
            </button>
          </div>

          {/* Links List */}
          <nav
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(1rem, 2.5vh, 2rem)',
              margin: 'auto 0',
            }}
          >
            {routes.map((r) => {
              const isActive = path === r.path;
              return (
                <Link
                  key={r.path}
                  to={r.path}
                  onMouseEnter={playTick}
                  onClick={handleLinkClick}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: '20px',
                    fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)',
                    fontWeight: 450,
                    letterSpacing: '-0.035em',
                    lineHeight: 1.05,
                    color: isActive ? 'var(--color-blue)' : 'var(--color-black)',
                    opacity: isActive ? 1 : 0.72,
                    transition: 'all 0.3s ease',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--color-grey-text)' }}>
                    {r.index}
                  </span>
                  <span>{r.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom HUD metadata */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '24px',
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-grey-text)' }}>
                Direct Channel
              </span>
              <p style={{ fontSize: '0.9375rem', marginTop: '4px', fontWeight: 500 }}>
                {profile.contact.email}
              </p>
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-grey-text)' }}>
                Origin
              </span>
              <p style={{ fontSize: '0.9375rem', marginTop: '4px' }}>
                {profile.location}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.875rem', textDecoration: 'underline' }}
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.contact.instagram}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.875rem', textDecoration: 'underline' }}
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Nav;
