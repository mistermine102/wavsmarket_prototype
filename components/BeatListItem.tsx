import React from 'react';
import { Play, Pause, Heart, ShoppingBag, Download, ExternalLink } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Beat } from '../types';
import Button from './Button';
import PixelWaveform from './PixelWaveform';
import BeatAttributes from './BeatAttributes';
import Panel from './Panel';
import PriceTag from './PriceTag';
import { usePlayer } from '../context/PlayerContext';
import { useLikes } from '../context/LikesContext';

interface BeatListItemProps {
  beat: Beat;
}

const BeatListItem: React.FC<BeatListItemProps> = ({ beat }) => {
  const { currentBeat, isPlaying, progress, playBeat, seek } = usePlayer();
  const { isLiked, toggleLike } = useLikes();
  const navigate = useNavigate();

  const isCurrentBeat = currentBeat?.id === beat.id;
  const isThisPlaying = isCurrentBeat && isPlaying;
  const liked = isLiked(beat.id);

  const handlePlayClick = (e: React.MouseEvent) => {
      e.preventDefault();
      playBeat(beat);
  };

  const buyLabel = beat.isFree
    ? <><Download size={16} /> Get Free</>
    : beat.sellMethod === 'external'
      ? <><ExternalLink size={16} /> Details</>
      : <><ShoppingBag size={16} /> Buy Now</>;

  return (
    <Panel className="group p-4 flex flex-col md:flex-row md:items-center gap-6 hover:border-zinc-700">

      {/* 1. Left Section: Image + Info Stack */}
      <div className="flex items-center gap-5 flex-shrink-0 w-full md:w-auto">

        {/* Image */}
        <div className="relative w-20 h-20 flex-shrink-0">
          <img
            src={beat.coverImage}
            alt={beat.title}
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />
          <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity rounded-lg ${isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
             <button
              onClick={handlePlayClick}
              className="w-full h-full flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              {isThisPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
          </div>
        </div>

        {/* Info Stack: Title, Producer, Heart */}
        <div className="flex flex-col justify-center gap-1 md:w-48 min-w-[150px]">
           <Link to={`/beat/${beat.id}`} className="font-heading text-xl text-white truncate hover:text-brand-500 transition-colors leading-none">
              {beat.title}
           </Link>
           <Link to={`/producer/${beat.producer}`} className="text-zinc-400 hover:text-zinc-200 font-medium text-sm truncate transition-colors">{beat.producer}</Link>
           <button
             onClick={() => toggleLike(beat.id)}
             className={`transition-colors w-fit mt-0.5 ${liked ? 'text-brand-500' : 'text-zinc-600 hover:text-brand-500'}`}
             title={liked ? 'Unlike' : 'Like'}
           >
              <Heart size={20} className={liked ? 'fill-current' : ''} />
           </button>
        </div>

        {/* Mobile Price/Buy (Hidden on Desktop) */}
        <div className="md:hidden ml-auto flex flex-col items-end gap-2">
           <PriceTag price={beat.price} isFree={beat.isFree} />
           <Button size="sm" variant="primary" className="gap-1" onClick={() => navigate(`/beat/${beat.id}`)}>
             {buyLabel}
           </Button>
        </div>
      </div>

      {/* 2. Middle Section: Waveform + Attributes */}
      <div className="flex flex-col flex-1 min-w-0 gap-3 w-full px-0 md:px-2">
        {/* Waveform (Hidden on mobile to save space) */}
        <div className="h-8 w-full hidden md:block">
           <PixelWaveform
             height={32}
             barCount={80}
             className="w-full"
             seed={beat.id}
             color="bg-zinc-950"
             playedColor="bg-brand-500"
             progress={isCurrentBeat ? progress : undefined}
             onSeek={isCurrentBeat ? seek : undefined}
           />
        </div>

        {/* Attributes */}
        <BeatAttributes beat={beat} />
      </div>

      {/* 3. Right Section: Price & Buy (Desktop Only) */}
      <div className="hidden md:flex flex-col items-end gap-2 flex-shrink-0 ml-auto pl-6">
        <PriceTag price={beat.price} isFree={beat.isFree} className="mb-1" />
        <Button size="md" variant="primary" className="whitespace-nowrap px-6 gap-2" onClick={() => navigate(`/beat/${beat.id}`)}>
            {buyLabel}
        </Button>
      </div>

    </Panel>
  );
};

export default BeatListItem;
