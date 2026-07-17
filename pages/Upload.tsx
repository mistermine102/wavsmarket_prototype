import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FileAudio, Image as ImageIcon, DollarSign, Globe, Lock, Download,
  Trash2, FileArchive, AlertTriangle, Clock, CheckCircle2, CreditCard, FileSignature
} from 'lucide-react';
import Panel from '../components/Panel';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { Mood, TierId } from '../types';
import { KEYS, GENRES, LICENSE_TIERS } from '../constants';

const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Input refs for file uploads
  const audioInputRef = useRef<HTMLInputElement>(null);
  const taggedInputRef = useRef<HTMLInputElement>(null);
  const stemsInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // --- Step 1 State ---
  const [hasTaggedFile, setHasTaggedFile] = useState(false);
  const [hasStemsFile, setHasStemsFile] = useState(false);
  const [files, setFiles] = useState<{
    audio: File | null;
    tagged: File | null;
    stems: File | null;
    cover: File | null;
  }>({ audio: null, tagged: null, stems: null, cover: null });

  // --- Step 2 State ---
  const [details, setDetails] = useState({
    title: '',
    bpm: '',
    key: '',
    genre: '',
    mood: '',
    instruments: '',
    tags: '',
    description: ''
  });

  // --- Step 3 State ---
  const [pricingType, setPricingType] = useState<'free' | 'paid' | null>(null);
  const [sellMethod, setSellMethod] = useState<'platform' | 'external' | null>(null);

  interface LicenseState {
    active: boolean;
    price: string;
  }

  const defaultPrices: Record<TierId, string> = {
    basic: '29.99',
    premium: '59.99',
    unlimited: '129.99',
    exclusive: '499.99'
  };

  const [licenses, setLicenses] = useState<Record<TierId, LicenseState>>({
    basic: { active: false, price: defaultPrices.basic },
    premium: { active: false, price: defaultPrices.premium },
    unlimited: { active: false, price: defaultPrices.unlimited },
    exclusive: { active: false, price: defaultPrices.exclusive }
  });

  const hasStems = !!files.stems;

  const handleLicenseToggle = (tierId: TierId) => {
    const tier = LICENSE_TIERS.find(t => t.id === tierId)!;
    if (tier.requiresStems && !hasStems) return; // gated until a stems archive is uploaded
    setLicenses(prev => ({
      ...prev,
      [tierId]: { ...prev[tierId], active: !prev[tierId].active }
    }));
  };

  const handleLicensePriceChange = (tierId: TierId, value: string) => {
    setLicenses(prev => ({
      ...prev,
      [tierId]: { ...prev[tierId], price: value }
    }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else setSubmitted(true); // enters the review queue — nothing goes public unreviewed
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const fileDropZone = (
    label: string,
    hint: string,
    file: File | null,
    inputRef: React.RefObject<HTMLInputElement>,
    accept: string,
    onSet: (f: File | null) => void,
    icon: React.ReactNode
  ) => (
    <div>
      <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">{label}</label>
      {file ? (
        <div className="flex items-center justify-between p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-3 bg-brand-500/10 text-brand-400 rounded-xl">
              {icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{file.name}</p>
              <p className="text-xs text-zinc-500">{formatFileSize(file.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSet(null)}
            className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800/50 rounded-lg transition-all cursor-pointer"
            title="Remove file"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              onSet(e.dataTransfer.files[0]);
            }
          }}
          className="border-2 border-dashed border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-zinc-600 transition-colors bg-zinc-900/30 cursor-pointer"
        >
          <div className="text-zinc-600 mb-4">{icon}</div>
          <p className="text-zinc-300 font-medium mb-2">Drag and drop or click to upload</p>
          <p className="text-xs text-zinc-500">{hint}</p>
          <input
            type="file"
            ref={inputRef}
            accept={accept}
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                onSet(e.target.files[0]);
              }
            }}
            className="hidden"
          />
        </div>
      )}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <SectionHeading title="Upload Files" subtitle="Upload your beat's audio files and cover art" />

      <div className="space-y-6">
        {/* Main Audio — WAV only; the platform auto-generates the MP3 */}
        {fileDropZone(
          'Main Audio File (WAV only)',
          'WAV only, max 200 MB. We automatically generate the MP3 version for you.',
          files.audio,
          audioInputRef,
          '.wav,audio/wav',
          (f) => setFiles(prev => ({ ...prev, audio: f })),
          <FileAudio size={40} />
        )}

        {/* Tagged File Option */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="taggedFile"
            checked={hasTaggedFile}
            onChange={(e) => setHasTaggedFile(e.target.checked)}
            className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-brand-500 focus:ring-brand-500 focus:ring-offset-zinc-950"
          />
          <label htmlFor="taggedFile" className="text-sm text-zinc-300 font-medium cursor-pointer">
            Add tagged version (MP3) — this is what streams as the preview and what free downloaders get
          </label>
        </div>

        {hasTaggedFile && (
          <div className="animate-in fade-in slide-in-from-top-2">
            {fileDropZone(
              'Tagged Audio File',
              'MP3 with your voice tag over it — strongly recommended.',
              files.tagged,
              taggedInputRef,
              '.mp3,audio/mpeg',
              (f) => setFiles(prev => ({ ...prev, tagged: f })),
              <FileAudio size={32} />
            )}
          </div>
        )}

        {/* Stems Option */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="stemsFile"
            checked={hasStemsFile}
            onChange={(e) => setHasStemsFile(e.target.checked)}
            className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-brand-500 focus:ring-brand-500 focus:ring-offset-zinc-950"
          />
          <label htmlFor="stemsFile" className="text-sm text-zinc-300 font-medium cursor-pointer">
            Add stems archive — required to offer the Unlimited or Exclusive license tiers
          </label>
        </div>

        {hasStemsFile && (
          <div className="animate-in fade-in slide-in-from-top-2">
            {fileDropZone(
              'Stems Archive',
              'ZIP with the individual track layers, max 500 MB.',
              files.stems,
              stemsInputRef,
              '.zip,application/zip',
              (f) => setFiles(prev => ({ ...prev, stems: f })),
              <FileArchive size={32} />
            )}
          </div>
        )}

        {/* Cover Image */}
        {files.cover ? (
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Cover Art</label>
            <div className="flex items-center justify-between p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-1 bg-zinc-800 rounded-lg overflow-hidden w-12 h-12 flex-shrink-0 flex items-center justify-center">
                  <img
                    src={URL.createObjectURL(files.cover)}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{files.cover.name}</p>
                  <p className="text-xs text-zinc-500">{formatFileSize(files.cover.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFiles(prev => ({ ...prev, cover: null }))}
                className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800/50 rounded-lg transition-all cursor-pointer"
                title="Remove file"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ) : (
          fileDropZone(
            'Cover Art',
            'Square image, recommended 1000x1000px. JPG or PNG.',
            files.cover,
            coverInputRef,
            'image/*',
            (f) => setFiles(prev => ({ ...prev, cover: f })),
            <ImageIcon size={40} />
          )
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <SectionHeading title="Track Details" subtitle="Describe your sound" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Row 1: Title (Full Width) */}
        <div className="md:col-span-3">
             <Input
                label="Track Title"
                placeholder="e.g. Midnight City"
                fullWidth
                value={details.title}
                onChange={(e) => setDetails({...details, title: e.target.value})}
            />
        </div>

        {/* Row 2: 3 Columns */}
        <Input
            label="BPM"
            type="number"
            placeholder="140"
            fullWidth
            value={details.bpm}
            onChange={(e) => setDetails({...details, bpm: e.target.value})}
        />
        <Select
            label="Key"
            fullWidth
            value={details.key}
            onChange={(e) => setDetails({...details, key: e.target.value})}
        >
            <option value="">Select Key</option>
            {KEYS.map(k => <option key={k} value={k}>{k}</option>)}
        </Select>
        <Select
            label="Genre"
            fullWidth
            value={details.genre}
            onChange={(e) => setDetails({...details, genre: e.target.value})}
        >
             <option value="">Select Genre</option>
             {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
        </Select>

        {/* Row 3: 3 Columns */}
        <Select
            label="Mood"
            fullWidth
            value={details.mood}
            onChange={(e) => setDetails({...details, mood: e.target.value})}
        >
             <option value="">Select Mood</option>
             {Object.values(Mood).map(m => <option key={m} value={m}>{m}</option>)}
        </Select>
        <Select
            label="Instruments"
            fullWidth
            value={details.instruments}
            onChange={(e) => setDetails({...details, instruments: e.target.value})}
        >
            <option value="">Select Main Instrument</option>
            <option value="Piano">Piano</option>
            <option value="Guitar">Guitar</option>
            <option value="Synth">Synth</option>
            <option value="Drums">Drums</option>
            <option value="Bass">Bass</option>
            <option value="Strings">Strings</option>
        </Select>
        <Input
            label="Tags"
            placeholder="trap, dark, 808 (comma-separated)"
            fullWidth
            value={details.tags}
            onChange={(e) => setDetails({...details, tags: e.target.value})}
        />

        {/* Row 4: Description (Full Width) */}
        <div className="md:col-span-3">
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Description</label>
            <textarea
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600 min-h-[120px]"
                placeholder="Tell us about the track..."
                value={details.description}
                onChange={(e) => setDetails({...details, description: e.target.value})}
            />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
      <SectionHeading title="Pricing & License" subtitle="Set your terms" />

      {/* 1. Free vs Paid */}
      <div>
         <label className="block text-xs font-bold text-zinc-500 uppercase mb-4">Pricing Type</label>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel
                onClick={() => setPricingType('free')}
                className={`p-8 cursor-pointer flex flex-col items-center justify-center text-center gap-3 transition-all duration-200 ${
                  pricingType === 'free'
                    ? '!border-brand-500 bg-zinc-900'
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
            >
                <div className={`p-4 rounded-full ${pricingType === 'free' ? 'bg-brand-500/10 text-brand-500' : 'bg-zinc-800 text-zinc-500'}`}>
                    <Download size={32} />
                </div>
                <h3 className="text-xl font-heading text-white">Free Download</h3>
            </Panel>

            <Panel
                onClick={() => setPricingType('paid')}
                className={`p-8 cursor-pointer flex flex-col items-center justify-center text-center gap-3 transition-all duration-200 ${
                  pricingType === 'paid'
                    ? '!border-brand-500 bg-zinc-900'
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
            >
                 <div className={`p-4 rounded-full ${pricingType === 'paid' ? 'bg-brand-500/10 text-brand-500' : 'bg-zinc-800 text-zinc-500'}`}>
                    <DollarSign size={32} />
                </div>
                <h3 className="text-xl font-heading text-white">Paid License</h3>
            </Panel>
         </div>
      </div>

      {/* Free without a tagged version — warn: the clean file is given away */}
      {pricingType === 'free' && !files.tagged && (
        <div className="flex items-start gap-3 p-4 bg-amber-950/20 border border-amber-900/40 rounded-lg text-sm text-amber-200/80 font-medium animate-in fade-in slide-in-from-top-2">
          <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <span>
            You didn't upload a tagged version, so free downloaders will receive your <span className="font-bold text-amber-400">untagged original file</span>.
            Go back to step 1 and add a tagged MP3 if you don't want to give away the clean file.
          </span>
        </div>
      )}

      {pricingType === 'free' && (
        <p className="text-sm text-zinc-500 font-medium">
          Publishing as a free download is a standing public grant of the fixed Free License to anyone who
          downloads: personal, non-commercial use only, producer credit required, no resale or
          streaming-platform distribution. No legal names are involved — free beats don't require a payout
          account or a legal name on file.
        </p>
      )}

      {/* 2. Sell Method (Visible if Paid) */}
      {pricingType === 'paid' && (
         <div className="animate-in fade-in slide-in-from-top-4">
             <label className="block text-xs font-bold text-zinc-500 uppercase mb-4">How do you want to sell?</label>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Panel
                    onClick={() => setSellMethod('platform')}
                    className={`p-6 cursor-pointer flex items-center gap-4 transition-all duration-200 ${
                      sellMethod === 'platform'
                        ? '!border-brand-500 bg-zinc-900'
                        : 'border-zinc-800 hover:border-zinc-700'
                    }`}
                >
                    <div className="bg-zinc-800 p-3 rounded-lg"><Lock className={sellMethod === 'platform' ? 'text-brand-500' : 'text-zinc-400'} /></div>
                    <div>
                        <h4 className="font-bold text-white">Through WavsMarket</h4>
                        <p className="text-xs text-zinc-500">Sell directly. We handle secure payments, delivery, and contracts.</p>
                    </div>
                </Panel>

                <Panel
                    onClick={() => setSellMethod('external')}
                    className={`p-6 cursor-pointer flex items-center gap-4 transition-all duration-200 ${
                      sellMethod === 'external'
                        ? '!border-brand-500 bg-zinc-900'
                        : 'border-zinc-800 hover:border-zinc-700'
                    }`}
                >
                     <div className="bg-zinc-800 p-3 rounded-lg"><Globe className={sellMethod === 'external' ? 'text-brand-500' : 'text-zinc-400'} /></div>
                    <div>
                        <h4 className="font-bold text-white">Outside Platform</h4>
                        <p className="text-xs text-zinc-500">The beat page will point buyers to your profile and social links.</p>
                    </div>
                </Panel>
             </div>

             {sellMethod === 'external' && (
                <div className="text-center animate-in fade-in slide-in-from-top-2">
                    <p className="text-sm text-zinc-400">
                        No checkout will be shown. Visitors will be directed to your profile and social links to purchase directly from you.
                    </p>
                </div>
             )}

             {sellMethod === 'platform' && (
                <div className="space-y-2 mb-2 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-start gap-3 p-4 bg-zinc-900/60 border border-zinc-800 rounded-lg text-sm text-zinc-400 font-medium">
                    <CreditCard size={18} className="text-brand-500 flex-shrink-0 mt-0.5" />
                    <span>
                      Selling through WavsMarket requires a connected payout account.
                      Check yours in <Link to="/settings" className="text-brand-500 hover:text-brand-400 font-bold">Settings → Payments & Payouts</Link>.
                    </span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-zinc-900/60 border border-zinc-800 rounded-lg text-sm text-zinc-400 font-medium">
                    <FileSignature size={18} className="text-brand-500 flex-shrink-0 mt-0.5" />
                    <span>
                      It also requires a <span className="text-white font-bold">legal name</span> on file
                      (<Link to="/settings" className="text-brand-500 hover:text-brand-400 font-bold">Settings → Legal Name</Link>) —
                      it will appear on every license agreement this beat generates. Free and externally sold beats need neither.
                    </span>
                  </div>
                </div>
             )}
         </div>
      )}

      {/* 3. License tiers (Visible if selling through WavsMarket).
             Terms are fixed platform-wide — producers pick tiers and prices only. */}
      {pricingType === 'paid' && sellMethod === 'platform' && (
          <div className="animate-in fade-in slide-in-from-top-4">
             <div className="flex items-baseline justify-between mb-4">
               <label className="block text-xs font-bold text-zinc-500 uppercase">Select Active Licenses</label>
               <p className="text-xs text-zinc-600 font-medium">License terms are fixed platform-wide — you choose tiers and prices.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                 {LICENSE_TIERS.map(tier => {
                    const state = licenses[tier.id];
                    const gated = tier.requiresStems && !hasStems;
                    return (
                      <Panel
                        key={tier.id}
                        onClick={() => handleLicenseToggle(tier.id)}
                        className={`p-6 transition-all duration-200 ${
                          gated
                            ? 'opacity-50 cursor-not-allowed border-zinc-800'
                            : state.active
                              ? '!border-brand-500 bg-zinc-900 cursor-pointer'
                              : 'border-zinc-800 hover:border-zinc-700 cursor-pointer'
                        }`}
                      >
                        <h4 className="text-xl font-heading mb-2 text-white">{tier.name}</h4>
                        <ul className="text-xs text-zinc-400 mb-4 min-h-[56px] space-y-1">
                          <li>{tier.deliverables}</li>
                          <li>{tier.streams}</li>
                          <li>{tier.rights}</li>
                        </ul>
                        {gated && (
                          <p className="text-[10px] text-amber-500 font-bold uppercase mb-3 flex items-center gap-1">
                            <FileArchive size={12} /> Requires stems archive
                          </p>
                        )}
                        <div className="relative" onClick={(e) => e.stopPropagation()}>
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">$</span>
                            <input
                                type="text"
                                disabled={!state.active || gated}
                                value={state.price}
                                onChange={(e) => handleLicensePriceChange(tier.id, e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 pl-7 pr-3 text-white focus:outline-none focus:border-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            />
                        </div>
                      </Panel>
                    );
                 })}
             </div>
             {licenses.exclusive.active && (
               <p className="mt-4 text-xs text-zinc-500 font-medium">
                 Note: when an Exclusive license sells, the beat is automatically delisted and locked.
                 Offering it alongside leases is normal — the exclusive buyer takes ownership subject to leases sold before their purchase.
               </p>
             )}
          </div>
      )}
    </div>
  );

  if (submitted) {
    return (
      <div className="pt-24 pb-20 min-h-screen max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <Panel className="p-10 text-center w-full animate-in fade-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-500">
            <Clock size={40} />
          </div>
          <h1 className="text-3xl font-heading font-bold text-white mb-4">Submitted for review</h1>
          <p className="text-zinc-400 leading-relaxed mb-8">
            <span className="text-white font-bold">"{details.title || 'Your track'}"</span> is now in the review queue.
            Nothing goes public unreviewed — an administrator will listen, check the details, and approve
            or reject it with a reason. You'll get a notification either way.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/my-tracks')} className="gap-2">
              <CheckCircle2 size={16} /> Go to My Tracks
            </Button>
            <Button variant="secondary" onClick={() => navigate('/browse')}>Browse Beats</Button>
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
       {/* Progress Indicator */}
       <div className="grid grid-cols-3 gap-4 mb-12">
          {['01. Upload', '02. Details', '03. Pricing'].map((label, i) => (
            <div
              key={label}
              className={`flex flex-col gap-2 transition-colors duration-300 ${step >= i + 1 ? 'text-white' : 'text-zinc-600'}`}
            >
               <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
               <div className={`h-1 w-full rounded-full transition-all duration-500 ${step >= i + 1 ? 'bg-brand-500' : 'bg-zinc-800'}`}></div>
            </div>
          ))}
       </div>

       {/* Form Steps */}
       <div className="mb-12">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
       </div>

       {/* Navigation Buttons */}
       <div className="flex items-center justify-between pt-2">
           {step > 1 ? (
              <Button variant="secondary" onClick={handleBack} size="md">
                 Back
              </Button>
           ) : <div></div>}

           <Button size="md" onClick={handleNext}>
              {step === 3 ? 'Submit for Review' : 'Next Step'}
           </Button>
       </div>
    </div>
  );
};

export default Upload;
