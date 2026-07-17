import React, { useState } from 'react';
import { X, Flag, CheckCircle2 } from 'lucide-react';
import Panel from './Panel';
import Button from './Button';
import Select from './Select';
import { ReportCategory } from '../types';

const CATEGORIES: ReportCategory[] = ['Stolen content', 'Offensive content', 'Spam', 'Scam', 'Other'];

interface ReportModalProps {
  /** What is being reported, e.g. 'beat "Nightfall"' or 'comment by user_x' */
  targetLabel: string;
  onClose: () => void;
}

// Report flow (spec §10): category + optional explanation → admin reports queue.
const ReportModal: React.FC<ReportModalProps> = ({ targetLabel, onClose }) => {
  const [category, setCategory] = useState<ReportCategory>('Stolen content');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <Panel className="relative w-full max-w-md bg-zinc-950 border-zinc-800 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
          <h2 className="text-2xl font-heading text-white flex items-center gap-2">
            <Flag size={20} className="text-brand-500" /> Report
          </h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-xl font-heading text-white mb-2">Report submitted</h3>
            <p className="text-zinc-400 text-sm mb-6">
              Our team will review the {targetLabel} and you'll be notified of the outcome.
            </p>
            <Button fullWidth onClick={onClose}>Done</Button>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            <p className="text-sm text-zinc-400">
              You are reporting the <span className="text-white font-bold">{targetLabel}</span>.
              Reports go straight to our moderation team.
            </p>
            <Select
              label="Category"
              fullWidth
              value={category}
              onChange={(e) => setCategory(e.target.value as ReportCategory)}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </Select>
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Explanation (optional)</label>
              <textarea
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600 min-h-[100px]"
                placeholder="Tell us what's wrong..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={onClose}>Cancel</Button>
              <Button onClick={() => setSubmitted(true)}>Submit Report</Button>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
};

export default ReportModal;
