import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, X } from './Icons';
import { asset } from '../lib/asset';

interface ReelShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  src?: string;
  poster?: string;
}

/**
 * Lusion-style Cinema Overlay modal when clicking "Play Reel" or a 3D video card
 */
export function ReelShowcaseModal({
  isOpen,
  onClose,
  title = 'Sneha Tripathi — 2026 Creative Reel',
  subtitle = 'Fine Art · Dance Choreography · Content Direction · Stage & Voice',
  src = asset('/assets/films/showreel.mp4'),
  poster = asset('/assets/films/showreel.jpg'),
}: ReelShowcaseModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }, [isOpen, src]);

  if (!isOpen) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMuted = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
  };

  return (
    <div
      className="lusion-video-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="lusion-video-overlay-card" onClick={(e) => e.stopPropagation()}>
        <div className="lusion-video-overlay-header">
          <div>
            <span className="lusion-hud-tag">{subtitle}</span>
            <h3 className="lusion-video-overlay-title">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="lusion-menu-btn"
            aria-label="Close Reel Player"
            style={{ background: 'var(--color-dark-white)' }}
          >
            <span>Close</span>
            <X size={15} />
          </button>
        </div>

        <div className="lusion-video-overlay-frame">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            loop
            muted={muted}
            playsInline
            onTimeUpdate={onTimeUpdate}
            onClick={togglePlay}
          />
        </div>

        <div className="lusion-video-overlay-controls">
          <button onClick={togglePlay} className="lusion-overlay-ctrl-btn" aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
            <span>{playing ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <div className="lusion-overlay-progress" onClick={handleSeek} role="slider" aria-label="Video Progress" aria-valuenow={Math.round(progress)}>
            <div className="lusion-overlay-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <button onClick={toggleMuted} className="lusion-overlay-ctrl-btn" aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{muted ? 'MUTED' : 'SOUND'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReelShowcaseModal;
