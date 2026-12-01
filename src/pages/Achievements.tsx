import { useState } from 'react';
import { scholasticAwards, certificate } from '../data/profile';
import { asset } from '../lib/asset';
import { ZoomIn, X, CheckCircle2, ArrowUpRight } from '../components/Icons';
import { useSound } from '../components/Audio';
import { SplitFloatText } from '../components/SplitFloatText';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { MovingAppIcons } from '../components/MovingAppIcons';

export function Achievements() {
  const { playChime, playTick } = useSound();
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  const openCertificate = () => {
    playChime(3);
    setIsCertificateOpen(true);
  };

  const closeCertificate = () => {
    playChime(1);
    setIsCertificateOpen(false);
  };

  return (
    <div className="page-content" style={{ paddingTop: 'calc(var(--base-padding-y) * 2 + 3.2em)' }}>
      {/* ====================================================================
          1. LUSION ACHIEVEMENTS HERO
          ==================================================================== */}
      <section className="lusion-container" style={{ position: 'relative', overflow: 'clip', paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <ScrollBlueRibbon variant="reel" />

        <div className="lusion-grid" style={{ position: 'relative', zIndex: 2, rowGap: '2.5rem' }}>
          <div className="lusion-col-4 lusion-side-dock-col">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-dot-lusion" />
              <span className="lusion-hud-tag">03 / HONORS & CREDENTIALS</span>
            </div>
            <MovingAppIcons variant="dock" subset="academic" className="sidebar-app-dock" />
          </div>

          <div className="lusion-col-8">
            <SplitFloatText
              as="h1"
              text="Athletic grit & scholastic honor."
              italicWords={['scholastic', 'honor.']}
              spread={42}
              style={{
                fontSize: 'clamp(2.5rem, 6.2vw, 6.2rem)',
                fontWeight: 450,
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
                color: 'var(--color-black)',
                marginBottom: '1.5rem',
              }}
            />

            <p style={{ fontSize: '1.125rem', lineHeight: 1.6, color: 'var(--color-grey-text)', maxWidth: '720px' }}>
              Recognized across competitive athletics, collegiate house leadership, performing arts in Basti, and accredited professional design methodology.
            </p>
          </div>
        </div>

        {/* Lusion Crosshairs Divider */}
        <div className="lusion-scroll-container" style={{ position: 'relative', zIndex: 2, marginTop: '3.5rem' }}>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
          <div>AUTHENTIC DISTINCTIONS</div>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. ATHLETIC HIGHLIGHT REEL + SCHOLASTIC AWARDS LIST
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div className="responsive-two-grid" style={{ marginBottom: '3.5rem' }}>
          {/* Authentic Stage Dance Award Card */}
          <div
            style={{
              borderRadius: 'var(--global-border-radius)',
              overflow: 'hidden',
              border: '1px solid rgba(26, 47, 251, 0.18)',
              background: 'linear-gradient(180deg, #ffffff 0%, #f7f8fe 100%)',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 12px 32px rgba(26, 47, 251, 0.05)',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: '#0a0d1a' }}>
              <img
                src={asset('/assets/work/dance_stage_gola.jpg')}
                alt="Sneha Tripathi performing on stage in Basti"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
              <span
                style={{
                  display: 'inline-block',
                  background: 'rgba(26, 47, 251, 0.08)',
                  color: 'var(--color-blue)',
                  padding: '4px 10px',
                  borderRadius: '50px',
                  fontSize: '0.6875rem',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                }}
              >
                ★ 2nd Position Winner · Basti Cultural Festival
              </span>
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.45rem' }}>
                PERFORMING ARTS & CULTURAL FESTIVAL
              </span>
              <h2 style={{ fontSize: '1.65rem', fontWeight: 500, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>
                Stage Dance Performance in <em>Basti</em>
              </h2>
              <p style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--color-grey-text)' }}>
                Secured Second Position at the dance festival in Basti, organized by Nagar Palika Parishad. Demonstrates command over choreography, poise, audience connection, and spatial rhythm under live stage lighting.
              </p>
            </div>
          </div>

          {/* Athletic Court Video Card */}
          <div
            style={{
              borderRadius: 'var(--global-border-radius)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              background: 'var(--color-off-white)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ height: '260px', overflow: 'hidden' }}>
              <video
                src={asset('/assets/films/court.mp4')}
                poster={asset('/assets/films/court.jpg')}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '2rem' }}>
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
                STATE-LEVEL ATHLETICS & CAPTAINCY
              </span>
              <h2 style={{ fontSize: '1.65rem', fontWeight: 500, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>
                Court discipline & team <em>leadership</em>
              </h2>
              <p style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--color-grey-text)' }}>
                Competing in state-level basketball tournaments alongside serving as Blue House Captain forged Sneha’s stamina, team accountability, and decisive leadership under tournament pressure.
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {scholasticAwards.map((item) => (
            <div
              key={item.index}
              className="lusion-grid"
              style={{
                rowGap: '1rem',
                padding: '2.5rem 0',
                borderBottom: '1px solid var(--color-border)',
                alignItems: 'baseline',
              }}
            >
              <div className="lusion-col-2">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    letterSpacing: '0.08em',
                    color: 'var(--color-grey-text)',
                  }}
                >
                  {item.index}
                </span>
              </div>

              <div className="lusion-col-5">
                <h3
                  style={{
                    fontSize: 'clamp(1.4rem, 2vw, 1.85rem)',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-black)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {item.title}
                </h3>
                <span className="lusion-hud-tag">{item.category}</span>
              </div>

              <div className="lusion-col-5">
                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: 'var(--color-grey-text)' }}>
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          3. SIMPLILEARN PROFESSIONAL CERTIFICATE LIGHTBOX VIEWER
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'calc(var(--base-padding-y) * 1.5)',
          }}
        >
          <div className="lusion-grid" style={{ marginBottom: '3.5rem', alignItems: 'flex-end', rowGap: '1.5rem' }}>
            <div className="lusion-col-6">
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
                VERIFIED CREDENTIAL
              </span>
              <SplitFloatText
                as="h2"
                text="Design Thinking for Beginners"
                italicWords={['Beginners']}
                spread={34}
                style={{
                  fontSize: 'clamp(2.4rem, 4.8vw, 4.5rem)',
                  fontWeight: 450,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.05,
                }}
              />
            </div>

            <div className="lusion-col-6">
              <p style={{ fontSize: '1.0625rem', lineHeight: 1.6, color: 'var(--color-grey-text)' }}>
                Official industry credential issued by Simplilearn SkillUp, validating competency in user empathy, iterative prototyping, and solution framing.
              </p>
            </div>
          </div>

          <div className="lusion-grid" style={{ alignItems: 'center', rowGap: '3rem' }}>
            {/* Clickable Certificate Thumbnail Box */}
            <div className="lusion-col-6">
              <div
                onClick={openCertificate}
                onMouseEnter={playTick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') openCertificate();
                }}
                style={{
                  position: 'relative',
                  borderRadius: 'var(--global-border-radius)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid var(--color-border-strong)',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
                  background: 'var(--color-off-white)',
                }}
                data-cursor="ZOOM"
              >
                <img
                  src={certificate.image}
                  alt="Simplilearn Design Thinking Certificate awarded to Sneha Tripathi"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '16px',
                    background: 'rgba(0, 0, 0, 0.78)',
                    backdropFilter: 'blur(10px)',
                    color: '#ffffff',
                    padding: '8px 16px',
                    borderRadius: '6.25em',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <ZoomIn size={14} />
                  <span>Click to Expand</span>
                </div>
              </div>
            </div>

            {/* Certificate Details Column */}
            <div className="lusion-col-6" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-grey-text)',
                    display: 'block',
                    marginBottom: '0.4rem',
                  }}
                >
                  ISSUING BODY
                </span>
                <p style={{ fontSize: '1.35rem', fontWeight: 500, color: 'var(--color-black)' }}>
                  {certificate.issuer}
                </p>
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-grey-text)',
                    display: 'block',
                    marginBottom: '0.4rem',
                  }}
                >
                  DATE OF CONFERRAL
                </span>
                <p style={{ fontSize: '1.125rem', color: 'var(--color-black)' }}>
                  {certificate.date}
                </p>
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-grey-text)',
                    display: 'block',
                    marginBottom: '0.4rem',
                  }}
                >
                  COMPETENCY FOCUS
                </span>
                <p style={{ fontSize: '1.0625rem', color: 'var(--color-grey-text)', lineHeight: 1.6 }}>
                  {certificate.summary}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.9375rem', fontWeight: 500 }}>
                <CheckCircle2 size={18} />
                <span>Verified Certificate Document Included</span>
              </div>

              <div>
                <button
                  onClick={openCertificate}
                  onMouseEnter={playTick}
                  className="lusion-talk-btn"
                  style={{ border: 'none' }}
                >
                  <span className="lusion-talk-btn-dot" />
                  <span className="lusion-talk-btn-text">View Full Certificate</span>
                  <span className="lusion-talk-btn-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Certificate Zoom Modal */}
      {isCertificateOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(244, 246, 252, 0.88)',
            backdropFilter: 'blur(24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
          onClick={closeCertificate}
          role="dialog"
          aria-modal="true"
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '1000px',
              width: '100%',
              backgroundColor: '#ffffff',
              borderRadius: 'var(--global-border-radius)',
              border: '1px solid var(--color-border-strong)',
              overflow: 'hidden',
              boxShadow: '0 30px 100px rgba(0, 0, 0, 0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.25rem 2rem',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-grey-text)',
                }}
              >
                OFFICIAL CERTIFICATE · SIMPLILEARN SKILLUP
              </span>
              <button
                onClick={closeCertificate}
                className="lusion-menu-btn"
                style={{ padding: '0 1em', height: '2.4em' }}
              >
                <X size={14} />
                <span>Close</span>
              </button>
            </div>
            <img
              src={certificate.image}
              alt="High resolution Simplilearn Certificate"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Achievements;
