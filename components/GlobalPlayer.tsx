import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import PixelWaveform from './PixelWaveform';

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

// Persistent player (spec §3): once a visitor presses play anywhere, playback
// continues while they navigate. Always streams the preview version.
const GlobalPlayer: React.FC = () => {
  const { currentBeat, isPlaying, progress, duration, volume, togglePlay, seek, setVolume } = usePlayer();

  if (!currentBeat) return null;

  return (
    <>
      {/* Spacer so fixed player doesn't cover page content */}
      <div className="h-20" />
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center gap-4">

          {/* Beat info */}
          <Link to={`/beat/${currentBeat.id}`} className="flex items-center gap-3 min-w-0 w-48 flex-shrink-0 group">
            <img src={currentBeat.coverImage} alt={currentBeat.title} className="w-12 h-12 rounded-lg object-cover shadow-lg" />
            <div className="min-w-0 hidden sm:block">
              <p className="text-sm font-bold text-white truncate group-hover:text-brand-500 transition-colors">{currentBeat.title}</p>
              <p className="text-xs text-zinc-500 truncate">{currentBeat.producer}</p>
            </div>
          </Link>

          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center flex-shrink-0 transition-colors"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
          </button>

          {/* Seekable waveform */}
          <div className="flex-1 flex items-center gap-3 min-w-0">
            <span className="text-[10px] text-zinc-500 font-bold w-8 text-right flex-shrink-0">{formatTime(progress * duration)}</span>
            <div className="flex-1 min-w-0">
              <PixelWaveform
                height={36}
                barCount={90}
                color="bg-zinc-700"
                playedColor="bg-brand-500"
                progress={progress}
                onSeek={seek}
                seed={currentBeat.id}
                className="w-full"
              />
            </div>
            <span className="text-[10px] text-zinc-500 font-bold w-8 flex-shrink-0">{formatTime(duration)}</span>
          </div>

          {/* Preview tag */}
          <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-400 border border-zinc-700 flex-shrink-0" title="What plays is always the tagged preview version. Clean files are delivered after purchase.">
            {currentBeat.hasTagged ? 'Tagged Preview' : 'Preview'}
          </span>

          {/* Volume */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0 w-32">
            <button onClick={() => setVolume(volume === 0 ? 0.8 : 0)} className="text-zinc-400 hover:text-white transition-colors">
              {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1 accent-[#f765b8] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default GlobalPlayer;
