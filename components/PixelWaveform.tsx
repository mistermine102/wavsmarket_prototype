import React, { useMemo } from 'react';

interface PixelWaveformProps {
  height?: number;
  color?: string;
  playedColor?: string;
  barCount?: number;
  className?: string;
  /** 0..1 — bars before this fraction render in playedColor */
  progress?: number;
  /** When provided, clicking the waveform reports the clicked fraction (for seeking) */
  onSeek?: (fraction: number) => void;
  /** Seeds the bar pattern so the same beat always shows the same waveform */
  seed?: string;
}

const PixelWaveform: React.FC<PixelWaveformProps> = ({
  height = 40,
  color = 'bg-zinc-950',
  playedColor = 'bg-brand-500',
  barCount = 60,
  className = '',
  progress,
  onSeek,
  seed = ''
}) => {
  const bars = useMemo(() => {
    // Deterministic pseudo-random from the seed so waveforms are stable per beat
    let s = 0;
    for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 233280;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    // Generate an "organic" looking wave pattern using sine waves + noise
    return Array.from({ length: barCount }).map((_, i) => {
      const normalizedPos = i / barCount;
      const sineWave = Math.sin(normalizedPos * Math.PI); // 0 -> 1 -> 0
      const randomVar = (seed ? rand() : Math.random()) * 0.4;
      const heightVal = (sineWave * 0.8 + randomVar) * 100;

      return {
        heightPercent: Math.max(15, Math.min(100, heightVal)),
        id: i
      };
    });
  }, [barCount, seed]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek((e.clientX - rect.left) / rect.width);
  };

  return (
    <div
      className={`flex items-center gap-px h-full ${onSeek ? 'cursor-pointer' : ''} ${className}`}
      style={{ height: `${height}px` }}
      onClick={handleClick}
    >
      {bars.map((bar) => {
        const played = progress !== undefined && bar.id / barCount < progress;
        return (
          <div
            key={bar.id}
            className={`${played ? playedColor : color} flex-shrink-0 transition-colors duration-150`}
            style={{
              height: `${bar.heightPercent}%`,
              width: '4px',
            }}
          />
        );
      })}
    </div>
  );
};

export default PixelWaveform;
