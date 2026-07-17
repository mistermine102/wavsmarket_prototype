import React, { useEffect, useState } from 'react';
import { X, Lock, Download, FileText, CheckCircle2, Loader2, AlertTriangle, Timer, BadgeInfo } from 'lucide-react';
import Panel from './Panel';
import Button from './Button';
import Input from './Input';
import LicenseAgreementModal from './LicenseAgreementModal';
import { Beat, LicenseTier } from '../types';
import { MOCK_TRANSACTIONS } from '../constants';
import { useAuth } from '../context/AuthContext';

interface CheckoutModalProps {
  beat: Beat;
  tier: LicenseTier;
  price: number;
  onClose: () => void;
}

// Placeholder sales-tax rate. In the real product the payment provider's tax
// engine computes the buyer's actual sales tax / VAT from their location
// (spec §8) — the platform collects it as marketplace facilitator and remits it.
const TAX_RATE = 0.0875;

// Exclusive checkout hold window (spec §7) — a tunable placeholder like the
// stream caps. While it runs, other visitors see "purchase in progress" on
// this tier; leases stay purchasable throughout.
const HOLD_SECONDS = 5 * 60;

// Direct checkout (spec §8): one item, paid immediately. Payment is processed
// by Stripe (simulated here); the platform never sees card numbers. On success
// the buyer instantly gets the files and the license agreement.
const CheckoutModal: React.FC<CheckoutModalProps> = ({ beat, tier, price, onClose }) => {
  const { user, setLegalName } = useAuth();
  const [stage, setStage] = useState<'summary' | 'processing' | 'success'>('summary');
  const [showAgreement, setShowAgreement] = useState(false);

  // Self-declared legal name — asked once at first checkout, prefilled afterwards (spec §7).
  const [legalNameDraft, setLegalNameDraft] = useState(user?.legalName || '');
  // Digital-goods withdrawal waiver — without it "sales are final" would be void for consumer buyers (spec §8).
  const [waiverAccepted, setWaiverAccepted] = useState(false);

  // Exclusive tier hold countdown (spec §7).
  const [holdRemaining, setHoldRemaining] = useState(HOLD_SECONDS);
  useEffect(() => {
    if (tier.id !== 'exclusive' || stage !== 'summary') return;
    const t = setInterval(() => setHoldRemaining(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [tier.id, stage]);
  const holdMin = Math.floor(holdRemaining / 60);
  const holdSec = String(holdRemaining % 60).padStart(2, '0');

  // Licenses the buyer already holds for this beat — buying again is normal,
  // licenses stack, but nobody should buy a duplicate by accident (spec §7).
  const alreadyOwned = MOCK_TRANSACTIONS.filter(
    t => t.type === 'purchase' && t.beatId === beat.id && t.status !== 'Refunded' && t.leaseType !== 'Free'
  );

  const tax = price * TAX_RATE;
  const total = price + tax;

  const contractId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

  const canPay = waiverAccepted && legalNameDraft.trim().length > 0 && (tier.id !== 'exclusive' || holdRemaining > 0);

  const handlePay = () => {
    setLegalName(legalNameDraft.trim()); // saves to Settings; editing it later never rewrites this contract
    setStage('processing');
    setTimeout(() => setStage('success'), 1800);
  };

  const downloads: string[] = [];
  if (tier.id === 'basic') downloads.push(`${beat.title}.mp3`);
  else {
    downloads.push(`${beat.title}.wav`, `${beat.title}.mp3`);
    if (tier.id === 'unlimited' || tier.id === 'exclusive') downloads.push(`${beat.title}_stems.zip`);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={stage === 'processing' ? undefined : onClose}></div>
      <Panel className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-zinc-950 border-zinc-800 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
          <h2 className="text-2xl font-heading text-white">
            {stage === 'success' ? 'Purchase Complete' : 'Checkout'}
          </h2>
          {stage !== 'processing' && (
            <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
              <X size={24} />
            </button>
          )}
        </div>

        {stage === 'summary' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-4">
              <img src={beat.coverImage} alt={beat.title} className="w-16 h-16 rounded-lg object-cover shadow-lg" />
              <div className="min-w-0">
                <h3 className="text-lg font-heading text-white leading-tight">{beat.title}</h3>
                <p className="text-sm text-zinc-500 font-medium">Prod. {beat.producer}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">{tier.name}</p>
                <p className="text-2xl font-bold text-brand-500">${price.toFixed(2)}</p>
              </div>
            </div>

            {tier.id === 'exclusive' && (
              <div className="flex items-center justify-between p-3 bg-brand-500/5 border border-brand-500/20 rounded-lg">
                <span className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                  <Timer size={16} className="text-brand-500" />
                  Exclusive tier held for you
                </span>
                <span className={`font-mono font-bold ${holdRemaining < 60 ? 'text-red-400' : 'text-white'}`}>
                  {holdRemaining > 0 ? `${holdMin}:${holdSec}` : 'Hold lapsed'}
                </span>
              </div>
            )}
            {tier.id === 'exclusive' && holdRemaining === 0 && (
              <div className="flex items-start gap-3 p-4 bg-red-950/20 border border-red-900/40 rounded-lg text-sm text-red-300/80 font-medium">
                <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <span>
                  Your hold on the Exclusive tier lapsed — that costs nothing. Close this window and start
                  checkout again if the beat is still available.
                </span>
              </div>
            )}
            {tier.id === 'exclusive' && holdRemaining > 0 && (
              <p className="text-xs text-zinc-600 font-medium">
                While your hold is active, other visitors see "purchase in progress" on this tier.
                Leases stay purchasable throughout. If the hold lapses or payment fails, it simply releases.
              </p>
            )}

            {alreadyOwned.length > 0 && (
              <div className="flex items-start gap-3 p-4 bg-blue-950/20 border border-blue-900/40 rounded-lg text-sm text-blue-200/80 font-medium">
                <BadgeInfo size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <span>
                  You already own a <span className="font-bold text-blue-300">{alreadyOwned[0].leaseType}</span> for
                  this beat. Licenses stack rather than replace — your earlier purchase stays frozen forever, and
                  you operate under the most permissive license you hold. Nothing stops you buying again.
                </span>
              </div>
            )}

            <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-4 space-y-2">
              {tier.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-zinc-400 font-medium">
                  <CheckCircle2 size={14} className="text-brand-500 flex-shrink-0" /> {f}
                </div>
              ))}
            </div>

            {tier.id === 'exclusive' && (
              <div className="flex items-start gap-3 p-4 bg-amber-950/20 border border-amber-900/40 rounded-lg text-sm text-amber-200/80 font-medium">
                <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span>
                  Buying the Exclusive license immediately and permanently delists this beat.
                  Your ownership is subject to any leases sold before this purchase — the contract states this explicitly.
                </span>
              </div>
            )}

            {/* Legal name — collected once, appears on the license agreement (spec §7) */}
            <div>
              <Input
                label="Your legal name (person or company)"
                type="text"
                required
                value={legalNameDraft}
                onChange={(e) => setLegalNameDraft(e.target.value)}
                placeholder="e.g. Jane Doe or Doe Music LLC"
                fullWidth
              />
              <p className="text-[11px] text-zinc-600 font-medium mt-1.5">
                This name will appear on the license agreement, next to your nickname and account email.
                It's saved for future checkouts and never shown publicly. WavsMarket does not verify it —
                a license chiefly protects its holder, so misstating your own name mostly weakens your own document.
              </p>
            </div>

            {/* Itemized total — prices are tax-exclusive; tax rides on top (spec §8) */}
            <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-4 space-y-2 text-sm font-medium">
              <div className="flex justify-between text-zinc-400">
                <span>{tier.name} — listed price</span>
                <span className="text-white">${price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Sales tax (est. — computed from your location)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-800 text-white font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-zinc-600 pt-1">
                Tax is collected by WavsMarket as marketplace facilitator and remitted to the tax authorities.
                It never touches the producer's share.
              </p>
            </div>

            {/* Digital-goods withdrawal waiver (spec §8) */}
            <label className="flex items-start gap-3 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={waiverAccepted}
                onChange={(e) => setWaiverAccepted(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-zinc-700 bg-zinc-900 text-brand-500 focus:ring-brand-500 focus:ring-offset-zinc-950 flex-shrink-0"
              />
              <span className="text-xs text-zinc-400 font-medium">
                I consent to <span className="text-white font-bold">immediate delivery</span> of my files and
                acknowledge that this waives my statutory right of withdrawal (including the EU 14-day right).
                Digital goods sales are final unless an administrator rules otherwise.
              </span>
            </label>

            <Button fullWidth size="lg" onClick={handlePay} disabled={!canPay} className="gap-2">
              <Lock size={16} /> Pay ${total.toFixed(2)} with Stripe
            </Button>
            <p className="text-center text-xs text-zinc-600 font-medium">
              Payments are processed securely by Stripe. WavsMarket never sees your card number. All sales in USD.
            </p>
          </div>
        )}

        {stage === 'processing' && (
          <div className="p-12 text-center">
            <Loader2 size={48} className="text-brand-500 mx-auto mb-6 animate-spin" />
            <h3 className="text-xl font-heading text-white mb-2">Processing payment…</h3>
            <p className="text-zinc-500 text-sm font-medium">Contacting Stripe. Do not close this window.</p>
          </div>
        )}

        {stage === 'success' && (
          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500">
                <CheckCircle2 size={32} />
              </div>
              <p className="text-zinc-400 text-sm font-medium">
                You now own a <span className="text-white font-bold">{tier.name}</span> for
                <span className="text-white font-bold"> "{beat.title}"</span>.
                A confirmation email is on its way. Your files and contract are frozen at this
                moment and will stay available in your dashboard forever.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Your files</p>
              {downloads.map(file => (
                <div key={file} className="flex items-center justify-between p-3 bg-zinc-900/60 border border-zinc-800 rounded-lg">
                  <span className="text-sm text-white font-medium truncate">{file}</span>
                  <Button size="sm" variant="secondary" className="gap-2 flex-shrink-0">
                    <Download size={14} /> Download
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button fullWidth variant="outline" className="gap-2" onClick={() => setShowAgreement(true)}>
                <FileText size={16} /> View License
              </Button>
              <Button fullWidth onClick={onClose}>Done</Button>
            </div>
          </div>
        )}
      </Panel>

      {showAgreement && (
        <LicenseAgreementModal
          contractId={contractId}
          beatTitle={beat.title}
          producerName={beat.producer}
          licenseeName={user?.name || 'You'}
          licenseeLegalName={legalNameDraft.trim() || user?.legalName || undefined}
          licenseeEmail={user?.email}
          leaseType={tier.name as any}
          price={price}
          date={today}
          onClose={() => setShowAgreement(false)}
        />
      )}
    </div>
  );
};

export default CheckoutModal;
