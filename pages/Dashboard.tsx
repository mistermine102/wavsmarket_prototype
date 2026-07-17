import React, { useState } from 'react';
import { ShoppingBag, DollarSign, Download, FileText, User as UserIcon, Clock, RotateCcw, CheckCircle2, Ban } from 'lucide-react';
import Panel from '../components/Panel';
import Button from '../components/Button';
import LicenseAgreementModal from '../components/LicenseAgreementModal';
import { MOCK_TRANSACTIONS } from '../constants';
import { Transaction } from '../types';
import { useAuth } from '../context/AuthContext';

const STATUS_BADGE: Record<Transaction['status'], { classes: string; icon: React.ElementType }> = {
  Completed: { classes: 'bg-green-500/10 text-green-500 border-green-500/20', icon: CheckCircle2 },
  Pending: { classes: 'bg-amber-500/10 text-amber-500 border-amber-500/20', icon: Clock },
  Refunded: { classes: 'bg-red-500/10 text-red-400 border-red-500/20', icon: RotateCcw }
};

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'purchases' | 'sales'>('purchases');
  const [viewingContract, setViewingContract] = useState<Transaction | null>(null);

  const purchases = MOCK_TRANSACTIONS.filter(t => t.type === 'purchase');
  const sales = MOCK_TRANSACTIONS.filter(t => t.type === 'sale');

  const totalSpent = purchases.filter(t => t.status === 'Completed').reduce((acc, curr) => acc + curr.price, 0);
  const totalEarnings = sales.filter(t => t.status === 'Completed').reduce((acc, curr) => acc + (curr.earnings || 0), 0);

  const renderTransactionList = (list: Transaction[]) => {
    if (list.length === 0) {
      return (
        <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
          <FileText className="mx-auto text-zinc-700 mb-4" size={48} />
          <p className="text-zinc-500 font-medium">No transactions found.</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {list.map((tx) => {
          const badge = STATUS_BADGE[tx.status];
          const BadgeIcon = badge.icon;
          return (
          <Panel key={tx.id} className="p-4 md:p-6 hover:border-zinc-700 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Beat Info — frozen at purchase time (spec §8 permanence rule) */}
              <div className="flex items-center gap-4 flex-1">
                <img src={tx.beatCover} alt={tx.beatTitle} className="w-16 h-16 rounded-lg object-cover shadow-lg" />
                <div>
                  <h3 className="text-lg font-heading text-white leading-tight mb-1">{tx.beatTitle}</h3>
                  <p className="text-sm text-zinc-500 flex items-center gap-1.5 font-medium">
                    <UserIcon size={14} className="text-zinc-600" />
                    {tx.type === 'purchase' ? `Prod. ${tx.partyName}` : `Buyer: ${tx.partyName}`}
                  </p>
                </div>
              </div>

              {/* Transaction Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 flex-grow items-center">
                <div>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Date</p>
                  <p className="text-sm text-zinc-300 font-medium">{tx.date}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">License</p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-500 border border-brand-500/20">
                    {tx.leaseType}
                  </span>
                </div>
                <div className="hidden md:block">
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Price</p>
                  <p className="text-sm text-white font-bold">{tx.price === 0 ? 'Free' : `$${tx.price.toFixed(2)}`}</p>
                  {tx.type === 'sale' && tx.status !== 'Refunded' && (
                    <p className="text-[10px] text-zinc-500 font-bold mt-0.5">
                      Fee: -${(tx.fee || 0).toFixed(2)} · <span className="text-green-500">Net: ${tx.earnings?.toFixed(2)}</span>
                    </p>
                  )}
                  {tx.type === 'sale' && tx.status === 'Refunded' && (
                    <p className="text-[10px] text-red-400 font-bold mt-0.5">Earnings reclaimed</p>
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Status</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-bold ${badge.classes}`}>
                    <BadgeIcon size={11} /> {tx.status}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="gap-2"
                  onClick={() => setViewingContract(tx)}
                >
                  <FileText size={14} /> Contract
                </Button>
                {tx.type === 'purchase' && tx.status === 'Completed' && (
                  <Button variant="primary" size="sm" className="gap-2">
                    <Download size={14} /> Download
                  </Button>
                )}
                {tx.type === 'purchase' && tx.status === 'Refunded' && (
                  <span
                    className="flex items-center gap-1.5 text-xs text-zinc-600 font-bold px-2"
                    title="This purchase was refunded: downloads are disabled and the license is void. The frozen record itself is never edited or deleted."
                  >
                    <Ban size={13} /> Downloads disabled
                  </span>
                )}
              </div>
            </div>
          </Panel>
        );})}
      </div>
    );
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with Stats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">My Dashboard</h1>
            <p className="text-zinc-500 font-medium text-lg">Manage your business activity and licenses.</p>
          </div>

          <div className="flex gap-4">
            <Panel className="p-4 flex items-center gap-4 bg-zinc-900/50 border-zinc-800 min-w-[180px]">
              <div className="w-10 h-10 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500">
                <ShoppingBag size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Total Spent</p>
                <p className="text-xl font-bold text-white">${totalSpent.toFixed(2)}</p>
              </div>
            </Panel>
            <Panel className="p-4 flex items-center gap-4 bg-zinc-900/50 border-zinc-800 min-w-[180px]">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <DollarSign size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Total Earnings</p>
                <p className="text-xl font-bold text-white">${totalEarnings.toFixed(2)}</p>
              </div>
            </Panel>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 border-b border-zinc-900">
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'purchases' ? 'text-brand-500 border-brand-500' : 'text-zinc-500 border-transparent hover:text-zinc-300'}`}
          >
            My Purchases
          </button>
          <button
            onClick={() => setActiveTab('sales')}
            className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'sales' ? 'text-brand-500 border-brand-500' : 'text-zinc-500 border-transparent hover:text-zinc-300'}`}
          >
            My Sales
          </button>
        </div>

        {/* Tab hint */}
        <p className="text-xs text-zinc-600 font-medium mb-6">
          {activeTab === 'purchases'
            ? 'Everything you bought, exactly as it was at purchase time. Later edits or delistings never affect your files, contracts, or downloads.'
            : 'Earnings sit in your Stripe balance for about 7 days after each sale, then pay out automatically — no withdrawal requests needed.'}
        </p>

        {/* Content */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          {activeTab === 'purchases' ? renderTransactionList(purchases) : renderTransactionList(sales)}
        </div>

        {viewingContract && (
          <LicenseAgreementModal
            contractId={viewingContract.id}
            beatTitle={viewingContract.beatTitle}
            producerName={viewingContract.type === 'purchase' ? viewingContract.partyName : (user?.name || 'You')}
            producerLegalName={viewingContract.type === 'purchase' ? viewingContract.partyLegalName : (user?.legalName || undefined)}
            producerEmail={viewingContract.type === 'purchase' ? undefined : user?.email}
            licenseeName={viewingContract.type === 'sale' ? viewingContract.partyName : (user?.name || 'You')}
            licenseeLegalName={viewingContract.type === 'sale' ? viewingContract.partyLegalName : (user?.legalName || undefined)}
            licenseeEmail={viewingContract.type === 'sale' ? undefined : user?.email}
            leaseType={viewingContract.leaseType}
            price={viewingContract.price}
            date={viewingContract.date}
            voided={viewingContract.status === 'Refunded'}
            refundDate={viewingContract.refundDate}
            onClose={() => setViewingContract(null)}
          />
        )}

      </div>
    </div>
  );
};

export default Dashboard;
