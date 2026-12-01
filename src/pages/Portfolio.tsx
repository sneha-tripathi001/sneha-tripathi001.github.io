import { useState } from 'react';
import { creativeActivities, CreativeActivity } from '../data/profile';
import { asset } from '../lib/asset';
import { BubblePlayground } from '../components/BubblePlayground';
import { SplitFloatText, ScrambleFloatText } from '../components/SplitFloatText';
import { FloatingReelCards3D } from '../components/FloatingReelCards3D';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { MovingAppIcons } from '../components/MovingAppIcons';
import { X, ArrowUpRight } from '../components/Icons';
import { useSound } from '../components/Audio';

export function Portfolio() {
  const { playChime, playTick } = useSound();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeModalItem, setActiveModalItem] = useState<CreativeActivity | null>(null);

  const totalStr = String(creativeActivities.length).padStart(2, '0');

  const categories = [
    { id: 'all', label: `All ${totalStr} Disciplines` },
    { id: 'fine-art', label: 'Fine Art, Drawing & Body Art' },
    { id: 'performance', label: 'Stage & Performance' },
    { id: 'digital', label: 'Digital Storytelling & Voice' },
  ];

  const filteredActivities = creativeActivities.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'fine-art') {
      return (
        item.id === 'painting' ||
        item.id === 'drawing' ||
        item.id === 'bodyart' ||
        item.id === 'displays'
      );
    }
    if (selectedFilter === 'performance') {
      return item.id === 'dance' || item.id === 'drama' || item.id === 'events';
    }
    if (selectedFilter === 'digital') {
      return item.id === 'content' || item.id === 'voice';
    }
    return true;
  });

  const closeDetail = () => {
    playChime(1);
    setActiveModalItem(null);
  };

  return (
    <div className="page-content" style={{ paddingTop: 'calc(var(--base-padding-y) * 2 + 3.2em)' }}>
      {/* ====================================================================
          1. PROJECTS & PLAYGROUND HEADER (WITH FLOATING TEXT)
          ==================================================================== */}
      <section className="lusion-container" style={{ position: 'relative', overflow: 'clip', paddingBottom: '2.5rem' }}>
        <ScrollBlueRibbon variant="reel" />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
            <span className="status-dot-lusion" />
            <span className="lusion-hud-tag">
              02 / INTERACTIVE PROJECTS & DISCIPLINES
            </span>
          </div>

          <SplitFloatText
            as="h1"
            text="Fine arts, stage performance & creative disciplines."
            italicWords={['performance']}
            spread={42}
            style={{
              fontSize: 'clamp(2.4rem, 6.5vw, 6rem)',
              fontWeight: 450,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              marginBottom: '1.5rem',
            }}
          />

          <p style={{ color: 'var(--color-grey-text)', fontSize: '1.125rem', maxWidth: '780px', lineHeight: 1.6 }}>
            Explore Sneha Tripathi's creative practice across {creativeActivities.length} disciplines — from heritage watercolor paintings and Basti stage dance to design thinking and short-form digital storytelling.
          </p>
        </div>
      </section>

      {/* ====================================================================
          2. LUSION BUBBLE PHYSICS PLAYGROUND
          ==================================================================== */}
      <section className="lusion-container">
        <BubblePlayground />
      </section>

      {/* Moving App Icons Ribbon between Canvas & Filter Grid */}
      <section className="lusion-container" style={{ paddingBottom: '2.5rem' }}>
        <MovingAppIcons variant="ribbon" subset="all" />
      </section>

      {/* ====================================================================
          3. CREATIVE DISCIPLINES FILTER & SHOWCASE (REAL HD VIDEOS + SCRAMBLE)
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: '6rem' }}>
        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--color-border)',
            marginBottom: '3rem',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onMouseEnter={playTick}
                onClick={() => {
                  playChime(2);
                  setSelectedFilter(cat.id);
                }}
                className="lusion-menu-btn"
                style={{
                  background: selectedFilter === cat.id ? 'var(--color-blue)' : 'var(--color-dark-white)',
                  color: selectedFilter === cat.id ? 'var(--color-white)' : 'var(--color-black)',
                }}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-grey-text)' }}>
            SHOWING {String(filteredActivities.length).padStart(2, '0')} OF {totalStr} DISCIPLINES
          </span>
        </div>

        {/* 8 Disciplines in Lusion Staggered Project Grid */}
        <div className="lusion-project-grid">
          {filteredActivities.map((item) => {
            const isHover = hoveredId === item.id;
            return (
              <div
                key={item.id}
                className="lusion-project-item lusion-project-item--staggered"
                onMouseEnter={() => {
                  setHoveredId(item.id);
                  playTick();
                }}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="lusion-project-media">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                  ) : (
                    <video
                      src={asset(`/assets/films/${item.film}.mp4`)}
                      poster={asset(`/assets/films/${item.film}.jpg`)}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  )}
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
      </section>

      {/* ====================================================================
          4. SCROLLING 3D FLOATING REEL GALLERY
          ==================================================================== */}
      <section className="lusion-goal-section">
        <ScrollBlueRibbon variant="goal" />
        <div className="lusion-container" style={{ position: 'relative', zIndex: 2, marginBottom: '2rem' }}>
          <SplitFloatText
            as="h2"
            text="Creative Disciplines & Expressive Practice"
            italicWords={['Practice']}
            spread={40}
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', fontWeight: 450, letterSpacing: '-0.035em' }}
          />
        </div>
        <FloatingReelCards3D />
      </section>

      {/* ====================================================================
          5. DETAIL MODAL DRAWER
          ==================================================================== */}
      {activeModalItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(244, 246, 252, 0.86)',
            backdropFilter: 'blur(24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--base-padding-y) var(--base-padding-x)',
          }}
          onClick={closeDetail}
          role="dialog"
          aria-modal="true"
        >
          <div
            style={{
              maxWidth: '780px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#ffffff',
              borderRadius: 'var(--global-border-radius)',
              border: '1px solid var(--color-border-strong)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              position: 'relative',
              boxShadow: '0 32px 96px rgba(15, 23, 42, 0.18)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <span className="lusion-hud-tag">
                  {activeModalItem.index} · {activeModalItem.aspect}
                </span>
                <h2 style={{ fontSize: '2.4rem', fontWeight: 450, marginTop: '0.4rem', letterSpacing: '-0.03em' }}>
                  {activeModalItem.title}
                </h2>
              </div>

              <button
                onClick={closeDetail}
                className="lusion-menu-btn"
                style={{ padding: '0 1em' }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ borderRadius: 'var(--global-border-radius)', overflow: 'hidden', marginBottom: '2rem', background: '#eef2ff', position: 'relative' }}>
              {(activeModalItem as any).image ? (
                <div>
                  <img
                    src={(activeModalItem as any).image}
                    alt={activeModalItem.title}
                    style={{ width: '100%', maxHeight: '440px', objectFit: 'contain', backgroundColor: '#f8f9ff', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(26, 47, 251, 0.9)', color: '#ffffff', padding: '4px 10px', borderRadius: '50px', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Authentic Work
                  </div>
                </div>
              ) : (
                <video
                  src={asset(`/assets/films/${activeModalItem.film}.mp4`)}
                  poster={asset(`/assets/films/${activeModalItem.film}.jpg`)}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', display: 'block' }}
                />
              )}
            </div>

            <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-blue)', marginBottom: '0.75rem' }}>
              {activeModalItem.tagline}
            </p>

            <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-black)', marginBottom: '1.5rem' }}>
              {activeModalItem.description}
            </p>

            <div style={{ padding: '1.25rem', background: 'var(--color-off-white)', borderRadius: '12px', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-grey-text)' }}>
                KEY IMPACT & OUTCOME
              </span>
              <p style={{ marginTop: '6px', fontSize: '0.9375rem', color: 'var(--color-black)', lineHeight: 1.5 }}>
                {activeModalItem.impact}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {activeModalItem.tags.map((t) => (
                <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '6px 14px', borderRadius: '50px', background: 'var(--color-dark-white)', color: 'var(--color-black)' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Portfolio;
