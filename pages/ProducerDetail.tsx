import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  MapPin, Calendar, UserPlus, Check, Instagram, Twitter, Youtube, Globe,
  Music, Users, PlayCircle, Facebook, LucideIcon, ChevronDown, ChevronUp, Flag
} from 'lucide-react';
import ReportModal from '../components/ReportModal';
import { Producer, Beat, SocialLink } from '../types';
import { MOCK_PRODUCERS, MOCK_BEATS } from '../constants';
import Button from '../components/Button';
import BeatListItem from '../components/BeatListItem';
import Panel from '../components/Panel';

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Instagram: Instagram,
  Twitter: Twitter,
  YouTube: Youtube,
  Website: Globe,
  Facebook: Facebook,
  BeatStars: Music,
  SoundCloud: PlayCircle,
  TikTok: Music // Fallback
};

const ProducerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [producer, setProducer] = useState<Producer | null>(null);
  const [producerBeats, setProducerBeats] = useState<Beat[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showAllSocials, setShowAllSocials] = useState(false);
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    const foundProducer = MOCK_PRODUCERS.find(p => p.id === id) || { 
      ...MOCK_PRODUCERS.find(p => p.id === 'default')!, 
      name: id || 'Unknown Producer',
      id: id || 'unknown'
    };
    
    setProducer(foundProducer);
    const beats = MOCK_BEATS.filter(b => b.producer === id);
    setProducerBeats(beats);
    
    window.scrollTo(0, 0);
  }, [id]);

  if (!producer) return <div className="min-h-screen pt-32 text-center text-white">Loading...</div>;

  const displayedSocials = showAllSocials 
    ? producer.socials 
    : producer.socials.slice(0, 4);

  const hasMoreSocials = producer.socials.length > 4;

  const renderSocialIcon = (platform: string) => {
    const Icon = SOCIAL_ICONS[platform] || Globe;
    return <Icon size={20} />;
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Block */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12 border-b border-zinc-900 pb-12">
            <div className="flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-zinc-900 overflow-hidden shadow-2xl bg-zinc-900">
                    <img src={producer.avatar} alt={producer.name} className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-3">{producer.name}</h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-zinc-400 text-sm font-medium">
                    <div className="flex items-center gap-2">
                        <MapPin size={18} className="text-zinc-600" />
                        {producer.location}
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-zinc-600" />
                        Joined {producer.joinedDate}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                 <Button
                    onClick={() => setIsFollowing(!isFollowing)}
                    variant={isFollowing ? 'secondary' : 'primary'}
                    className="flex items-center justify-center gap-2 min-w-[140px]"
                 >
                    {isFollowing ? (
                        <>
                            <Check size={18} /> Following
                        </>
                    ) : (
                        <>
                            <UserPlus size={18} /> Follow
                        </>
                    )}
                 </Button>
                 <button
                   onClick={() => setShowReport(true)}
                   className="p-3 text-zinc-600 hover:text-brand-500 transition-colors border border-zinc-800 hover:border-zinc-700 rounded-lg"
                   title="Report this profile"
                 >
                   <Flag size={18} />
                 </button>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
             <Panel className="p-6 flex flex-col items-center justify-center text-center">
                <div className="flex items-center gap-2 mb-2 text-zinc-500 uppercase font-bold tracking-wider text-xs">
                    <Users className="text-brand-500" size={20} />
                    <span>Followers</span>
                </div>
                <span className="text-3xl font-bold text-white">{(producer.stats.followers + (isFollowing ? 1 : 0)).toLocaleString()}</span>
            </Panel>

             <Panel className="p-6 flex flex-col items-center justify-center text-center">
                <div className="flex items-center gap-2 mb-2 text-zinc-500 uppercase font-bold tracking-wider text-xs">
                    <PlayCircle className="text-brand-500" size={20} />
                    <span>Total Plays</span>
                </div>
                <span className="text-3xl font-bold text-white">{(producer.stats.plays / 1000).toFixed(1)}k</span>
            </Panel>

             <Panel className="p-6 flex flex-col items-center justify-center text-center">
                <div className="flex items-center gap-2 mb-2 text-zinc-500 uppercase font-bold tracking-wider text-xs">
                    <Music className="text-brand-500" size={20} />
                    <span>Uploads</span>
                </div>
                <span className="text-3xl font-bold text-white">{producerBeats.length}</span>
            </Panel>
        </div>

        {/* About & Connect Section */}
        <div className="mb-16 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-white mb-4">About</h3>
                    <p className="text-zinc-400 leading-relaxed font-medium text-lg">
                        {producer.bio}
                    </p>
                </div>
                
                {/* Connect Links */}
                <div>
                    <h3 className="text-sm font-bold text-white uppercase mb-4 tracking-wider">Connect</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {displayedSocials.map((social) => (
                                <a 
                                  key={social.id} 
                                  href="#" 
                                  className="flex items-center gap-3 text-zinc-400 hover:text-brand-500 transition-colors p-3 bg-zinc-900/50 hover:bg-zinc-900 rounded-lg border border-transparent hover:border-zinc-800"
                                >
                                    {renderSocialIcon(social.platform)}
                                    <span className="font-medium truncate">{social.value}</span>
                                </a>
                            ))}
                        </div>
                        
                        {hasMoreSocials && (
                           <button 
                            onClick={() => setShowAllSocials(!showAllSocials)}
                            className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-brand-500 transition-colors"
                           >
                              {showAllSocials ? (
                                <>See Less <ChevronUp size={16} /></>
                              ) : (
                                <>See {producer.socials.length - 4} more links <ChevronDown size={16} /></>
                              )}
                           </button>
                        )}
                    </div>
                </div>
            </div>
        </div>

        {/* Uploads List */}
        <div className="w-full">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-900">
                <h2 className="text-3xl font-heading font-bold text-white">Latest Uploads</h2>
                <div className="bg-zinc-900 px-3 py-1 rounded-full text-xs font-bold text-zinc-400 border border-zinc-800">
                    {producerBeats.length} Tracks
                </div>
                </div>

                <div className="flex flex-col gap-4">
                {producerBeats.length > 0 ? (
                    producerBeats.map(beat => (
                        <BeatListItem key={beat.id} beat={beat} />
                    ))
                ) : (
                    <div className="text-center py-20 bg-zinc-900/40 rounded-xl border border-dashed border-zinc-800">
                        <Music className="mx-auto text-zinc-700 mb-4" size={48} />
                        <p className="text-zinc-600 font-medium text-lg">No beats uploaded yet.</p>
                    </div>
                )}
                </div>
        </div>
      </div>

      {showReport && (
        <ReportModal targetLabel={`profile "${producer.name}"`} onClose={() => setShowReport(false)} />
      )}
    </div>
  );
};

export default ProducerDetail;