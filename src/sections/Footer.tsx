import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { Link } from '../lib/router';
import { ArrowUpRight, ArrowUp } from '../components/Icons';
import { getLenis } from '../lib/scroll';

export function Footer() {
  const [timeStr, setTimeStr] = useState('');

  // Live IST clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTimeStr(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-white)',
        borderTop: '1px solid var(--color-border)',
        paddingTop: 'calc(var(--base-padding-y) * 2)',
        paddingBottom: 'var(--base-padding-y)',
      }}
    >
      <div className="lusion-container">
        {/* Top Callout / Prompt */}
        <div className="lusion-grid" style={{ alignItems: 'flex-start', rowGap: '3rem', paddingBottom: '3.5rem' }}>
          <div className="lusion-col-8">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-blue)',
                display: 'block',
                marginBottom: '1rem',
              }}
            >
              COLLABORATIONS & INQUIRIES
            </span>

            <h2
              style={{
                fontSize: 'clamp(2.4rem, 5.2vw, 5rem)',
                fontWeight: 450,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                color: 'var(--color-black)',
                marginBottom: '1.25rem',
              }}
            >
              Let’s create something <em>unforgettable</em> together.
            </h2>

            <p style={{ color: 'var(--color-grey-text)', fontSize: '1.125rem', lineHeight: 1.6, maxWidth: '640px' }}>
              Available for creative direction, choreography, fine art commissions, digital storytelling, and educational initiatives.
            </p>
          </div>

          <div className="lusion-col-4" style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
            <Link
              to="/contact"
              className="lusion-talk-btn"
              style={{ textDecoration: 'none' }}
            >
              <span className="lusion-talk-btn-dot" />
              <span className="lusion-talk-btn-text">Get in touch</span>
              <span className="lusion-talk-btn-arrow">
                <ArrowUpRight size={14} />
              </span>
            </Link>

            <button
              onClick={scrollToTop}
              className="lusion-menu-btn"
              style={{ border: 'none' }}
            >
              <ArrowUp size={14} />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Lusion Crosshairs Divider */}
        <div className="lusion-scroll-container">
          <div className="lusion-cross-row">
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>
          <div>SNEHA TRIPATHI</div>
          <div className="lusion-cross-row">
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>
        </div>

        {/* Middle Metadata Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            padding: '3rem 0',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-grey-text)',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Direct Channel
            </span>
            <p style={{ fontSize: '1rem', fontWeight: 500 }}>
              <a
                href={`mailto:${profile.contact.email}`}
                style={{ color: 'var(--color-black)', textDecoration: 'none' }}
              >
                {profile.contact.email}
              </a>
            </p>
          </div>

          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-grey-text)',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Origin & Coordinates
            </span>
            <p style={{ fontSize: '1rem', color: 'var(--color-black)', fontWeight: 500 }}>
              {profile.location}
            </p>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-grey-text)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
              {profile.coordinates}
            </p>
          </div>

          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-grey-text)',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Local Time (IST)
            </span>
            <p style={{ fontSize: '1rem', fontFamily: 'var(--font-mono)', color: 'var(--color-black)', fontWeight: 500 }}>
              {timeStr || '12:00:00 PM IST'}
            </p>
          </div>

          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-grey-text)',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Connect
            </span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.9375rem', color: 'var(--color-black)', textDecoration: 'none', fontWeight: 500 }}
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.contact.instagram}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.9375rem', color: 'var(--color-black)', textDecoration: 'none', fontWeight: 500 }}
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            paddingTop: '2rem',
            fontSize: '0.75rem',
            color: 'var(--color-grey-text)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div>
            <span>© 2026 {profile.name.toUpperCase()} · ALL RIGHTS RESERVED</span>
          </div>

          <div>
            <span>PURE WHITE THEME · LUSION DESIGN SYSTEM REBUILD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
