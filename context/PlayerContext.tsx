import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Beat } from '../types';

// Simulated playback — the prototype has no real audio files, so the player
// advances a mock progress bar. What "streams" is always the tagged preview
// (or the original when no tagged version exists), per spec §3.
const MOCK_DURATION = 187; // seconds

interface PlayerContextType {
  currentBeat: Beat | null;
  isPlaying: boolean;
  progress: number; // 0..1
  duration: number;
  volume: number;
  playBeat: (beat: Beat) => void;
  togglePlay: () => void;
  seek: (fraction: number) => void;
  setVolume: (v: number) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentBeat, setCurrentBeat] = useState<Beat | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setProgress(prev => {
          const next = prev + 0.5 / MOCK_DURATION;
          if (next >= 1) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }, 500);
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const playBeat = useCallback((beat: Beat) => {
    setCurrentBeat(prev => {
      if (prev?.id === beat.id) {
        setIsPlaying(playing => !playing);
        return prev;
      }
      setProgress(0);
      setIsPlaying(true);
      return beat;
    });
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => (currentBeat ? !prev : prev));
  }, [currentBeat]);

  const seek = useCallback((fraction: number) => {
    setProgress(Math.max(0, Math.min(1, fraction)));
  }, []);

  return (
    <PlayerContext.Provider value={{ currentBeat, isPlaying, progress, duration: MOCK_DURATION, volume, playBeat, togglePlay, seek, setVolume }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
