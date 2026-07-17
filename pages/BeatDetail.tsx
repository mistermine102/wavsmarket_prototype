import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Pause, Heart, Download, CheckCircle, Flag, ExternalLink, FileText, BadgeCheck } from 'lucide-react';
import { Beat, LicenseTier } from '../types';
import { MOCK_BEATS, LICENSE_TIERS, FREE_LICENSE_TERMS, MOCK_PRODUCERS, MOCK_TRANSACTIONS } from '../constants';
import Button from '../components/Button';
import BeatCard from '../components/BeatCard';
import PixelWaveform from '../components/PixelWaveform';
import Panel from '../components/Panel';
import CommentSection from '../components/CommentSection';
import ReportModal from '../components/ReportModal';
import CheckoutModal from '../components/CheckoutModal';
import LicenseAgreementModal from '../components/LicenseAgreementModal';
import { usePlayer } from '../context/PlayerContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';

const BeatDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [beat, setBeat] = useState<Beat | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [checkout, setCheckout] = useState<{ tier: LicenseTier; price: number } | null>(null);
  const [freeDownloaded, setFreeDownloaded] = useState(false);
  const [showFreeLicense, setShowFreeLicense] = useState(false);

  const { currentBeat, isPlaying, progress, playBeat, seek } = usePlayer();
  const { isLiked, toggleLike } = useLikes();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const foundBeat = MOCK_BEATS.find(b => b.id === id);
    if (foundBeat) {
      setBeat(foundBeat);
    }
    setFreeDownloaded(false);
    window.scrollTo(0, 0);
  }, [id]);

  if (!beat) {
    return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
  }

  const isCurrentBeat = currentBeat?.id === beat.id;
  const isThisPlaying = isCurrentBeat && isPlaying;
  const liked = isLiked(beat.id);
  const likeCount = beat.likes + (liked ? 1 : 0);

  const relatedBeats = MOCK_BEATS.filter(b => b.id !== beat.id && (b.mood === beat.mood || b.bpm === beat.bpm)).slice(0, 4);

  // The tiers this producer chose to offer, with their prices (terms are fixed platform-wide)
  const offeredLicenses = (beat.licenses || [])
    .map(offer => ({ tier: LICENSE_TIERS.find(t => t.id === offer.tierId)!, price: offer.price }))
    .filter(o => o.tier);

  const producer = MOCK_PRODUCERS.find(p => p.id === beat.producer);

  // Licenses the signed-in user already holds for this beat (spec §7 — licenses
  // stack; checkout warns about duplicates but nothing is blocked).
  const ownedLicense = isAuthenticated
    ? MOCK_TRANSACTIONS.find(t => t.type === 'purchase' && t.beatId === beat.id && t.status !== 'Refunded' && t.leaseType !== 'Free')
    : undefined;

  const handleLike = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    toggleLike(beat.id);
  };

  const handleBuy = (tier: LicenseTier, price: number) => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setCheckout({ tier, price });
  };

  const handleFreeDownload = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setFreeDownloaded(true);
  };

  // Format instruments list
  const formatInstruments = (inst: string[]) => {
    if (inst.length <= 3) return inst.join(', ');
    return `${inst.slice(0, 3).join(', ')} +${inst.length - 3}`;
  };

  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top Header Section */}
        <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-10 items-start">

                {/* Left Column: Image & Stats */}
                <div className="flex-shrink-0 w-full md:w-72">
                    <div className="w-72 h-72 rounded-xl overflow-hidden shadow-2xl border border-zinc-800 relative group mb-6">
                        <img src={beat.coverImage} alt={beat.title} className="w-full h-full object-cover" />
                        <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity ${isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                            <button
                                onClick={() => playBeat(beat)}
                                className="w-full h-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                            >
                                {isThisPlaying ? <Pause size={64} fill="currentColor" /> : <Play size={64} fill="currentColor" className="ml-1" />}
                            </button>
                        </div>
                    </div>
                    {/* Likes and Plays */}
                    <div className="flex justify-center gap-6 text-zinc-400 px-2.5">
                        <button onClick={handleLike} className="flex items-center gap-2 group" title={liked ? 'Unlike' : 'Like this beat'}>
                            <Heart size={20} className={`transition-colors ${liked ? 'text-brand-500 fill-current' : 'text-brand-500 group-hover:scale-110'}`} />
                            <span className="text-lg font-bold text-white">{likeCount.toLocaleString()}</span>
                        </button>
                        <div className="flex items-center gap-2">
                            <Play size={20} className="text-brand-500" />
                            <span className="text-lg font-bold text-white">{beat.plays.toLocaleString()}</span>
                        </div>
                        <button
                          onClick={() => setShowReport(true)}
                          className="flex items-center gap-2 text-zinc-600 hover:text-brand-500 transition-colors"
                          title="Report this beat"
                        >
                            <Flag size={18} />
                        </button>
                    </div>
                </div>

                {/* Right Column: Title, Info, Waveform */}
                <div className="flex-1 w-full pt-4">
                    <div className="mb-8">
                        <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">{beat.title}</h1>
                        <div className="flex items-center gap-2 text-sm text-zinc-400">
                            <span>Produced by</span>
                            <Link to={`/producer/${beat.producer}`} className="text-brand-500 hover:text-brand-400 font-bold">{beat.producer}</Link>
                        </div>
                    </div>

                    {/* Big Waveform — reflects playback and is clickable to jump around */}
                    <div className="rounded-xl mb-8 h-40 flex items-center px-0">
                       <PixelWaveform
                         height={100}
                         barCount={100}
                         className="w-full"
                         seed={beat.id}
                         color="bg-zinc-800"
                         playedColor="bg-brand-500"
                         progress={isCurrentBeat ? progress : 0}
                         onSeek={(f) => { if (isCurrentBeat) { seek(f); } else { playBeat(beat); seek(f); } }}
                       />
                    </div>

                    {beat.description && (
                      <p className="text-zinc-400 font-medium leading-relaxed mb-6 max-w-2xl">{beat.description}</p>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {beat.tags.map(tag => (
                          <Link to={`/browse?q=${encodeURIComponent(tag)}`} key={tag} className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-400 px-3 py-1.5 rounded-md border border-zinc-800 transition-colors font-medium">
                            #{tag}
                          </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Content Grid: Info & Licenses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 border-t border-zinc-900 pt-12">

            {/* Left: Beat Info */}
            <div className="lg:col-span-4">
                <div className="rounded-xl p-0">
                    <h3 className="text-3xl font-heading font-bold text-white mb-8">
                        Information
                    </h3>

                    <div className="space-y-5 text-base font-medium">
                        <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                            <span className="text-zinc-500">BPM</span>
                            <span className="text-white font-bold text-lg">{beat.bpm}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                            <span className="text-zinc-500">Key</span>
                            <span className="text-white font-bold text-lg">{beat.key}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                            <span className="text-zinc-500">Genre</span>
                            <span className="text-white font-bold text-lg">{beat.genre || '—'}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                            <span className="text-zinc-500">Mood</span>
                            <span className="text-white font-bold text-lg">{beat.mood}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                            <span className="text-zinc-500">Instruments</span>
                            <span className="text-white font-bold text-right">{formatInstruments(beat.instruments || [])}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Licenses / Free Download / External */}
            <div className="lg:col-span-8">
                {beat.isFree ? (
                    <div className="bg-zinc-900/50 rounded-2xl p-10 border border-zinc-800">
                        <div className="flex flex-col md:flex-row md:items-center gap-8">
                          <div className="flex-1">
                            <h3 className="text-3xl font-heading font-bold text-white mb-4">Free Download</h3>
                            <p className="text-zinc-400 font-medium mb-4">
                                This beat is free. The producer grants anyone who downloads it the
                                standard <button onClick={() => setShowFreeLicense(true)} className="text-brand-500 hover:text-brand-400 font-bold underline">Free License</button> — a
                                standing public grant, no contract to sign:
                            </p>
                            <ul className="space-y-2">
                              {FREE_LICENSE_TERMS.map(term => (
                                <li key={term} className="flex items-start gap-3 text-zinc-400 text-sm font-medium">
                                  <CheckCircle size={16} className="text-brand-500 mt-0.5 flex-shrink-0" /> {term}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex-shrink-0 text-center">
                            {freeDownloaded ? (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between gap-4 p-3 bg-zinc-950/60 border border-zinc-800 rounded-lg">
                                  <span className="text-sm text-white font-medium">{beat.title}{beat.hasTagged ? ' (tagged).mp3' : '.wav'}</span>
                                  <Button size="sm" variant="secondary" className="gap-2"><Download size={14} /> Save</Button>
                                </div>
                                <Button variant="outline" size="sm" fullWidth className="gap-2" onClick={() => setShowFreeLicense(true)}>
                                  <FileText size={14} /> Your Download Record
                                </Button>
                                <p className="text-[10px] text-zinc-600 font-medium">
                                  Kept in your account forever as proof of lawful download.
                                </p>
                              </div>
                            ) : (
                              <>
                                <Button size="lg" className="gap-2 px-10" onClick={handleFreeDownload}>
                                  <Download size={20} /> Download Free
                                </Button>
                                {!isAuthenticated && (
                                  <p className="text-xs text-zinc-600 font-medium mt-3">Requires a free account</p>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                    </div>
                ) : beat.sellMethod === 'external' ? (
                     <div className="bg-zinc-900/50 rounded-2xl p-10 border border-dashed border-zinc-700 text-center">
                        <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ExternalLink size={32} className="text-brand-500" />
                        </div>
                        <h3 className="text-3xl font-heading font-bold text-white mb-4">Sold directly by the producer</h3>
                        <p className="text-lg text-zinc-300 mb-8 max-w-xl mx-auto">
                            This beat is purchased outside WavsMarket. Visit
                            <Link to={`/producer/${beat.producer}`} className="text-brand-500 hover:text-brand-400 font-bold"> {beat.producer}'s profile</Link> and
                            use their social links to get in touch and discuss licensing.
                        </p>
                        {producer && producer.socials.length > 0 && (
                          <div className="flex flex-wrap justify-center gap-3 mb-8">
                            {producer.socials.slice(0, 4).map(s => (
                              <span key={s.id} className="text-xs bg-zinc-900 text-zinc-400 px-3 py-1.5 rounded-md border border-zinc-800 font-medium">
                                {s.platform}: {s.value}
                              </span>
                            ))}
                          </div>
                        )}
                        <Link to={`/producer/${beat.producer}`}>
                          <Button size="lg" className="px-10">
                              View Producer Profile
                          </Button>
                        </Link>
                     </div>
                ) : (
                    <>
                        <div className="flex items-baseline justify-between mb-4">
                          <h3 className="text-3xl font-heading font-bold text-white">Licensing</h3>
                          <p className="text-xs text-zinc-600 font-medium">Fixed platform terms — identical on every beat</p>
                        </div>
                        {ownedLicense && (
                          <div className="flex items-start gap-3 p-4 mb-6 bg-blue-950/20 border border-blue-900/40 rounded-lg text-sm text-blue-200/80 font-medium">
                            <BadgeCheck size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                            <span>
                              You own a <span className="font-bold text-blue-300">{ownedLicense.leaseType}</span> for this beat.
                              Buying a higher tier is a normal second purchase — licenses stack, and you operate under the most permissive one you hold.
                            </span>
                          </div>
                        )}
                        {!ownedLicense && <div className="mb-4"></div>}
                        {offeredLicenses.length === 0 ? (
                          <div className="text-center py-16 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800 text-zinc-500 font-medium">
                            No licenses are currently offered for this beat.
                          </div>
                        ) : (
                        <div className={`grid grid-cols-1 md:grid-cols-2 ${offeredLicenses.length > 2 ? 'xl:grid-cols-' + Math.min(offeredLicenses.length, 4) : ''} gap-6`}>
                            {offeredLicenses.map(({ tier, price }) => (
                                <Panel
                                    key={tier.id}
                                    variant={tier.id === 'exclusive' ? 'highlight' : 'default'}
                                    className="relative p-6 flex flex-col h-full hover:border-zinc-700"
                                >
                                    <h4 className="text-xl font-heading font-bold text-white mb-3">{tier.name}</h4>
                                    <div className="mb-6">
                                      <div className="text-3xl font-bold text-brand-500">${price.toFixed(2)}</div>
                                      <div className="text-[10px] text-zinc-600 font-medium mt-0.5">+ tax where applicable</div>
                                    </div>
                                    <ul className="space-y-3 mb-8 flex-grow">
                                        {tier.features.map(feat => (
                                            <li key={feat} className="flex items-start gap-3 text-zinc-400 text-sm font-medium">
                                                <CheckCircle size={16} className="text-brand-500 mt-0.5 flex-shrink-0" />
                                                {feat}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button fullWidth variant={tier.id === 'exclusive' ? 'primary' : 'secondary'} onClick={() => handleBuy(tier, price)}>
                                        Buy Now
                                    </Button>
                                </Panel>
                            ))}
                        </div>
                        )}
                    </>
                )}
            </div>
        </div>

        {/* Comments */}
        <div className="border-t border-zinc-900 pt-16 mb-20 max-w-3xl">
            <CommentSection beatId={beat.id} />
        </div>

        {/* Related Beats */}
        <div className="border-t border-zinc-900 pt-16">
             <h2 className="text-3xl font-heading font-bold text-white mb-8">You Might Also Like</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                 {relatedBeats.map(rb => (
                     <BeatCard key={rb.id} beat={rb} />
                 ))}
             </div>
        </div>

      </div>

      {showReport && (
        <ReportModal targetLabel={`beat "${beat.title}"`} onClose={() => setShowReport(false)} />
      )}
      {checkout && (
        <CheckoutModal beat={beat} tier={checkout.tier} price={checkout.price} onClose={() => setCheckout(null)} />
      )}
      {showFreeLicense && (
        <LicenseAgreementModal
          contractId="FREE-LICENSE"
          beatTitle={beat.title}
          producerName={beat.producer}
          licenseeName={user?.name || 'You'}
          leaseType="Free"
          price={0}
          date={today}
          onClose={() => setShowFreeLicense(false)}
        />
      )}
    </div>
  );
};

export default BeatDetail;
