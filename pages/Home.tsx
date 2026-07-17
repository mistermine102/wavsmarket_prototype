import React, { useState } from 'react';
import { Search, Check, Play, Pause } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import BeatCard from '../components/BeatCard';
import SectionHeading from '../components/SectionHeading';
import { MOCK_BEATS, POPULAR_TAGS } from '../constants';
import { usePlayer } from '../context/PlayerContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { currentBeat, isPlaying, playBeat } = usePlayer();

  // Featured beats — hand-picked by administrators (see Admin panel → Featured)
  const featuredBeats = MOCK_BEATS.slice(0, 4);

  // Trending Now — top 5 beats of the week, ranked automatically by plays
  // over the last 7 days. No curation.
  const trendingBeats = [...MOCK_BEATS]
    .sort((a, b) => (b.plays7Days || 0) - (a.plays7Days || 0))
    .slice(0, 5);

  // "Select Your Vibe" — fixed themed collections that open Browse with
  // matching filters pre-applied.
  const vibes = [
    {
      id: 'night-drive',
      title: 'The Night Shift',
      tags: ['Trap', 'Dark'],
      image: 'https://picsum.photos/seed/night/600/800',
      filter: '/browse?mood=Trap'
    },
    {
      id: 'gym-mode',
      title: 'Heavy Hitter',
      tags: ['Phonk', 'Aggressive'],
      image: 'https://picsum.photos/seed/gym/600/800',
      filter: '/browse?mood=Aggressive'
    },
    {
      id: 'feels',
      title: 'Deep Thoughts',
      tags: ['Sad', 'Soulful'],
      image: 'https://picsum.photos/seed/rain/600/800',
      filter: '/browse?mood=Sad'
    },
    {
      id: 'bounce',
      title: 'Good Times',
      tags: ['Happy', 'Pop'],
      image: 'https://picsum.photos/seed/summer/600/800',
      filter: '/browse?mood=Happy'
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/browse?q=${encodeURIComponent(query.trim())}` : '/browse');
  };

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none"
             style={{
                 backgroundImage: 'radial-gradient(#3f3f46 1px, transparent 1px)',
                 backgroundSize: '24px 24px'
             }}>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">

            {/* Left Content */}
            <div className="order-2 lg:order-1 relative z-10">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-none">
                    Find Your <br/>
                    <span className="text-brand-500">Perfect Sound</span>
                </h1>
                <p className="text-lg text-zinc-300 mb-10 max-w-lg font-medium leading-relaxed">
                    Explore a curated collection of premium beats. High-quality production for artists who want to stand out from the crowd.
                </p>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="mb-10 max-w-lg group">
                    <div className="relative flex items-center bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-xl p-2 transition-all duration-300 focus-within:border-zinc-600 focus-within:ring-1 focus-within:ring-zinc-600 shadow-xl shadow-black/50">
                        <Search className="ml-3 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" size={20} />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by genre, mood, or artist..."
                            className="flex-grow bg-transparent border-none outline-none focus:ring-0 text-white placeholder-zinc-600 px-3 py-2 text-sm font-medium"
                        />
                        <Button type="submit" size="md" className="rounded-lg whitespace-nowrap">Search</Button>
                    </div>
                </form>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 items-center">
                    {POPULAR_TAGS.map(tag => (
                    <Link to={`/browse?q=${encodeURIComponent(tag)}`} key={tag} className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-400 px-3 py-1.5 rounded-md border border-zinc-800 transition-colors font-medium">
                        {tag}
                    </Link>
                    ))}
                </div>
            </div>

            {/* Right Content - Abstract visual */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-3xl -z-10"></div>
                 <h1 className="text-7xl md:text-9xl font-heading font-bold text-zinc-800 select-none pointer-events-none lg:text-zinc-800/80 transform rotate-3">
                    Wavs<br/>Market
                 </h1>
            </div>
        </div>
      </section>

      {/* Amplified Beats Section */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Amplified Beats"
            subtitle="Featured Collection"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredBeats.map(beat => (
              <BeatCard
                key={beat.id}
                beat={beat}
                featured
              />
            ))}
          </div>
        </div>
      </section>

      {/* Start Selling — honest claims only (spec §2) */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Text */}
                <div>
                     <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-none">
                        Monetize Your Sound
                     </h2>
                     <p className="text-zinc-400 text-lg mb-8 leading-relaxed font-medium">
                        Join a community of top-tier producers. Upload your beats, choose how they're sold, and get paid — we handle the payments, delivery, and license contracts.
                     </p>

                     <div className="space-y-4 mb-10">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500 flex-shrink-0 border border-brand-500/20">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="text-zinc-300 font-bold text-sm">Automatic payouts — no withdrawal requests</span>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500 flex-shrink-0 border border-brand-500/20">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="text-zinc-300 font-bold text-sm">Keep your rights — leases never transfer your copyright</span>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500 flex-shrink-0 border border-brand-500/20">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="text-zinc-300 font-bold text-sm">Standard license contracts generated for every sale</span>
                        </div>
                     </div>

                     <Link to="/upload">
                       <Button size="md" className="px-10 text-sm">Start Selling</Button>
                     </Link>
                </div>

                {/* Right Image */}
                <div className="relative h-[400px] w-full bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl transition-transform duration-500">
                    <img
                        src="https://picsum.photos/seed/producer/800/800"
                        alt="Producer in studio"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
                </div>
            </div>
        </div>
      </section>

      {/* Trending Now Section */}
      <section className="py-24 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Trending Now"
            subtitle="Top 5 beats this week, ranked by plays."
            align="left"
          />

          <div className="flex flex-col gap-6">
            {trendingBeats.map((beat, index) => {
              const isThisPlaying = currentBeat?.id === beat.id && isPlaying;
              return (
              <div key={beat.id} className="flex items-center gap-6 p-4 rounded-xl border border-transparent">
                {/* Rank */}
                <span className="font-heading text-3xl text-zinc-700 w-16 text-center">
                  0{index + 1}
                </span>

                {/* Image */}
                <div
                    className="flex-shrink-0 relative w-20 h-20 group cursor-pointer"
                    onClick={() => playBeat(beat)}
                >
                  <img
                    src={beat.coverImage}
                    alt={beat.title}
                    className="w-full h-full rounded-lg object-cover shadow-lg"
                  />
                   <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity rounded-lg ${isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    {isThisPlaying ? (
                        <Pause size={24} fill="currentColor" className="text-white" />
                    ) : (
                        <Play size={24} fill="currentColor" className="text-white ml-1" />
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col flex-grow">
                  <Link to={`/beat/${beat.id}`} className="font-heading text-white text-2xl hover:text-brand-500 transition-colors w-fit">
                    {beat.title}
                  </Link>
                  <p className="text-base text-zinc-500 font-medium">
                    Prod. <Link to={`/producer/${beat.producer}`} className="text-zinc-400 hover:text-zinc-200 transition-colors">{beat.producer}</Link>
                  </p>
                </div>

                {/* Stats */}
                <div className="ml-auto text-right pl-4 hidden sm:block min-w-[120px]">
                    <div className="text-xs text-zinc-500 font-medium tracking-wider mb-1">
                        Recent Streams
                    </div>
                    <div className="text-white font-heading text-3xl leading-none">
                        {beat.plays7Days ? beat.plays7Days.toLocaleString() : 0}
                    </div>
                </div>
              </div>
            );})}
          </div>
        </div>
      </section>

      {/* Select Your Vibe Section */}
      <section className="py-24 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Select Your Vibe"
            subtitle="Find the perfect sound for your mood."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vibes.map((vibe) => (
              <Link
                to={vibe.filter}
                key={vibe.id}
                className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                {/* Background Image */}
                <img
                  src={vibe.image}
                  alt={vibe.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                />

                {/* Dark Overlay (Uniform) */}
                <div className="absolute inset-0 bg-zinc-950/60 transition-colors group-hover:bg-zinc-950/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-4xl font-heading text-white mb-3 leading-none group-hover:translate-x-1 transition-transform">
                    {vibe.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {vibe.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold tracking-widest bg-white/10 backdrop-blur-md text-zinc-100 px-2.5 py-1 rounded border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                   <div className="w-full h-px bg-white/20 mt-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
