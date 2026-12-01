import { profile, education } from '../data/profile';
import { Link } from '../lib/router';
import { asset } from '../lib/asset';
import { ArrowUpRight } from '../components/Icons';
import { useSound } from '../components/Audio';
import { SplitFloatText } from '../components/SplitFloatText';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { MovingAppIcons } from '../components/MovingAppIcons';

export function About() {
  const { playChime, playTick } = useSound();

  return (
    <div className="page-content" style={{ paddingTop: 'calc(var(--base-padding-y) * 2 + 3.2em)' }}>
      {/* ====================================================================
          1. LUSION ABOUT HERO (12-COLUMN EDITORIAL + FLOATING TEXT + BLUE CURVE)
          ==================================================================== */}
      <section className="lusion-container" style={{ position: 'relative', overflow: 'clip', paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <ScrollBlueRibbon variant="reel" />

        <div className="lusion-grid" style={{ position: 'relative', zIndex: 2, rowGap: '2.5rem' }}>
          <div className="lusion-col-4 lusion-side-dock-col">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-dot-lusion" />
              <span className="lusion-hud-tag">01 / ABOUT — SNEHA TRIPATHI</span>
            </div>
            <MovingAppIcons variant="dock" subset="creative" className="sidebar-app-dock" />
          </div>

          <div className="lusion-col-8">
            <SplitFloatText
              as="h1"
              text="Balancing the geometry of commerce with the lyricism of movement."
              italicWords={['commerce', 'movement.']}
              spread={44}
              style={{
                fontSize: 'clamp(2.5rem, 6.2vw, 6.2rem)',
                fontWeight: 450,
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
                color: 'var(--color-black)',
                marginBottom: '2.5rem',
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '2rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-grey-text)',
                    display: 'block',
                    marginBottom: '0.75rem',
                  }}
                >
                  THE PERSONA
                </span>
                <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--color-black)' }}>
                  {profile.about[0]}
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
                    marginBottom: '0.75rem',
                  }}
                >
                  THE ETHOS
                </span>
                <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--color-grey-text)' }}>
                  {profile.about[1]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lusion Crosshairs Divider */}
        <div className="lusion-scroll-container" style={{ position: 'relative', zIndex: 2, marginTop: '3.5rem' }}>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
          <div>PORTFOLIO 2026</div>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. ACADEMIC FOUNDATIONS & METRICS
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div className="lusion-grid" style={{ marginBottom: '3rem', alignItems: 'flex-end', rowGap: '1.5rem' }}>
          <div className="lusion-col-6">
            <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
              ACADEMIC JOURNEY & METRICS
            </span>
            <SplitFloatText
              as="h2"
              text="Education & Scholastics"
              italicWords={['Scholastics']}
              spread={36}
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 4.8rem)',
                fontWeight: 450,
                letterSpacing: '-0.035em',
                lineHeight: 1.05,
              }}
            />
          </div>

          <div className="lusion-col-6">
            <p style={{ fontSize: '1.0625rem', lineHeight: 1.6, color: 'var(--color-grey-text)' }}>
              Rigorous academic coursework grounded in commerce, financial operations, and organizational principles, paired with certified human-centered Design Thinking.
            </p>
          </div>
        </div>

        {/* 3 Academic Cards */}
        <div className="responsive-three-grid">
          {education.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '2rem',
                borderRadius: 'var(--global-border-radius)',
                background: 'var(--color-off-white)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '280px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-grey-text)',
                    }}
                  >
                    {item.year}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '2.2rem',
                      fontWeight: 600,
                      color: 'var(--color-blue)',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {item.score}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    marginBottom: '0.5rem',
                    color: 'var(--color-black)',
                  }}
                >
                  {item.degree}
                </h3>
                <p style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--color-black)' }}>
                  {item.institution}
                </p>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-grey-text)',
                    marginTop: '4px',
                  }}
                >
                  {item.place}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-grey-text)', lineHeight: 1.5 }}>
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kinetic Discipline Strip */}
      <div className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 1.5)' }}>
        <MovingAppIcons variant="ribbon" subset="all" />
      </div>

      {/* ====================================================================
          3. CREATIVE PHILOSOPHY + LIVE STUDIO REELS
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div
          className="about-philosophy-card"
          style={{
            padding: 'clamp(1.75rem, 5vw, 4.5rem)',
            borderRadius: 'var(--global-border-radius)',
            background: 'var(--color-off-white)',
            border: '1px solid var(--color-border-strong)',
          }}
        >
          <div>
            <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '1rem' }}>
              PHILOSOPHY & RESONANCE
            </span>

            <SplitFloatText
              as="h2"
              text="Every brush stroke, choreography cue, and voice note shares a single root: empathy."
              italicWords={['empathy.']}
              spread={34}
              style={{
                fontSize: 'clamp(1.85rem, 3.8vw, 3.6rem)',
                fontWeight: 450,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: '1.25rem',
                color: 'var(--color-black)',
              }}
            />

            <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-black)', marginBottom: '2rem' }}>
              Sneha approaches creative projects as systems of human resonance — uniting watercolor patience, Kathak stage presence, and clarity of communication.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to="/projects"
                className="lusion-talk-btn"
                onMouseEnter={playTick}
                onClick={() => playChime(3)}
              >
                <span className="lusion-talk-btn-dot" />
                <span className="lusion-talk-btn-text">Explore Projects</span>
                <span className="lusion-talk-btn-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </Link>

              <Link
                to="/achievements"
                className="lusion-menu-btn"
                onMouseEnter={playTick}
                onClick={() => playChime(2)}
              >
                <span>View Honors & Certificate</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="about-art-showcase-box">
            <div className="about-art-img-wrap">
              <img
                src={asset('/assets/work/painting_dome_sunset.jpg')}
                alt="Original Heritage Sunset Dome Watercolor by Sneha Tripathi"
              />
            </div>
            <div className="about-art-caption-strip">
              <div>
                <span className="about-art-caption-tag">Authentic Artwork</span>
                <p className="about-art-caption-title">Heritage Sunset Dome · Watercolor & Pen</p>
              </div>
              <span className="about-art-caption-meta">Original Painting</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
