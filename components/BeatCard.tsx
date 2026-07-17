import React from 'react';
import { Play, Pause, Heart, ShoppingBag, Download, ExternalLink } from 'lucide-react';
import { Beat } from '../types';
import Button from './Button';
import PriceTag from './PriceTag';
import { Link, useNavigate } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';
import { useLikes } from '../context/LikesContext';

interface BeatCardProps {
  beat: Beat;
  featured?: boolean;
}

const BeatCard: React.FC<BeatCardProps> = ({ beat, featured = false }) => {
  const { currentBeat, isPlaying, playBeat } = usePlayer();
  const { isLiked, toggleLike } = useLikes();
  const navigate = useNavigate();

  const isThisPlaying = currentBeat?.id === beat.id && isPlaying;
  const liked = isLiked(beat.id);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playBeat(beat);
  };

  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full shadow-lg">
      {/* Image Container - Square */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={beat.coverImage}
          alt={beat.title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 flex items-center justify-center ${isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <button
            onClick={handlePlayClick}
            className="w-full h-full flex items-center justify-center text-white hover:scale-110 transition-transform"
          >
            {isThisPlaying ? (
              <Pause size={48} fill="currentColor" />
            ) : (
              <Play size={48} fill="currentColor" className="ml-1" />
            )}
          </button>
        </div>

        {featured && (
          <div className="absolute top-3 right-3 bg-brand-600 shadow-lg px-2.5 py-1 rounded text-[10px] font-bold text-white tracking-wide capitalize z-10 pointer-events-none">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/beat/${beat.id}`} className="block mb-1">
            <h3 className="font-heading font-bold text-2xl text-white truncate hover:text-brand-500 transition-colors leading-tight">
              {beat.title}
            </h3>
        </Link>

        {/* Producer */}
        <div className="flex items-center justify-between mb-4">
            <p className="text-zinc-400 text-sm font-medium truncate">
              by <Link to={`/producer/${beat.producer}`} className="text-zinc-300 hover:text-white transition-colors">{beat.producer}</Link>
            </p>
            <button
              onClick={() => toggleLike(beat.id)}
              className={`transition-colors transform hover:scale-110 active:scale-95 ${liked ? 'text-brand-500' : 'text-zinc-600 hover:text-brand-500'}`}
              title={liked ? 'Unlike' : 'Like'}
            >
                <Heart size={18} className={liked ? 'fill-current' : ''} />
            </button>
        </div>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <PriceTag price={beat.price} isFree={beat.isFree} />
          <Button size="sm" variant="secondary" className="!px-4 !py-2 gap-2" onClick={() => navigate(`/beat/${beat.id}`)}>
            {beat.isFree ? (
              <><Download size={14} /> Get Free</>
            ) : beat.sellMethod === 'external' ? (
              <><ExternalLink size={14} /> Details</>
            ) : (
              <><ShoppingBag size={14} /> Buy Now</>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BeatCard;
