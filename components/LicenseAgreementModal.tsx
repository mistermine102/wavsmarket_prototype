import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import Panel from './Panel';
import Button from './Button';
import { LICENSE_TIERS, FREE_LICENSE_TERMS } from '../constants';
import { LicenseType } from '../types';

interface LicenseAgreementModalProps {
  contractId: string;
  beatTitle: string;
  producerName: string;
  producerLegalName?: string;
  producerEmail?: string;
  licenseeName: string;
  licenseeLegalName?: string;
  licenseeEmail?: string;
  leaseType: LicenseType;
  price: number;
  date: string;
  voided?: boolean;
  refundDate?: string;
  onClose: () => void;
}

// Every paid purchase generates a written agreement the buyer can reopen
// forever (spec §7). Each party is identified three ways: self-declared legal
// name, platform nickname, and account email. The Free License is different —
// a standing public grant from the producer to anyone who downloads, with no
// parties filled in on either side.
const LicenseAgreementModal: React.FC<LicenseAgreementModalProps> = ({
  contractId, beatTitle,
  producerName, producerLegalName, producerEmail,
  licenseeName, licenseeLegalName, licenseeEmail,
  leaseType, price, date, voided, refundDate, onClose
}) => {
  const tier = LICENSE_TIERS.find(t => t.name === leaseType || (leaseType === 'Exclusive' && t.id === 'exclusive'));
  const isFree = leaseType === 'Free';
  const isExclusive = leaseType === 'Exclusive';

  const partyBlock = (role: string, legal: string | undefined, nickname: string, email: string | undefined) => (
    <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-800">
      <p className="text-[10px] font-bold text-zinc-600 uppercase mb-2">{role}</p>
      <p className="text-white font-bold">{legal || '(legal name as declared at purchase)'}</p>
      <p className="text-xs text-zinc-500 mt-1">Nickname: <span className="text-zinc-300">{nickname}</span></p>
      <p className="text-xs text-zinc-500">Email: <span className="text-zinc-300">{email || 'on file with the platform'}</span></p>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <Panel className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col bg-zinc-950 border-zinc-800 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
          <h2 className="text-2xl font-heading text-white">
            {isFree ? 'Free License — Download Record' : 'Music License Agreement'}
          </h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-8 space-y-6 text-zinc-400 text-sm leading-relaxed font-medium">
          <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-800 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">{isFree ? 'Download Record' : 'Contract ID'}</p>
              <p className="text-white font-bold">{contractId}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Status</p>
              {voided ? (
                <p className="text-red-500 font-bold flex items-center gap-1.5">
                  <X size={14} /> VOID{refundDate ? ` — refunded ${refundDate}` : ' (refunded)'}
                </p>
              ) : (
                <p className="text-green-500 font-bold flex items-center gap-1.5"><CheckCircle2 size={14} /> Valid</p>
              )}
            </div>
          </div>

          {isFree ? (
            <>
              <p>
                The Free License is a <span className="text-white font-bold">standing public grant</span>, not a
                bilateral contract: by publishing <span className="text-white font-bold">"{beatTitle}"</span> as a
                free download, the producer <span className="text-white font-bold">{producerName}</span> grants
                anyone who downloads it the fixed terms below. No legal names are involved on either side —
                credit is owed to the producer's nickname, and this download record (the beat, the date, and the
                license text as it stood on <span className="text-white">{date}</span>) is your proof of lawful
                download, kept in your account forever.
              </p>

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">Free License Terms</h4>
              <ul className="list-disc pl-5 space-y-1">
                {FREE_LICENSE_TERMS.map(t => <li key={t}>{t}</li>)}
              </ul>
            </>
          ) : (
            <>
              {/* Parties — each identified three ways (spec §7): legal name, nickname, email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {partyBlock('Producer (Licensor)', producerLegalName, producerName, producerEmail)}
                {partyBlock('Licensee', licenseeLegalName, licenseeName, licenseeEmail)}
              </div>
              <p className="text-[11px] text-zinc-600">
                Legal names are self-declared and frozen into this contract at the moment of purchase —
                editing the name in Settings later never rewrites this agreement.
              </p>

              <p>
                This License Agreement is made and entered into on <span className="text-white">{date}</span> by
                and between the Producer and the Licensee identified above, for
                the price of <span className="text-white font-bold">${price.toFixed(2)} (USD)</span>, tax handled separately at checkout.
              </p>

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">1. Grant of License</h4>
              <p>
                Subject to the terms and conditions of this Agreement, Producer hereby grants Licensee
                a {isExclusive ? 'fully exclusive' : 'non-exclusive'} right to use the master recording
                titled <span className="text-white font-bold">"{beatTitle}"</span>
                {isExclusive && ', subject to any non-exclusive leases sold before this purchase — "before" meaning recorded earlier in the platform\'s transaction record'}.
              </p>

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">2. License Tier: {leaseType}</h4>
              {tier ? (
                <ul className="list-disc pl-5 space-y-1">
                  <li>Deliverables: <span className="text-white">{tier.deliverables}</span></li>
                  <li>Streams allowed: <span className="text-white">{tier.streams}</span> — counted across all streaming services combined; streams beyond the cap are unlicensed use</li>
                  <li>Rights: <span className="text-white">{tier.rights}</span></li>
                </ul>
              ) : null}

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">3. Term</h4>
              <p>
                This license is <span className="text-white font-bold">perpetual</span> — it does not expire with
                time. {isExclusive
                  ? 'The exclusive rights last forever.'
                  : 'A lease is bounded by its stream cap, not a calendar.'} The only thing that ends it is an
                admin-issued refund voiding it.
              </p>

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">4. Ownership</h4>
              <p>
                The Producer remains the author of the original Master Recording.
                {isExclusive
                  ? ' This agreement transfers the agreed exclusive rights to the Licensee; the beat is permanently delisted from the marketplace for as long as this license is valid.'
                  : ' This license grants usage rights only and does not constitute a sale or transfer of the copyright.'}
              </p>

              <h4 className="text-white font-bold uppercase text-xs tracking-widest mt-4">5. Permanence</h4>
              <p>
                The Licensee's copy of the files, artwork, and this agreement is frozen at the moment of
                purchase and cannot be altered by any later action of the Producer or the platform.
                Only an explicit admin-issued refund voids this license — and even then this document remains
                viewable, stamped VOID with the refund date.
              </p>
            </>
          )}

          <div className="pt-8 border-t border-zinc-900 text-[10px] text-zinc-600 italic">
            * This is a simulated legal document for demonstration purposes only.
          </div>
        </div>
        <div className="p-6 border-t border-zinc-900 bg-zinc-900/30 flex justify-end gap-3">
          <Button variant="outline" size="sm" onClick={() => window.print()}>Print / Export PDF</Button>
          <Button size="sm" onClick={onClose}>Close Agreement</Button>
        </div>
      </Panel>
    </div>
  );
};

export default LicenseAgreementModal;
