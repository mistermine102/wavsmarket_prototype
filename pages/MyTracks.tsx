import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Music, Clock, CheckCircle2, XCircle, EyeOff, Lock, Eye,
  UploadCloud, Pencil, AlertCircle, Undo2
} from 'lucide-react';
import Panel from '../components/Panel';
import Button from '../components/Button';
import { MOCK_MY_TRACKS } from '../constants';
import { Beat, BeatStatus } from '../types';

// My Tracks (spec §5): every submission with its current state. Nothing goes
// public unreviewed; unlisting never touches what buyers already own.
const STATUS_META: Record<BeatStatus, { label: string; icon: React.ElementType; classes: string; hint: string }> = {
  published: {
    label: 'Published',
    icon: CheckCircle2,
    classes: 'bg-green-500/10 text-green-500 border-green-500/20',
    hint: 'Live on the marketplace.'
  },
  awaiting_review: {
    label: 'Awaiting Review',
    icon: Clock,
    classes: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    hint: 'An administrator will listen and approve or reject it. Nothing goes public unreviewed.'
  },
  rejected: {
    label: 'Rejected',
    icon: XCircle,
    classes: 'bg-red-500/10 text-red-500 border-red-500/20',
    hint: 'Fix the issue below and resubmit.'
  },
  unlisted: {
    label: 'Unlisted',
    icon: EyeOff,
    classes: 'bg-zinc-500/10 text-zinc-400 border-zinc-600/20',
    hint: 'Hidden from the marketplace. Relisting is instant and needs no review — what reappears is the version already approved. Everything already sold stays with its buyers.'
  },
  sold_exclusively: {
    label: 'Sold Exclusively',
    icon: Lock,
    classes: 'bg-brand-500/10 text-brand-500 border-brand-500/20',
    hint: 'Permanently delisted and locked — it cannot be edited or relisted while the exclusive license is valid.'
  }
};

const MyTracks: React.FC = () => {
  const [tracks, setTracks] = useState<Beat[]>(MOCK_MY_TRACKS);

  const setStatus = (id: string, status: BeatStatus) => {
    setTracks(prev => prev.map(t => (t.id === id ? { ...t, status } : t)));
  };

  // Spec §6: a producer can withdraw a pending edit entirely, keeping the live version untouched.
  const withdrawEdit = (id: string) => {
    setTracks(prev => prev.map(t => (t.id === id ? { ...t, pendingEdit: undefined } : t)));
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-heading font-bold text-white mb-2">My Tracks</h1>
            <p className="text-zinc-500 font-medium">All your submissions and their review status.</p>
          </div>
          <Link to="/upload">
            <Button className="gap-2"><UploadCloud size={18} /> Upload New Track</Button>
          </Link>
        </div>

        {tracks.length === 0 ? (
          <div className="text-center py-24 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <Music className="mx-auto text-zinc-700 mb-4" size={48} />
            <p className="text-zinc-500 font-medium">You haven't uploaded anything yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tracks.map(track => {
              const status = track.status || 'published';
              const meta = STATUS_META[status];
              const StatusIcon = meta.icon;
              return (
                <Panel key={track.id} className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center gap-5">
                    <img src={track.coverImage} alt={track.title} className="w-16 h-16 rounded-lg object-cover shadow-lg flex-shrink-0" />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        {status === 'published' ? (
                          <Link to={`/beat/${track.id}`} className="text-lg font-heading text-white hover:text-brand-500 transition-colors leading-tight">{track.title}</Link>
                        ) : (
                          <h3 className="text-lg font-heading text-white leading-tight">{track.title}</h3>
                        )}
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[10px] font-bold uppercase tracking-wider ${meta.classes}`}>
                          <StatusIcon size={12} /> {meta.label}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 font-medium mb-1">
                        Uploaded {track.uploadDate} · {track.bpm} BPM · {track.key}
                        {status === 'published' && ` · ${track.plays.toLocaleString()} plays`}
                      </p>
                      <p className="text-xs text-zinc-600 font-medium">{meta.hint}</p>

                      {status === 'rejected' && track.rejectionReason && (
                        <div className="mt-3 flex items-start gap-2 p-3 bg-red-950/20 border border-red-900/40 rounded-lg text-sm text-red-300/80 font-medium">
                          <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                          <span><span className="font-bold text-red-400">Reviewer's reason:</span> {track.rejectionReason}</span>
                        </div>
                      )}

                      {track.pendingEdit && (status === 'published' || status === 'unlisted') && (
                        <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-sm text-blue-200/80 font-medium">
                          <span className="flex items-start gap-2 flex-1">
                            <Pencil size={16} className="text-blue-400 flex-shrink-0 mt-0.5" />
                            <span>
                              <span className="font-bold text-blue-300">Edit awaiting review:</span> {track.pendingEdit}
                              <span className="block text-[11px] text-blue-200/50 mt-0.5">
                                The approved version stays live meanwhile. Editing again replaces this pending version — at most one waits per beat.
                              </span>
                            </span>
                          </span>
                          <Button size="sm" variant="secondary" className="gap-1.5 flex-shrink-0" onClick={() => withdrawEdit(track.id)}>
                            <Undo2 size={13} /> Withdraw Edit
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {status === 'published' && (
                        <>
                          <Button size="sm" variant="outline" className="gap-2" title="Edits are re-reviewed; the current version stays live meanwhile.">
                            <Pencil size={14} /> Edit
                          </Button>
                          <Button size="sm" variant="secondary" className="gap-2" onClick={() => setStatus(track.id, 'unlisted')}>
                            <EyeOff size={14} /> Unlist
                          </Button>
                        </>
                      )}
                      {status === 'unlisted' && (
                        <Button size="sm" variant="secondary" className="gap-2" onClick={() => setStatus(track.id, 'published')}>
                          <Eye size={14} /> Relist
                        </Button>
                      )}
                      {status === 'rejected' && (
                        <Link to="/upload">
                          <Button size="sm" className="gap-2">
                            <UploadCloud size={14} /> Fix & Resubmit
                          </Button>
                        </Link>
                      )}
                      {status === 'sold_exclusively' && (
                        <span className="flex items-center gap-2 text-xs text-zinc-600 font-bold px-3">
                          <Lock size={14} /> Locked
                        </span>
                      )}
                    </div>
                  </div>

                  {status === 'published' && (
                    <p className="mt-3 text-[11px] text-zinc-600 font-medium border-t border-zinc-800/60 pt-3">
                      Editing anything — price, licenses, text, files — sends an updated version back through review.
                      The approved version stays live and purchasable until the new one is approved.
                    </p>
                  )}
                </Panel>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTracks;
