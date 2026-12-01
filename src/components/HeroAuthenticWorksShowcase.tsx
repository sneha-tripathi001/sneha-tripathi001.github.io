import React, { useState, useRef } from 'react';
import { authenticWorks } from '../data/profile';
import { useSound } from './Audio';
import { ArrowUpRight, ZoomIn, Play, X } from './Icons';

export function HeroAuthenticWorksShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { isPlaying, togglePlay, playChime, playTick } = useSound();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const activeWork = authenticWorks[activeIndex];

  // 3D subtle interactive perspective tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.transform = `perspective(1000px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg) scale(1.008)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  const selectWork = (idx: number) => {
    playChime(idx + 1);
    setActiveIndex(idx);
  };

  return (
    <div className="hero-authentic-showcase-container">
      {/* Top Tab Bar: Direct Access to All 4 Authentic Pieces */}
      <div className="hero-authentic-tab-bar">
        <div className="hero-authentic-badge-row">
          <span className="status-dot-lusion" />
          <span className="lusion-hud-tag">ORIGINAL CREATIONS · DANCE, FINE ART & BODY ART</span>
        </div>

        <div className="hero-authentic-tabs">
          {authenticWorks.map((work, idx) => (
            <button
              key={work.id}
              type="button"
              onClick={() => selectWork(idx)}
              onMouseEnter={playTick}
              className={`hero-authentic-tab-btn ${activeIndex === idx ? 'is-active' : ''}`}
            >
              <span className="hero-tab-idx">{work.index}</span>
              <span className="hero-tab-name">{work.title.split('·')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Showcase Stage */}
      <div className="hero-showcase-main-grid">
        {/* Left / Featured 3D Artwork Viewport */}
        <div
          ref={cardRef}
          className="hero-featured-art-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => {
            playChime(3);
            setLightboxOpen(true);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setLightboxOpen(true);
          }}
          data-cursor="INSPECT"
        >
          <div className="hero-art-media-wrap">
            <img
              src={activeWork.image}
              alt={activeWork.title}
              className="hero-art-image"
              loading="eager"
            />
            <div className="hero-art-overlay-gradient" />

            {/* Top Badge */}
            <div className="hero-art-top-badge">
              <span className="hero-art-pill" style={{ borderColor: activeWork.accentColor }}>
                <span className="hero-art-pill-dot" style={{ background: activeWork.accentColor }} />
                {activeWork.subtitle.split('·')[0].toUpperCase()}
              </span>
              <span className="hero-art-inspect-pill">
                <ZoomIn size={14} />
                <span>INSPECT ART</span>
              </span>
            </div>
          </div>

          {/* Caption Block: Overlays cleanly on desktop, stacks below image cleanly on mobile */}
          <div className="hero-art-caption-box">
            <span className="hero-art-aspect">{activeWork.aspect.toUpperCase()}</span>
            <h3 className="hero-art-title">{activeWork.title}</h3>
            <p className="hero-art-desc">{activeWork.description}</p>
            <div className="hero-art-tags">
              {activeWork.tags.map((tag, tIdx) => (
                <span key={tIdx} className="hero-art-tag-pill">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right / Thumbnail Thumb Deck (Other Authentic Creations) */}
        <div className="hero-thumbs-column">
          <div className="hero-thumbs-header">
            <span className="lusion-hud-tag">SELECT WORK TO VIEW</span>
            <span className="hero-thumbs-count">0{activeIndex + 1} / 04</span>
          </div>

          <div className="hero-thumbs-list">
            {authenticWorks.map((work, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <div
                  key={work.id}
                  className={`hero-thumb-item ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => selectWork(idx)}
                  onMouseEnter={playTick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') selectWork(idx);
                  }}
                  data-cursor="VIEW"
                >
                  <div className="hero-thumb-media">
                    <img src={work.image} alt={work.title} loading="lazy" />
                  </div>
                  <div className="hero-thumb-info">
                    <span className="hero-thumb-idx">{work.index} // {work.category.toUpperCase()}</span>
                    <h4 className="hero-thumb-title">{work.title}</h4>
                    <span className="hero-thumb-date">{work.date}</span>
                  </div>
                  <div className="hero-thumb-arrow">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Integrated Soundtrack Card (Ludovico Einaudi — Nuvole Bianche) */}
          <div className="hero-soundtrack-card" onClick={togglePlay} role="button" tabIndex={0}>
            <div className="soundtrack-wave-box">
              <div className={`soundtrack-bar ${isPlaying ? 'playing' : ''}`} />
              <div className={`soundtrack-bar ${isPlaying ? 'playing' : ''}`} />
              <div className={`soundtrack-bar ${isPlaying ? 'playing' : ''}`} />
              <div className={`soundtrack-bar ${isPlaying ? 'playing' : ''}`} />
            </div>

            <div className="soundtrack-text-box">
              <span className="soundtrack-label">AMBIENT PIANO SOUNDTRACK</span>
              <p className="soundtrack-title">Ludovico Einaudi — Nuvole Bianche</p>
            </div>

            <button
              type="button"
              className="soundtrack-play-toggle"
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
              {isPlaying ? 'PAUSE' : 'PLAY ♫'}
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for High-Resolution Art Inspection */}
      {lightboxOpen && (
        <div
          className="hero-lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="hero-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="hero-lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            <div className="hero-lightbox-image-wrap">
              <img
                src={activeWork.image}
                alt={activeWork.title}
                className="hero-lightbox-img"
              />
            </div>

            <div className="hero-lightbox-details">
              <span className="lusion-hud-tag">{activeWork.category.toUpperCase()} · ORIGINAL PIECE</span>
              <h2>{activeWork.title}</h2>
              <p className="lightbox-subtitle">{activeWork.subtitle}</p>
              <p className="lightbox-description">{activeWork.description}</p>
              <div className="lightbox-tag-row">
                {activeWork.tags.map((tag, i) => (
                  <span key={i} className="lusion-badge-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeroAuthenticWorksShowcase;
