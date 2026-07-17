import React, { useState } from 'react';
import {
  User, MapPin, Check, CreditCard, Trash2, Camera,
  ExternalLink, Plus, ChevronUp, ChevronDown, X,
  AlertTriangle, ShieldCheck, FileSignature, Archive
} from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Panel from '../components/Panel';
import Select from '../components/Select';
import SectionHeading from '../components/SectionHeading';
import { useAuth } from '../context/AuthContext';
import { SocialLink } from '../types';

const PLATFORMS = [
  'Instagram',
  'Twitter',
  'YouTube',
  'BeatStars',
  'SoundCloud',
  'Facebook',
  'TikTok',
  'Website'
];

// Notification triggers per spec §10 — separately togglable for in-app and email.
const NOTIFICATION_TYPES = [
  { key: 'reviewOutcome', label: 'Review outcome', desc: 'Your upload was approved or rejected (with reason).' },
  { key: 'beatSold', label: 'Beat sold', desc: 'One of your beats sold — includes the tier and your earnings.' },
  { key: 'purchase', label: 'Purchase confirmation', desc: 'Confirmation and file delivery for beats you buy.' },
  { key: 'liked', label: 'Likes', desc: 'Someone liked your beat.' },
  { key: 'commented', label: 'Comments', desc: 'Someone commented on your beat.' },
  { key: 'followed', label: 'New followers', desc: 'Someone followed you.' },
  { key: 'newFromFollowed', label: 'New beats from producers you follow', desc: 'A producer you follow published a new beat.' },
  { key: 'reportResolved', label: 'Report outcomes', desc: 'A report you filed was resolved.' },
  { key: 'refund', label: 'Refunds', desc: 'A refund was issued on one of your transactions.' }
];

const Toggle: React.FC<{ on: boolean; onClick: () => void }> = ({ on, onClick }) => (
  <button
    onClick={onClick}
    className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none flex-shrink-0 ${on ? 'bg-brand-500' : 'bg-zinc-700'}`}
  >
    <span
      className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow transition-transform duration-200 ease-in-out ${on ? 'translate-x-5' : 'translate-x-0'}`}
    />
  </button>
);

const Settings: React.FC = () => {
  const { user, logout, setLegalName } = useAuth();

  // --- Profile State ---
  const [profile, setProfile] = useState({
    displayName: user?.name || 'Producer',
    location: 'Los Angeles, CA',
    bio: 'Music producer making hits.',
  });

  // --- Legal name (spec §12) — used only to fill in license agreements ---
  const [legalNameDraft, setLegalNameDraft] = useState(user?.legalName || '');
  const [legalNameSaved, setLegalNameSaved] = useState(false);

  // --- Dynamic Socials State ---
  const [socials, setSocials] = useState<SocialLink[]>([
    { id: '1', platform: 'Instagram', value: 'producer_gram' },
    { id: '2', platform: 'Twitter', value: 'producer_tweets' },
    { id: '3', platform: 'YouTube', value: 'ProducerTV' },
  ]);

  // --- Notification State: per-type toggles for in-app and email ---
  const [notifPrefs, setNotifPrefs] = useState<Record<string, { inApp: boolean; email: boolean }>>(
    Object.fromEntries(NOTIFICATION_TYPES.map(n => [n.key, { inApp: true, email: n.key === 'liked' || n.key === 'followed' ? false : true }]))
  );

  const toggleNotif = (key: string, channel: 'inApp' | 'email') => {
    setNotifPrefs(prev => ({ ...prev, [key]: { ...prev[key], [channel]: !prev[key][channel] } }));
  };

  // --- Payment State (Mock) ---
  const [isStripeConnected, setIsStripeConnected] = useState(false);

  // --- Delete Account State ---
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  // Prototype flag: pretend the user has earnings inside the payout delay window
  const hasOpenObligations = isStripeConnected;

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleStripeConnect = () => {
    setTimeout(() => {
      setIsStripeConnected(true);
    }, 1000);
  };

  // --- Social Link Actions ---
  const addSocial = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setSocials([...socials, { id: newId, platform: 'Instagram', value: '' }]);
  };

  const removeSocial = (id: string) => {
    setSocials(socials.filter(s => s.id !== id));
  };

  const updateSocial = (id: string, field: 'platform' | 'value', val: string) => {
    setSocials(socials.map(s => s.id === id ? { ...s, [field]: val } : s));
  };

  const moveSocial = (index: number, direction: 'up' | 'down') => {
    const newSocials = [...socials];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < newSocials.length) {
      [newSocials[index], newSocials[targetIndex]] = [newSocials[targetIndex], newSocials[index]];
      setSocials(newSocials);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-heading font-bold text-white mb-8">Settings</h1>

        <div className="space-y-12">

          {/* 1. Profile Information */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionHeading title="Profile Information" subtitle="Manage your public profile details." />
            <Panel className="p-6 md:p-8 space-y-8">

              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-zinc-700 overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/${user?.email || 'default'}/200/200`}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera size={24} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Profile Image</h3>
                  <p className="text-zinc-500 text-sm mb-3">Recommended 400x400px. JPG or PNG.</p>
                  <Button size="sm" variant="secondary">Upload New</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Display Name"
                  icon={User}
                  value={profile.displayName}
                  onChange={(e) => handleProfileChange('displayName', e.target.value)}
                />
                <Input
                  label="Location"
                  icon={MapPin}
                  value={profile.location}
                  onChange={(e) => handleProfileChange('location', e.target.value)}
                />
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Bio / About</label>
                  <textarea
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600 min-h-[100px]"
                    value={profile.bio}
                    onChange={(e) => handleProfileChange('bio', e.target.value)}
                  />
                </div>
              </div>

              {/* Dynamic Social Connections */}
              <div className="border-t border-zinc-800 pt-6">
                <div className="flex items-center justify-between mb-6">
                   <h4 className="text-white font-bold">Social Connections</h4>
                   <Button size="sm" variant="outline" className="gap-2" onClick={addSocial}>
                      <Plus size={16} /> Add Link
                   </Button>
                </div>

                <div className="space-y-4">
                  {socials.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-zinc-800 rounded-lg text-zinc-500 text-sm font-medium">
                        No social links added yet.
                    </div>
                  ) : (
                    socials.map((social, index) => (
                      <div key={social.id} className="flex flex-col md:flex-row items-end md:items-center gap-4 group">
                         <div className="hidden md:flex flex-col gap-1 text-zinc-600">
                            <button
                              onClick={() => moveSocial(index, 'up')}
                              disabled={index === 0}
                              className="hover:text-zinc-300 disabled:opacity-30"
                            >
                               <ChevronUp size={16} />
                            </button>
                            <button
                              onClick={() => moveSocial(index, 'down')}
                              disabled={index === socials.length - 1}
                              className="hover:text-zinc-300 disabled:opacity-30"
                            >
                               <ChevronDown size={16} />
                            </button>
                         </div>

                         <div className="w-full md:w-48">
                            <Select
                              value={social.platform}
                              onChange={(e) => updateSocial(social.id, 'platform', e.target.value)}
                            >
                              {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                            </Select>
                         </div>
                         <div className="flex-grow w-full">
                            <Input
                              placeholder="Link or Handle"
                              value={social.value}
                              onChange={(e) => updateSocial(social.id, 'value', e.target.value)}
                              fullWidth
                            />
                         </div>
                         <button
                            onClick={() => removeSocial(social.id)}
                            className="p-3 text-zinc-600 hover:text-red-500 transition-colors md:opacity-0 group-hover:opacity-100"
                         >
                            <Trash2 size={18} />
                         </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button size="md">Save Changes</Button>
              </div>
            </Panel>
          </section>

          {/* 2. Legal name — fills in license agreements, never shown publicly (spec §12) */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
            <SectionHeading title="Legal Name" subtitle="Used only to fill in license agreements — never shown publicly." />
            <Panel className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                <div className="flex-grow">
                  <Input
                    label="Legal name (a person's full name or a company name)"
                    icon={FileSignature}
                    value={legalNameDraft}
                    onChange={(e) => { setLegalNameDraft(e.target.value); setLegalNameSaved(false); }}
                    placeholder="e.g. Jane Doe or Doe Music LLC"
                    fullWidth
                  />
                </div>
                <Button
                  size="md"
                  disabled={!legalNameDraft.trim() || legalNameSaved}
                  onClick={() => { setLegalName(legalNameDraft.trim()); setLegalNameSaved(true); }}
                  className="flex-shrink-0"
                >
                  {legalNameSaved ? 'Saved' : 'Save'}
                </Button>
              </div>
              <p className="text-xs text-zinc-500 font-medium mt-3 leading-relaxed">
                This name will appear on every license agreement you're a party to — as a buyer, and on every
                agreement your beats generate once you offer paid licenses (it's required before selling through
                WavsMarket). It is never displayed anywhere public. Editing it later never changes past
                agreements: the name as declared at purchase time stays frozen in each contract.
              </p>
            </Panel>
          </section>

          {/* 3. Notifications — per type, separately for in-app and email */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
             <SectionHeading title="Notifications" subtitle="Choose what updates you receive, in-app and by email." />
             <Panel>
                <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-600 uppercase tracking-widest">Notification type</span>
                  <div className="flex gap-6">
                    <span className="text-xs font-bold text-zinc-600 uppercase tracking-widest w-12 text-center">In-app</span>
                    <span className="text-xs font-bold text-zinc-600 uppercase tracking-widest w-12 text-center">Email</span>
                  </div>
                </div>
                <div className="divide-y divide-zinc-800">
                {NOTIFICATION_TYPES.map((item) => (
                  <div key={item.key} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-zinc-900/50 transition-colors">
                    <div className="min-w-0">
                      <h4 className="text-white font-bold text-sm">{item.label}</h4>
                      <p className="text-zinc-500 text-xs">{item.desc}</p>
                    </div>
                    <div className="flex gap-6 flex-shrink-0">
                      <div className="w-12 flex justify-center">
                        <Toggle on={notifPrefs[item.key].inApp} onClick={() => toggleNotif(item.key, 'inApp')} />
                      </div>
                      <div className="w-12 flex justify-center">
                        <Toggle on={notifPrefs[item.key].email} onClick={() => toggleNotif(item.key, 'email')} />
                      </div>
                    </div>
                  </div>
                ))}
                </div>
             </Panel>
          </section>

          {/* 3. Payments (Stripe) */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <SectionHeading title="Payments & Payouts" subtitle="Manage your earnings and payout methods." />
            <Panel className={`p-8 border-l-4 ${isStripeConnected ? 'border-l-green-500' : 'border-l-brand-500'}`}>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                 <div>
                    <h3 className="text-2xl font-heading text-white mb-2 flex items-center gap-2">
                       {isStripeConnected ? 'Stripe Connected' : 'Connect Stripe'}
                       {isStripeConnected && <Check size={24} className="text-green-500" />}
                    </h3>
                    <p className="text-zinc-400 max-w-lg mb-4">
                      {isStripeConnected
                        ? 'Your account is connected. Each sale\'s earnings sit in your balance for about 7 days, then pay out automatically — no withdrawal requests, no button to press.'
                        : 'Connect a payout account to sell paid beats through WavsMarket. One-time onboarding that also handles identity and banking details. Free and externally sold beats don\'t require it.'}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 uppercase font-bold tracking-wider">
                       <CreditCard size={14} />
                       <span>Secure Payments via Stripe Connect</span>
                    </div>
                 </div>

                 <div className="flex-shrink-0">
                    {isStripeConnected ? (
                      <Button variant="outline" className="gap-2">
                        View Dashboard <ExternalLink size={16} />
                      </Button>
                    ) : (
                      <Button onClick={handleStripeConnect} className="bg-[#635BFF] hover:bg-[#534be0] border-transparent text-white gap-2 shadow-[#635BFF]/20">
                         Connect Stripe
                      </Button>
                    )}
                 </div>
              </div>
            </Panel>
          </section>

          {/* 4. Danger Zone */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
             <h2 className="text-xl font-heading text-red-500 mb-4">Danger Zone</h2>
             <div className="border border-red-900/50 bg-red-950/10 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                   <h4 className="text-white font-bold">Delete Account</h4>
                   <p className="text-red-300/70 text-sm">
                     Once you delete your account, there is no going back. Please be certain.
                   </p>
                </div>
                <Button
                  variant="secondary"
                  className="border-red-900/50 text-red-400 hover:bg-red-950/30 hover:border-red-500 hover:text-red-300 whitespace-nowrap"
                  onClick={() => setShowDeleteModal(true)}
                >
                   <Trash2 size={16} className="mr-2" />
                   Delete Account
                </Button>
             </div>
          </section>

        </div>
      </div>

      {/* Delete account confirmation — consequences per spec §1 */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowDeleteModal(false)}></div>
          <Panel className="relative w-full max-w-lg bg-zinc-950 border-red-900/50 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
              <h2 className="text-2xl font-heading text-white flex items-center gap-2">
                <AlertTriangle size={22} className="text-red-500" /> Delete your account?
              </h2>
              <button onClick={() => setShowDeleteModal(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-sm text-zinc-400 font-medium">Deletion is <span className="text-red-400 font-bold">permanent</span>. Before you confirm, understand what happens:</p>
              <ul className="space-y-3 text-sm text-zinc-400 font-medium">
                <li className="flex items-start gap-3">
                  <X size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  Your published beats are removed from the marketplace.
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                  Anything you <span className="text-white font-bold">sold</span> remains with the buyers — they permanently keep their files and license agreements.
                </li>
                <li className="flex items-start gap-3">
                  <X size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  Anything you <span className="text-white font-bold">bought</span> becomes inaccessible to you once the account is gone.
                </li>
                <li className="flex items-start gap-3">
                  <X size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  Your social traces disappear completely: comments are deleted outright, likes are removed
                  (and counts decrement), and follows dissolve in both directions.
                </li>
                <li className="flex items-start gap-3">
                  <Archive size={16} className="text-zinc-500 flex-shrink-0 mt-0.5" />
                  The platform <span className="text-white font-bold">retains</span> transaction records, issued
                  license agreements, moderation history, and payout-onboarding identifiers — it is legally obliged
                  to keep the deal records. They stay visible to administrators and to the other party of each deal,
                  never publicly. Deleting is not a cleaner way out than a ban.
                </li>
              </ul>

              {hasOpenObligations ? (
                <div className="flex items-start gap-3 p-4 bg-amber-950/20 border border-amber-900/40 rounded-lg text-sm text-amber-200/80 font-medium">
                  <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="font-bold text-amber-400">Deletion is currently blocked:</span> you have earnings still inside
                    the 7-day payout window. Once all payments, reports, and payouts settle, deletion can proceed.
                  </span>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Type DELETE to confirm</label>
                  <input
                    type="text"
                    value={deleteConfirmText}
                    onChange={(e) => setDeleteConfirmText(e.target.value)}
                    placeholder="DELETE"
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500 transition-colors font-medium text-sm placeholder-zinc-700"
                  />
                </div>
              )}

              <div className="flex gap-3 justify-end pt-2">
                <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                <Button
                  disabled={hasOpenObligations || deleteConfirmText !== 'DELETE'}
                  className="bg-red-600 hover:bg-red-700 border-transparent"
                  onClick={() => { logout(); window.location.hash = '/'; }}
                >
                  Permanently Delete
                </Button>
              </div>
            </div>
          </Panel>
        </div>
      )}
    </div>
  );
};

export default Settings;
