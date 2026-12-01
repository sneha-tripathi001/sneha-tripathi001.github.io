import { useRef, useState } from 'react';
import { profile, creativeActivities, scholasticAwards, meaningfulQuotes } from '../data/profile';
import { Link } from '../lib/router';
import { asset } from '../lib/asset';
import { ArrowUpRight, Play } from '../components/Icons';
import { useSound } from '../components/Audio';
import { HeroAuthenticWorksShowcase } from '../components/HeroAuthenticWorksShowcase';
import { SplitFloatText, ScrambleFloatText } from '../components/SplitFloatText';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { FloatingReelCards3D } from '../components/FloatingReelCards3D';
import { CinematicMovieWorld } from '../components/CinematicMovieWorld';
import { MovingAppIcons } from '../components/MovingAppIcons';
import { ReelShowcaseModal } from '../components/ReelShowcaseModal';

export function Home({ ready: _ready }: { ready: boolean }) {
  const { playChime, playTick } = useSound();
  const reelContainerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [reelModal, setReelModal] = useState<{
    open: boolean;
    title?: string;
    subtitle?: string;
    src?: string;
    poster?: string;
  }>({ open: false });

  // 3D pointer tilt on Play Reel showcase box
  const handleReelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = reelContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.transform = `rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg) scale(1.01)`;
  };

  const handleReelMouseLeave = () => {
    const el = reelContainerRef.current;
    if (el) {
      el.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  const openShowreel = () => {
    playChime(3);
    setReelModal({
      open: true,
      title: 'Sneha Tripathi — Creative Practice Reel',
      subtitle: 'Painting · Dance Choreography · Content Direction · Ceramics · Stage & Voice',
      src: asset('/assets/films/showreel.mp4'),
      poster: asset('/assets/films/showreel.jpg'),
    });
  };

  const totalCountStr = String(creativeActivities.length).padStart(2, '0');

  return (
    <div className="page-content">
      {/* ====================================================================
          1. HERO SECTION — CREATIVE SNEHA TRIPATHI + AUTHENTIC WORKS SHOWCASE
          ==================================================================== */}
      <section className="lusion-container lusion-hero-section">
        <div className="hero-masthead-wrap">
          {/* Top Architectural Meta Row: Context & Origin */}
          <div className="hero-context-bar">
            <div className="hero-context-left">
              <span className="status-dot-lusion" />
              <span>PORTFOLIO EDITION 2026</span>
            </div>
            <div className="hero-context-right">
              <span>B.COM MERIT · 72.8%</span>
              <span>BASTI, UTTAR PRADESH</span>
            </div>
          </div>

          {/* Monumental Cohesive Name (Dennis Snellenberg Style) */}
          <h1 className="hero-monumental-name">
            <span className="hero-first-name">Sneha</span>
            <span className="hero-last-name">Tripathi<span className="hero-name-period">.</span></span>
          </h1>

          {/* Discipline & Role Lockup */}
          <div className="hero-role-identity-row">
            <span className="hero-role-tag">Commerce & Multidisciplinary Artist</span>
            <span className="hero-role-divider">—</span>
            <span className="hero-role-disciplines">Performing Arts · Fine Art & Watercolor · Creative Storytelling</span>
          </div>

          {/* Authentic Personal Quote from Verified Profile */}
          <div className="hero-authentic-quote-box">
            <p className="hero-authentic-quote-text">
              “{profile.quotes.hero}”
            </p>
          </div>

          {/* Verified Resume Credential Chips (Clean 2x2 Grid on Mobile) */}
          <div className="hero-proof-chips-row">
            <div className="hero-proof-chip">
              <div className="hero-proof-chip-top">
                <span className="hero-proof-chip-star">✦</span>
                <span className="hero-proof-chip-val">72.8% Merit</span>
              </div>
              <span className="hero-proof-chip-sub">B.Com · Siddharth University</span>
            </div>
            <div className="hero-proof-chip">
              <div className="hero-proof-chip-top">
                <span className="hero-proof-chip-star">✦</span>
                <span className="hero-proof-chip-val">2nd Position</span>
              </div>
              <span className="hero-proof-chip-sub">Dance · Basti Festival</span>
            </div>
            <div className="hero-proof-chip">
              <div className="hero-proof-chip-top">
                <span className="hero-proof-chip-star">✦</span>
                <span className="hero-proof-chip-val">State Athlete</span>
              </div>
              <span className="hero-proof-chip-sub">Basketball & Blue House Captain</span>
            </div>
            <div className="hero-proof-chip">
              <div className="hero-proof-chip-top">
                <span className="hero-proof-chip-star">✦</span>
                <span className="hero-proof-chip-val">Certified</span>
              </div>
              <span className="hero-proof-chip-sub">Design Thinking · Simplilearn</span>
            </div>
          </div>
        </div>

        {/* Interactive Authentic Works Showcase */}
        <HeroAuthenticWorksShowcase />

        {/* Kinetic Moving App-Icons Ribbon */}
        <MovingAppIcons variant="ribbon" subset="all" className="hero-app-ribbon" />

        {/* Bottom Lusion Scroll Row with 4 Crosses */}
        <div className="lusion-scroll-container">
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 500, color: 'var(--color-black)' }}>
            <span>scroll to explore creative journey & achievements</span>
          </div>

          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. THE REEL SECTION (SWEEPING BLUE SCROLL LINE + FLOATING TEXT + REEL)
          ==================================================================== */}
      <section id="home-reel" className="lusion-container lusion-reel-section">
        {/* Continuous Lusion Blue Curve Drawing as You Scroll */}
        <ScrollBlueRibbon variant="reel" />

        <div className="lusion-reel-foreground">
          <SplitFloatText
            as="h2"
            className="lusion-reel-title"
            text="Analytical Mind, Creative Soul"
            italicWords={['Creative', 'Soul']}
            spread={56}
          />

          <div className="lusion-reel-heading-row">
            {/* Floating Mini Loop Video Card on Left Overlapping Blue Curve */}
            <div
              className="lusion-reel-thumb-card"
              onMouseEnter={playTick}
            >
              <video
                src={asset('/assets/films/brush.mp4')}
                poster={asset('/assets/films/brush.jpg')}
                autoPlay
                loop
                muted
                playsInline
              />
              <span className="lusion-reel-thumb-badge">01 · Studio Sketchbook Loop</span>
            </div>

            <div className="lusion-reel-text-col">
              <SplitFloatText
                as="p"
                text="Balancing balance sheets with brushstrokes — Sneha combines the procedural discipline of commerce with the expressive intuition of fine art, dance choreography, and vocal communication."
                spread={24}
              />

              <Link
                to="/about"
                className="lusion-talk-btn lusion-talk-btn--white"
                style={{ width: 'fit-content' }}
                onMouseEnter={playTick}
                onClick={() => playChime(2)}
              >
                <span className="lusion-talk-btn-dot" />
                <span className="lusion-talk-btn-text">Our Approach</span>
                <span className="lusion-talk-btn-arrow">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>

          {/* Interactive 3D Perspective Reel Frame with Crosshairs & Chevrons (Continuous Loop, No Play Button) */}
          <div className="lusion-reel-frame-wrap">
            <div className="lusion-reel-deco-bar" aria-hidden="true">
              <div className="lusion-cross-row">
                <span className="lusion-cross" />
                <span className="lusion-cross" />
              </div>
              <div style={{ overflow: 'hidden', maxWidth: '58vw' }}>
                <div className="reel-chevron-track">
                  <span>▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; </span>
                  <span>▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; </span>
                </div>
              </div>
              <div className="lusion-cross-row">
                <span className="lusion-cross" />
                <span className="lusion-cross" />
              </div>
            </div>

            <div
              ref={reelContainerRef}
              className="lusion-video-container"
              onMouseMove={handleReelMouseMove}
              onMouseLeave={handleReelMouseLeave}
            >
              <video
                src={asset('/assets/films/showreel.mp4')}
                poster={asset('/assets/films/showreel.jpg')}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>

            <div className="lusion-reel-deco-bar" aria-hidden="true">
              <div className="lusion-cross-row">
                <span className="lusion-cross" />
                <span className="lusion-cross" />
              </div>
              <div style={{ overflow: 'hidden', maxWidth: '58vw' }}>
                <div className="reel-chevron-track">
                  <span>▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; </span>
                  <span>▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; ▸▸▸ CREATIVE MOTION REEL &nbsp;&nbsp;&nbsp; </span>
                </div>
              </div>
              <div className="lusion-cross-row">
                <span className="lusion-cross" />
                <span className="lusion-cross" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. 3D CINEMATIC MOVIE WORLD (SCROLL-CONTROLLED CAMERA DOLLY JOURNEY)
          ==================================================================== */}
      <CinematicMovieWorld />

      {/* ====================================================================
          4. FEATURED WORK (LUSION STAGGERED 2-COLUMN REAL VIDEO CARDS)
          ==================================================================== */}
      <section className="lusion-container lusion-featured-section">
        <div className="lusion-featured-header">
          <SplitFloatText
            as="h2"
            className="lusion-featured-title"
            text="Featured Work"
            italicWords={['Work']}
            spread={44}
          />

          <p className="lusion-featured-disclaimer">
            Real motion studies across fine art painting, content creation, dance choreography, clay sculpting, stage drama & podcasting.
          </p>
        </div>

        <div className="lusion-project-grid">
          {creativeActivities.slice(0, 6).map((item) => {
            const isHover = hoveredCard === item.id;
            return (
              <div
                key={item.id}
                className="lusion-project-item lusion-project-item--staggered"
                onMouseEnter={() => {
                  setHoveredCard(item.id);
                  playTick();
                }}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="lusion-project-media">
                  <video
                    src={asset(`/assets/films/${item.film}.mp4`)}
                    poster={asset(`/assets/films/${item.film}.jpg`)}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>

                <div className="lusion-project-footer">
                  <ScrambleFloatText
                    className="lusion-project-line-1"
                    text={`${item.index} • ${item.aspect.toUpperCase()} • ${item.tags.slice(0, 2).join(' • ').toUpperCase()}`}
                    triggerHover={isHover}
                  />
                  <div className="lusion-project-line-2">
                    <ScrambleFloatText text={item.title} triggerHover={isHover} />
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4.5rem' }}>
          <Link
            to="/projects"
            className="lusion-talk-btn"
            style={{ width: 'fit-content', background: '#000000', margin: '0 auto', padding: '0 2.2rem' }}
            onMouseEnter={playTick}
            onClick={() => playChime(3)}
          >
            <span className="lusion-talk-btn-dot" />
            <span className="lusion-talk-btn-text">Explore All {totalCountStr} Creative Disciplines</span>
            <span className="lusion-talk-btn-arrow">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      {/* ====================================================================
          4. SCROLL-CONTROLLED FLOATING 3D VIDEO CARDS TUNNEL (#home-goal)
          ==================================================================== */}
      <section className="lusion-goal-section">
        <ScrollBlueRibbon variant="goal" />

        <div className="lusion-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="lusion-goal-header-row">
            <SplitFloatText
              as="h2"
              className="lusion-goal-title"
              text="Where Creative Ideas Become Living Motion"
              italicWords={['Living', 'Motion']}
              spread={48}
            />

            <div className="lusion-goal-copy">
              <p>
                Every discipline in Sneha’s practice flows into the next — watercolor textures inform video pacing, Kathak rhythm informs classroom mentorship, and stage confidence anchors every spoken presentation.
              </p>
              <span className="lusion-hud-tag">Scroll to explore all {totalCountStr} creative practices in motion</span>
            </div>
          </div>
        </div>

        <FloatingReelCards3D />
      </section>

      {/* ====================================================================
          5. SCHOLASTIC DISTINCTIONS LIST (WITH FLOATING TEXT)
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingTop: '5rem', paddingBottom: '6rem' }}>
        <span className="lusion-hud-tag">Official Scholastic Recognition</span>

        <SplitFloatText
          as="h2"
          text="Honors & Distinctions"
          italicWords={['Distinctions']}
          spread={34}
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', fontWeight: 450, marginTop: '0.5rem', marginBottom: '2.5rem', letterSpacing: '-0.03em' }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--color-border)' }}>
          {scholasticAwards.map((item) => (
            <div
              key={item.index}
              className="lusion-grid"
              style={{
                rowGap: '0.75rem',
                alignItems: 'baseline',
                padding: '2rem 0',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <span className="lusion-col-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-blue)', fontWeight: 600 }}>
                {item.index}
              </span>

              <div className="lusion-col-4">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
                  {item.title}
                </h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-grey-text)', textTransform: 'uppercase' }}>
                  {item.category}
                </span>
              </div>

              <p className="lusion-col-6" style={{ color: 'var(--color-grey-text)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          6. MEANINGFUL RESUME QUOTES & PHILOSOPHY
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingTop: '3rem', paddingBottom: '7rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.6rem' }}>
          <span className="status-dot-lusion" />
          <span className="lusion-hud-tag">AUTHENTIC PERSPECTIVES & PRINCIPLES</span>
        </div>

        <SplitFloatText
          as="h2"
          text="Principles From the Practice"
          italicWords={['Principles', 'Practice']}
          spread={38}
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', fontWeight: 450, marginBottom: '3rem', letterSpacing: '-0.03em' }}
        />

        <div className="lusion-grid" style={{ rowGap: '2rem' }}>
          {meaningfulQuotes.map((q, idx) => (
            <div
              key={idx}
              className="lusion-col-6"
              style={{
                padding: '2.5rem',
                borderRadius: 'var(--global-border-radius)',
                background: 'var(--color-off-white)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-blue)',
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  0{idx + 1} // {q.theme.toUpperCase()}
                </span>
                <p
                  style={{
                    fontSize: '1.1875rem',
                    lineHeight: 1.55,
                    fontWeight: 450,
                    letterSpacing: '-0.015em',
                    color: 'var(--color-black)',
                    fontStyle: 'normal',
                  }}
                >
                  "{q.quote}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-black)' }}>
                  {q.author}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-grey-text)' }}>
                  AUTHENTIC RESUME QUOTE
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fullscreen Reel Player Modal */}
      <ReelShowcaseModal
        isOpen={reelModal.open}
        onClose={() => setReelModal({ open: false })}
        title={reelModal.title}
        subtitle={reelModal.subtitle}
        src={reelModal.src}
        poster={reelModal.poster}
      />
    </div>
  );
}

export default Home;
