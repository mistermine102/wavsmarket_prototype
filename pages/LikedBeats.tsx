import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import BeatListItem from '../components/BeatListItem';
import Button from '../components/Button';
import { useLikes } from '../context/LikesContext';
import { MOCK_BEATS } from '../constants';

// Liked Beats (spec §9): revisit everything you've liked.
const LikedBeats: React.FC = () => {
  const { likedIds } = useLikes();
  const likedBeats = MOCK_BEATS.filter(b => likedIds.includes(b.id));

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-4xl font-heading font-bold text-white mb-2 flex items-center gap-3">
            <Heart size={32} className="text-brand-500 fill-current" /> Liked Beats
          </h1>
          <p className="text-zinc-500 font-medium">Every beat you've liked, in one place.</p>
        </div>

        {likedBeats.length === 0 ? (
          <div className="text-center py-24 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <Heart className="mx-auto text-zinc-700 mb-4" size={48} />
            <h3 className="text-xl font-heading text-white mb-2">Nothing here yet</h3>
            <p className="text-zinc-500 mb-6">Tap the heart on any beat and it will show up here.</p>
            <Link to="/browse">
              <Button>Browse Beats</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {likedBeats.map(beat => (
              <BeatListItem key={beat.id} beat={beat} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedBeats;
