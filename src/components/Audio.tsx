import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';

type SoundContextType = {
  isPlaying: boolean;
  isMuted: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
  playChime: (pitchIndex?: number) => void;
  playTick: () => void;
  trackTitle: string;
  trackArtist: string;
};

const SoundContext = createContext<SoundContextType>({
  isPlaying: false,
  isMuted: true,
  togglePlay: () => {},
  toggleMute: () => {},
  playChime: () => {},
  playTick: () => {},
  trackTitle: 'Nuvole Bianche',
  trackArtist: 'Ludovico Einaudi',
});

// Crystalline F# major pentatonic frequencies for subtle tactile feedback
const CHIME_FREQUENCIES = [369.99, 415.30, 466.16, 554.37, 622.25, 739.99, 830.61];

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Initialize HTML5 Audio with Ludovico Einaudi - Nuvole Bianche
    const audio = new Audio(asset('/assets/audio/nuvole_bianche.mp3'));
    audio.loop = true;
    audio.volume = 0.42; // Atmospheric, lush ambient piano level
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    // Auto-music ON: Attempt immediate playback on visit
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If browser policy blocks unprompted autoplay, start on first user interaction anywhere
          const startAudioOnVisit = () => {
            if (audioRef.current && audioRef.current.paused) {
              audioRef.current
                .play()
                .then(() => {
                  setIsPlaying(true);
                })
                .catch(() => {});
            }
            cleanupTriggers();
          };

          const cleanupTriggers = () => {
            window.removeEventListener('pointerdown', startAudioOnVisit);
            window.removeEventListener('touchstart', startAudioOnVisit);
            window.removeEventListener('scroll', startAudioOnVisit);
            window.removeEventListener('click', startAudioOnVisit);
            window.removeEventListener('keydown', startAudioOnVisit);
          };

          window.addEventListener('pointerdown', startAudioOnVisit, { once: true });
          window.addEventListener('touchstart', startAudioOnVisit, { once: true });
          window.addEventListener('scroll', startAudioOnVisit, { once: true });
          window.addEventListener('click', startAudioOnVisit, { once: true });
          window.addEventListener('keydown', startAudioOnVisit, { once: true });
        });
    }

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const ensureAudioContext = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    togglePlay();
  };

  const playTick = () => {
    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(680, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.025, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    } catch {}
  };

  const playChime = (pitchIndex?: number) => {
    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const idx =
        pitchIndex !== undefined
          ? Math.abs(pitchIndex) % CHIME_FREQUENCIES.length
          : Math.floor(Math.random() * CHIME_FREQUENCIES.length);
      const freq = CHIME_FREQUENCIES[idx];

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.58);
    } catch {}
  };

  return (
    <SoundContext.Provider
      value={{
        isPlaying,
        isMuted: !isPlaying,
        togglePlay,
        toggleMute,
        playChime,
        playTick,
        trackTitle: 'Apocalypse',
        trackArtist: 'Cigarettes After Sex',
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}

export default SoundProvider;
