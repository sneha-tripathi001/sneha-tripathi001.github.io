import { experience, skills, hobbies } from '../data/profile';
import { CheckCircle2 } from '../components/Icons';
import { SplitFloatText } from '../components/SplitFloatText';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { MovingAppIcons } from '../components/MovingAppIcons';

export function ExperiencePage() {
  return (
    <div className="page-content" style={{ paddingTop: 'calc(var(--base-padding-y) * 2 + 3.2em)' }}>
      {/* ====================================================================
          1. LUSION EXPERIENCE HERO
          ==================================================================== */}
      <section className="lusion-container" style={{ position: 'relative', overflow: 'clip', paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <ScrollBlueRibbon variant="reel" />

        <div className="lusion-grid" style={{ position: 'relative', zIndex: 2, rowGap: '2.5rem' }}>
          <div className="lusion-col-4 lusion-side-dock-col">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-dot-lusion" />
              <span className="lusion-hud-tag">04 / FIELD PRACTICUM & SKILLS</span>
            </div>
            <MovingAppIcons variant="dock" subset="all" className="sidebar-app-dock" />
          </div>

          <div className="lusion-col-8">
            <SplitFloatText
              as="h1"
              text="Pedagogy & core competencies."
              italicWords={['competencies.']}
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
              Practical classroom engagement, psychological observation, instructional pacing, and foundational skills applied across creative and professional projects.
            </p>
          </div>
        </div>

        {/* Lusion Crosshairs Divider */}
        <div className="lusion-scroll-container" style={{ position: 'relative', zIndex: 2, marginTop: '3.5rem' }}>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
          <div>AUTHENTIC EXPERIENCE</div>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. OMNI INTERNATIONAL SCHOOL EXPERIENCE CARD
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div
          style={{
            padding: 'clamp(2.5rem, 5vw, 5rem)',
            borderRadius: 'var(--global-border-radius)',
            background: 'var(--color-off-white)',
            border: '1px solid var(--color-border-strong)',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
                PRACTICUM / MENTORSHIP
              </span>
              <h2
                style={{
                  fontSize: 'clamp(2.1rem, 4vw, 3.8rem)',
                  fontWeight: 450,
                  letterSpacing: '-0.03em',
                  color: 'var(--color-black)',
                }}
              >
                {experience.institution}
              </h2>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: 'var(--color-blue)',
                color: '#ffffff',
                padding: '8px 18px',
                borderRadius: '6.25em',
                fontWeight: 500,
              }}
            >
              {experience.role}
            </span>
          </div>

          <p style={{ fontSize: '1.1875rem', color: 'var(--color-black)', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '880px' }}>
            {experience.summary}
          </p>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2.5rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-grey-text)',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              DEMONSTRATED OUTCOMES
            </span>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {experience.outcomes.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '1.5rem',
                    background: '#ffffff',
                    borderRadius: 'var(--global-border-radius)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <CheckCircle2 size={18} color="var(--color-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p style={{ fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--color-black)' }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SIX CORE COMPETENCIES GRID (LUSION 12-COLUMN)
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'calc(var(--base-padding-y) * 1.5)' }}>
          <div className="lusion-grid" style={{ marginBottom: '3.5rem', alignItems: 'flex-end', rowGap: '1.5rem' }}>
            <div className="lusion-col-6">
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
                CAPABILITIES MATRIX
              </span>
              <SplitFloatText
                as="h2"
                text="Core Competencies"
                italicWords={['Competencies']}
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
                Versatile cross-disciplinary skills combining academic discipline in commerce with expressive artistry and interpersonal leadership.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--grid-gap)',
            }}
          >
            {skills.map((s, idx) => (
              <div
                key={idx}
                style={{
                  padding: '2.5rem',
                  borderRadius: 'var(--global-border-radius)',
                  background: 'var(--color-off-white)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '240px',
                }}
              >
                <div>
                  <span className="lusion-hud-tag">0{idx + 1}</span>
                  <h3
                    style={{
                      fontSize: '1.45rem',
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                      marginTop: '0.75rem',
                      marginBottom: '0.75rem',
                      color: 'var(--color-black)',
                    }}
                  >
                    {s.name}
                  </h3>
                </div>

                <p style={{ color: 'var(--color-grey-text)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. INFINITE TYPOGRAPHIC MARQUEE (LUSION STYLE)
          ==================================================================== */}
      <section
        style={{
          overflow: 'hidden',
          padding: '2.5rem 0',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-off-white)',
        }}
      >
        <div className="marquee-track">
          {[...hobbies, ...hobbies, ...hobbies].map((hobby, i) => (
            <span
              key={i}
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
                fontWeight: 450,
                padding: '0 2rem',
                color: 'var(--color-black)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2rem',
                whiteSpace: 'nowrap',
              }}
            >
              <span>{hobby}</span>
              <span style={{ fontSize: '1.25rem', color: 'var(--color-blue)' }}>✦</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ExperiencePage;
