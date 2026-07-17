import React, { useState } from 'react';
import {
  ShieldCheck, ListChecks, Flag, Users, RotateCcw, Star, Play,
  CheckCircle2, XCircle, AlertTriangle, Ban, Trash2,
  MessageSquareWarning, ChevronUp, ChevronDown, Pencil
} from 'lucide-react';
import Panel from '../components/Panel';
import Button from '../components/Button';
import { MOCK_REVIEW_QUEUE, MOCK_REPORTS, MOCK_ADMIN_USERS, MOCK_TRANSACTIONS, MOCK_BEATS } from '../constants';
import { Report, AdminUser, Transaction } from '../types';
import { usePlayer } from '../context/PlayerContext';

type AdminTab = 'review' | 'reports' | 'users' | 'refunds' | 'featured';

const TABS: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: 'review', label: 'Review Queue', icon: ListChecks },
  { id: 'reports', label: 'Reports', icon: Flag },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'refunds', label: 'Refunds', icon: RotateCcw },
  { id: 'featured', label: 'Featured', icon: Star }
];

// Admin panel (spec §11). In this prototype it's open for demo purposes; in
// the real product only the administrator role can access it.
const Admin: React.FC = () => {
  const [tab, setTab] = useState<AdminTab>('review');
  const { playBeat } = usePlayer();

  // --- Review queue state ---
  const [queue, setQueue] = useState(MOCK_REVIEW_QUEUE.map(q => ({ ...q, decision: null as null | 'approved' | 'rejected', rejectDraft: '' })));
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  const decide = (id: string, decision: 'approved' | 'rejected', reason?: string) => {
    setQueue(prev => prev.map(q => (q.id === id ? { ...q, decision, rejectDraft: reason || '' } : q)));
    setRejectingId(null);
  };

  // --- Reports state ---
  const [reports, setReports] = useState<(Report & { outcome?: string })[]>(MOCK_REPORTS);
  const resolveReport = (id: string, outcome: string) => {
    setReports(prev => prev.map(r => (r.id === id ? { ...r, status: 'resolved', outcome } : r)));
  };

  // --- Users state ---
  const [users, setUsers] = useState<AdminUser[]>(MOCK_ADMIN_USERS);
  const setUserStatus = (id: string, status: AdminUser['status']) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, status } : u)));
  };

  // --- Refunds state ---
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS.filter(t => t.type === 'sale'));
  const issueRefund = (id: string) => {
    setTransactions(prev => prev.map(t => (t.id === id ? { ...t, status: 'Refunded' } : t)));
  };

  // --- Featured curation state ---
  const [featured, setFeatured] = useState(MOCK_BEATS.slice(0, 4).map(b => b.id));
  const moveFeatured = (index: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= featured.length) return;
    const next = [...featured];
    [next[index], next[target]] = [next[target], next[index]];
    setFeatured(next);
  };
  const removeFeatured = (id: string) => setFeatured(prev => prev.filter(f => f !== id));

  const pendingCount = queue.filter(q => !q.decision).length;
  const openReports = reports.filter(r => r.status === 'open').length;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-white mb-2 flex items-center gap-3">
            <ShieldCheck size={32} className="text-brand-500" /> Admin Panel
          </h1>
          <p className="text-zinc-500 font-medium">
            Moderation, refunds, and curation. <span className="text-zinc-600">(Open to everyone in this prototype for demo purposes.)</span>
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-8 border-b border-zinc-900 overflow-x-auto">
          {TABS.map(t => {
            const Icon = t.icon;
            const badge = t.id === 'review' ? pendingCount : t.id === 'reports' ? openReports : 0;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${tab === t.id ? 'text-brand-500 border-brand-500' : 'text-zinc-500 border-transparent hover:text-zinc-300'}`}
              >
                <Icon size={16} /> {t.label}
                {badge > 0 && (
                  <span className="bg-brand-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">{badge}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* ---- Review Queue ---- */}
        {tab === 'review' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <p className="text-sm text-zinc-500 font-medium mb-6">
              Every new upload and every edit lands here. Nothing goes public without approval;
              while an edit waits, the previously approved version stays live. At most one pending
              version exists per beat — always the latest, so you never review a superseded draft.
            </p>
            {queue.map(item => (
              <Panel key={item.id} className={`p-5 ${item.decision ? 'opacity-60' : ''}`}>
                <div className="flex flex-col md:flex-row md:items-center gap-5">
                  <div className="relative w-16 h-16 flex-shrink-0 group cursor-pointer" onClick={() => playBeat(item)}>
                    <img src={item.coverImage} alt={item.title} className="w-full h-full rounded-lg object-cover" />
                    <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={20} fill="currentColor" className="text-white ml-0.5" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-heading text-white leading-tight">{item.title}</h3>
                      {item.isEdit && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase"><Pencil size={10} /> Edit</span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 font-medium">
                      by {item.submitter} · submitted {item.submittedAt} · {item.bpm} BPM · {item.key} · {item.genre}
                    </p>
                    {item.duplicateFlag && (
                      <div className="mt-2 flex items-start gap-2 p-3 bg-amber-950/20 border border-amber-900/40 rounded-lg text-sm text-amber-200/80 font-medium">
                        <AlertTriangle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                        <span><span className="font-bold text-amber-400">Duplicate check:</span> {item.duplicateFlag}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {item.decision === 'approved' && (
                      <span className="flex items-center gap-2 text-green-500 text-sm font-bold"><CheckCircle2 size={16} /> Approved</span>
                    )}
                    {item.decision === 'rejected' && (
                      <span className="flex items-center gap-2 text-red-500 text-sm font-bold"><XCircle size={16} /> Rejected</span>
                    )}
                    {!item.decision && (
                      <>
                        <Button size="sm" className="gap-2 bg-green-600 hover:bg-green-700 border-transparent" onClick={() => decide(item.id, 'approved')}>
                          <CheckCircle2 size={14} /> Approve
                        </Button>
                        <Button size="sm" variant="secondary" className="gap-2 text-red-400 hover:text-red-300" onClick={() => setRejectingId(rejectingId === item.id ? null : item.id)}>
                          <XCircle size={14} /> Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {rejectingId === item.id && !item.decision && (
                  <div className="mt-4 pt-4 border-t border-zinc-800 flex gap-3 animate-in fade-in slide-in-from-top-2">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Reason shown to the producer (required)…"
                      value={item.rejectDraft}
                      onChange={(e) => setQueue(prev => prev.map(q => (q.id === item.id ? { ...q, rejectDraft: e.target.value } : q)))}
                      className="flex-1 bg-zinc-950/50 border border-zinc-800 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600"
                    />
                    <Button size="sm" disabled={!item.rejectDraft.trim()} onClick={() => decide(item.id, 'rejected', item.rejectDraft)}>
                      Confirm Rejection
                    </Button>
                  </div>
                )}
              </Panel>
            ))}
            {queue.length === 0 && <p className="text-zinc-600 text-center py-12">Queue is empty.</p>}
          </div>
        )}

        {/* ---- Reports ---- */}
        {tab === 'reports' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <p className="text-sm text-zinc-500 font-medium mb-6">
              Open reports from the community. Reporters are notified of the outcome.
            </p>
            {reports.map(report => (
              <Panel key={report.id} className={`p-5 ${report.status === 'resolved' ? 'opacity-60' : ''}`}>
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-500/10 text-brand-500 flex-shrink-0">
                    <MessageSquareWarning size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-white text-sm">{report.targetLabel}</h3>
                      <span className="px-2 py-0.5 rounded border border-zinc-700 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase">{report.targetType}</span>
                      <span className="px-2 py-0.5 rounded border border-red-500/30 bg-red-500/10 text-red-400 text-[10px] font-bold uppercase">{report.category}</span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-1">"{report.details}"</p>
                    <p className="text-xs text-zinc-600 font-medium">Reported by {report.reporter} · {report.date}</p>
                    {report.status === 'resolved' && (
                      <p className="text-xs text-green-500 font-bold mt-2">Resolved: {(report as any).outcome}</p>
                    )}
                  </div>
                  {report.status === 'open' && (
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                      <Button size="sm" variant="secondary" onClick={() => resolveReport(report.id, 'dismissed')}>Dismiss</Button>
                      <Button size="sm" variant="secondary" className="text-red-400 gap-1.5" onClick={() => resolveReport(report.id, 'content removed')}>
                        <Trash2 size={13} /> Remove Content
                      </Button>
                      <Button size="sm" variant="secondary" className="text-amber-400 gap-1.5" onClick={() => resolveReport(report.id, 'user warned')}>
                        <AlertTriangle size={13} /> Warn User
                      </Button>
                    </div>
                  )}
                </div>
              </Panel>
            ))}
          </div>
        )}

        {/* ---- Users ---- */}
        {tab === 'users' && (
          <div className="animate-in fade-in duration-300">
            <p className="text-sm text-zinc-500 font-medium mb-6">
              The ban is the single account sanction — reinstating is the undo. Banning invalidates all
              sessions, delists the user's beats, and freezes their payouts (a hold, not a confiscation:
              whatever legitimately remains is released when the case closes). Their email, bank-account
              fingerprint, and verified identity go on the denylist to raise the cost of coming back.
            </p>
            <Panel className="divide-y divide-zinc-800 overflow-hidden">
              {users.map(u => (
                <div key={u.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                  <img src={`https://picsum.photos/seed/${u.name}/80/80`} alt={u.name} className="w-10 h-10 rounded-full object-cover border border-zinc-800 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm">{u.name}</span>
                      {u.status === 'banned' && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase border bg-red-500/10 text-red-400 border-red-500/30">
                          {u.status}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 font-medium">{u.email} · joined {u.joined} · {u.uploads} uploads · {u.sales} sales</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {u.status === 'active' ? (
                      <Button size="sm" variant="secondary" className="text-red-400 gap-1.5" onClick={() => setUserStatus(u.id, 'banned')}>
                        <Ban size={13} /> Ban
                      </Button>
                    ) : (
                      <Button size="sm" variant="secondary" onClick={() => setUserStatus(u.id, 'active')}>Reinstate</Button>
                    )}
                  </div>
                </div>
              ))}
            </Panel>
          </div>
        )}

        {/* ---- Refunds ---- */}
        {tab === 'refunds' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <p className="text-sm text-zinc-500 font-medium mb-6">
              Refunds are admin-mediated: the buyer is refunded in full immediately, the license is voided,
              and the producer's share is reclaimed from their balance. Refunding an Exclusive sale also
              unlocks and relists the beat in its last approved state.
            </p>
            {transactions.map(tx => (
              <Panel key={tx.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                <img src={tx.beatCover} alt={tx.beatTitle} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-white font-bold text-sm">{tx.beatTitle}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-500 border border-brand-500/20">{tx.leaseType}</span>
                  </div>
                  <p className="text-xs text-zinc-500 font-medium">
                    {tx.id} · buyer {tx.partyName} · {tx.date} · ${tx.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {tx.status === 'Refunded' ? (
                    <span className="flex items-center gap-2 text-amber-500 text-sm font-bold"><RotateCcw size={15} /> Refunded{tx.leaseType === 'Exclusive' && ' · beat relisted'}</span>
                  ) : (
                    <Button size="sm" variant="secondary" className="gap-2" onClick={() => issueRefund(tx.id)}>
                      <RotateCcw size={14} /> Issue Refund
                    </Button>
                  )}
                </div>
              </Panel>
            ))}
          </div>
        )}

        {/* ---- Featured ---- */}
        {tab === 'featured' && (
          <div className="animate-in fade-in duration-300">
            <p className="text-sm text-zinc-500 font-medium mb-6">
              Pick and order the beats shown in the home page's featured section.
            </p>
            <div className="space-y-3 mb-8">
              {featured.map((id, index) => {
                const beat = MOCK_BEATS.find(b => b.id === id);
                if (!beat) return null;
                return (
                  <Panel key={id} className="p-4 flex items-center gap-4">
                    <span className="font-heading text-2xl text-zinc-700 w-8 text-center">{index + 1}</span>
                    <img src={beat.coverImage} alt={beat.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm truncate">{beat.title}</p>
                      <p className="text-xs text-zinc-500 font-medium">{beat.producer}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button onClick={() => moveFeatured(index, 'up')} disabled={index === 0} className="p-2 text-zinc-500 hover:text-white disabled:opacity-30 transition-colors"><ChevronUp size={16} /></button>
                      <button onClick={() => moveFeatured(index, 'down')} disabled={index === featured.length - 1} className="p-2 text-zinc-500 hover:text-white disabled:opacity-30 transition-colors"><ChevronDown size={16} /></button>
                      <button onClick={() => removeFeatured(id)} className="p-2 text-zinc-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </Panel>
                );
              })}
            </div>

            <h3 className="text-sm font-bold text-zinc-500 uppercase mb-4">Add to featured</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MOCK_BEATS.filter(b => !featured.includes(b.id) && (b.category || 'beats') === 'beats').map(beat => (
                <Panel key={beat.id} className="p-3 flex items-center gap-3">
                  <img src={beat.coverImage} alt={beat.title} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm truncate">{beat.title}</p>
                    <p className="text-xs text-zinc-500 font-medium">{beat.producer}</p>
                  </div>
                  <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setFeatured(prev => [...prev, beat.id])}>
                    <Star size={13} /> Feature
                  </Button>
                </Panel>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Admin;
