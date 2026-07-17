import React, { useState, useMemo, useEffect } from 'react';
import { Filter, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import BeatListItem from '../components/BeatListItem';
import Panel from '../components/Panel';
import Input from '../components/Input';
import Select from '../components/Select';
import { MOCK_BEATS, KEYS, GENRES } from '../constants';
import { Mood } from '../types';

const PAGE_SIZE = 6;

type SortOption = 'newest' | 'most_played' | 'price_asc' | 'price_desc';

const Browse: React.FC = () => {
  const [searchParams] = useSearchParams();

  // State for filters — seeded from URL params (home search, vibe collections)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedMood, setSelectedMood] = useState<string>(searchParams.get('mood') || 'All');
  const [selectedGenre, setSelectedGenre] = useState<string>(searchParams.get('genre') || 'All');
  const [selectedKey, setSelectedKey] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [bpmRange, setBpmRange] = useState<[number, number]>([0, 200]);
  const [isFreeOnly, setIsFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setSelectedMood(searchParams.get('mood') || 'All');
    setSelectedGenre(searchParams.get('genre') || 'All');
  }, [searchParams]);

  // Filter + sort logic. Only approved, currently listed beats ever appear.
  const filteredBeats = useMemo(() => {
    const result = MOCK_BEATS.filter(beat => {
      const isListed = !beat.status || beat.status === 'published';
      const matchesCategory = (beat.category || 'beats') === 'beats';

      const matchesSearch = beat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            beat.producer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            beat.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesMood = selectedMood === 'All' || beat.mood === selectedMood;
      const matchesGenre = selectedGenre === 'All' || beat.genre === selectedGenre;
      const matchesKey = selectedKey === 'All' || beat.key === selectedKey;

      const matchesPrice = beat.price >= priceRange[0] && beat.price <= priceRange[1];
      const matchesBpm = beat.bpm >= bpmRange[0] && beat.bpm <= bpmRange[1];

      const matchesFree = isFreeOnly ? beat.isFree : true;

      return isListed && matchesCategory && matchesSearch && matchesMood && matchesGenre && matchesKey && matchesPrice && matchesBpm && matchesFree;
    });

    switch (sortBy) {
      case 'most_played':
        result.sort((a, b) => b.plays - a.plays);
        break;
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Mock data has no timestamps; keep insertion order as "newest first"
        break;
    }
    return result;
  }, [searchQuery, selectedMood, selectedGenre, selectedKey, priceRange, bpmRange, isFreeOnly, sortBy]);

  // Reset to page 1 whenever the result set changes
  useEffect(() => { setPage(1); }, [searchQuery, selectedMood, selectedGenre, selectedKey, priceRange, bpmRange, isFreeOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBeats.length / PAGE_SIZE));
  const pagedBeats = filteredBeats.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-heading font-bold text-white mb-6">Browse Beats</h1>

          <Panel className="p-4 md:p-6 mb-8">
             {/* Main Search */}
             <div className="mb-6">
                <Input
                  icon={Search}
                  type="text"
                  placeholder="Search beats by keyword, producer, or genre tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  fullWidth
                />
             </div>

             {/* Filter Row */}
             <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-end flex-wrap">

                {/* Mood */}
                <div className="w-full lg:w-40">
                    <Select
                        label="Mood"
                        value={selectedMood}
                        onChange={(e) => setSelectedMood(e.target.value)}
                    >
                        <option value="All">All Moods</option>
                        {Object.values(Mood).map(mood => (
                        <option key={mood} value={mood}>{mood}</option>
                        ))}
                    </Select>
                </div>

                {/* Genre */}
                <div className="w-full lg:w-40">
                    <Select
                        label="Genre"
                        value={selectedGenre}
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        <option value="All">All Genres</option>
                        {GENRES.map(g => (
                        <option key={g} value={g}>{g}</option>
                        ))}
                    </Select>
                </div>

                {/* Key */}
                <div className="w-full lg:w-32">
                    <Select
                        label="Key"
                        value={selectedKey}
                        onChange={(e) => setSelectedKey(e.target.value)}
                    >
                        <option value="All">All Keys</option>
                        {KEYS.map(key => (
                        <option key={key} value={key}>{key}</option>
                        ))}
                    </Select>
                </div>

                {/* Price */}
                <div className="w-full lg:w-52">
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Price ($)</label>
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            min="0"
                            placeholder="Min"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        />
                        <span className="text-zinc-600">-</span>
                        <Input
                            type="number"
                            min="0"
                            placeholder="Max"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 0])}
                        />
                    </div>
                </div>

                {/* BPM */}
                <div className="w-full lg:w-44">
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">BPM</label>
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            min="0"
                            placeholder="Min"
                            value={bpmRange[0]}
                            onChange={(e) => setBpmRange([parseInt(e.target.value) || 0, bpmRange[1]])}
                        />
                        <span className="text-zinc-600">-</span>
                        <Input
                            type="number"
                            min="0"
                            placeholder="Max"
                            value={bpmRange[1]}
                            onChange={(e) => setBpmRange([bpmRange[0], parseInt(e.target.value) || 0])}
                        />
                    </div>
                </div>

                {/* Free Toggle */}
                <div className="pb-3">
                    <label className="flex items-center gap-3 cursor-pointer group select-none">
                        <div
                        className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${isFreeOnly ? 'bg-brand-500 border-brand-500' : 'border-zinc-700 bg-transparent group-hover:border-zinc-600'}`}
                        onClick={() => setIsFreeOnly(!isFreeOnly)}
                        >
                        {isFreeOnly && <div className="w-3 h-3 bg-white rounded-sm" />}
                        </div>
                        <span className="text-sm text-zinc-300 font-bold">Free Only</span>
                    </label>
                </div>

                {/* Sort */}
                <div className="w-full lg:w-44 lg:ml-auto">
                    <Select
                        label="Sort By"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                    >
                        <option value="newest">Newest</option>
                        <option value="most_played">Most Played</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </Select>
                </div>
             </div>
          </Panel>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-zinc-500 font-medium">
            {filteredBeats.length} beat{filteredBeats.length !== 1 ? 's' : ''} found
          </p>
          {totalPages > 1 && (
            <p className="text-sm text-zinc-600 font-medium">Page {page} of {totalPages}</p>
          )}
        </div>

        {/* Results List */}
        <div className="flex flex-col gap-4">
            {pagedBeats.length === 0 ? (
                <div className="text-center py-20 bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-800">
                <Filter className="mx-auto text-zinc-700 mb-4" size={48} />
                <h3 className="text-xl font-heading font-bold text-white mb-2">
                  No beats found
                </h3>
                <p className="text-zinc-500">Try adjusting your filters to see more results.</p>
                </div>
            ) : (
                pagedBeats.map(beat => (
                    <BeatListItem key={beat.id} beat={beat} />
                ))
            )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo(0, 0); }}
              disabled={page === 1}
              className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => { setPage(i + 1); window.scrollTo(0, 0); }}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${
                  page === i + 1
                    ? 'bg-brand-500 text-white'
                    : 'border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo(0, 0); }}
              disabled={page === totalPages}
              className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
