import { Beat, Mood, Producer, Transaction, LicenseTier, Comment, AppNotification, Report, AdminUser } from './types';

// Platform-defined license tiers. Producers choose WHICH tiers to offer and the
// price of each — the terms themselves are fixed across the whole marketplace.
export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: 'basic',
    name: 'Basic Lease',
    deliverables: 'Untagged MP3',
    streams: '10,000 streams',
    rights: 'Non-exclusive',
    features: ['Untagged MP3', '10,000 Streams', 'Non-Exclusive'],
    requiresStems: false
  },
  {
    id: 'premium',
    name: 'Premium Lease',
    deliverables: 'WAV + MP3',
    streams: '100,000 streams',
    rights: 'Non-exclusive',
    features: ['WAV + MP3', '100,000 Streams', 'Non-Exclusive'],
    requiresStems: false
  },
  {
    id: 'unlimited',
    name: 'Unlimited Lease',
    deliverables: 'WAV + MP3 + Stems',
    streams: 'Unlimited streams',
    rights: 'Non-exclusive · commercial & radio use',
    features: ['WAV + MP3 + Stems', 'Unlimited Streams', 'Commercial & Radio Use'],
    requiresStems: true
  },
  {
    id: 'exclusive',
    name: 'Exclusive',
    deliverables: 'WAV + MP3 + Stems',
    streams: 'Unlimited streams',
    rights: 'Full exclusive rights',
    features: ['WAV + MP3 + Stems', 'Unlimited Streams', 'Full Exclusive Rights', 'Beat is delisted after sale'],
    requiresStems: true
  }
];

export const FREE_LICENSE_TERMS = [
  'Personal, non-commercial use only',
  'Producer credit required',
  'No resale or streaming-platform distribution'
];

export const GENRES = ['Trap', 'Hip Hop', 'R&B', 'Pop', 'Drill', 'Lo-Fi', 'Afrobeat', 'Phonk'];

export const MOCK_BEATS: Beat[] = [
  {
    id: '1',
    title: 'Nightfall',
    producer: 'MetroSynth',
    bpm: 140,
    key: 'Cm',
    price: 29.99,
    tags: ['Trap', 'Dark', '808'],
    instruments: ['Synth', '808', 'Hi-Hats', 'Piano'],
    coverImage: 'https://picsum.photos/400/400?random=1',
    mood: Mood.Trap,
    genre: 'Trap',
    description: 'Dark, cinematic trap beat with heavy 808s and a haunting piano melody.',
    plays: 1250,
    plays7Days: 342,
    likes: 1213,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    hasStems: true,
    hasTagged: true,
    licenses: [
      { tierId: 'basic', price: 29.99 },
      { tierId: 'premium', price: 59.99 },
      { tierId: 'unlimited', price: 129.99 },
      { tierId: 'exclusive', price: 499.99 }
    ]
  },
  {
    id: '2',
    title: 'Ocean Breeze',
    producer: 'LoFi Chill',
    bpm: 85,
    key: 'Gmaj',
    price: 0,
    tags: ['LoFi', 'Chill', 'Study'],
    instruments: ['Electric Guitar', 'Foley', 'Bass'],
    coverImage: 'https://picsum.photos/400/400?random=2',
    mood: Mood.Chill,
    genre: 'Lo-Fi',
    description: 'Laid-back lo-fi vibes for late night sessions. Free to download with credit.',
    plays: 3400,
    plays7Days: 890,
    likes: 2890,
    isFree: true,
    sellMethod: 'platform',
    category: 'beats',
    hasTagged: true
  },
  {
    id: '3',
    title: 'Warzone',
    producer: 'DrillMaster',
    bpm: 144,
    key: 'Fm',
    price: 49.99,
    tags: ['Drill', 'Aggressive', 'UK'],
    instruments: ['Sliding 808', 'Vocal Chops', 'Snare'],
    coverImage: 'https://picsum.photos/400/400?random=3',
    mood: Mood.Aggressive,
    genre: 'Drill',
    description: 'UK drill energy. Sold directly by the producer — reach out via socials.',
    plays: 890,
    plays7Days: 156,
    likes: 640,
    isFree: false,
    sellMethod: 'external',
    category: 'beats',
    hasTagged: true
  },
  {
    id: '4',
    title: 'Heartbreak',
    producer: 'SadBoi',
    bpm: 120,
    key: 'Am',
    price: 24.99,
    tags: ['Emo', 'Guitar', 'Sad'],
    instruments: ['Acoustic Guitar', 'Bass', 'Drums', 'Strings'],
    coverImage: 'https://picsum.photos/400/400?random=4',
    mood: Mood.Sad,
    genre: 'Pop',
    description: 'Emotional guitar-driven beat for melodic artists.',
    plays: 5600,
    plays7Days: 1205,
    likes: 4100,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    hasTagged: true,
    licenses: [
      { tierId: 'basic', price: 24.99 },
      { tierId: 'premium', price: 49.99 }
    ]
  },
  // Loops
  {
    id: 'loop-1',
    title: 'Golden Hour (Melody Loop)',
    producer: 'LoFi Chill',
    bpm: 90,
    key: 'Fm',
    price: 9.99,
    tags: ['Melody', 'Synth', 'Warm'],
    instruments: ['Rhodes', 'Synth Pad', 'Sub Bass'],
    coverImage: 'https://picsum.photos/400/400?random=10',
    mood: Mood.Chill,
    genre: 'Lo-Fi',
    plays: 2310,
    plays7Days: 450,
    likes: 980,
    isFree: false,
    sellMethod: 'platform',
    category: 'loops',
    hasTagged: true,
    licenses: [
      { tierId: 'basic', price: 9.99 },
      { tierId: 'premium', price: 24.99 }
    ]
  },
  {
    id: 'loop-2',
    title: 'Midnight Moods Guitar',
    producer: 'SadBoi',
    bpm: 115,
    key: 'Am',
    price: 14.99,
    tags: ['Melody', 'Acoustic', 'Guitar'],
    instruments: ['Acoustic Guitar', 'Reverb', 'Ambient FX'],
    coverImage: 'https://picsum.photos/400/400?random=11',
    mood: Mood.Sad,
    genre: 'R&B',
    plays: 1890,
    plays7Days: 320,
    likes: 720,
    isFree: false,
    sellMethod: 'platform',
    category: 'loops',
    licenses: [{ tierId: 'basic', price: 14.99 }]
  },
  {
    id: 'loop-3',
    title: 'Hyperdrive Arp Loop',
    producer: 'MetroSynth',
    bpm: 150,
    key: 'Gmaj',
    price: 0.0,
    tags: ['Synth', 'Arpeggio', 'Futuristic'],
    instruments: ['Analog Synth', 'Vocal FX'],
    coverImage: 'https://picsum.photos/400/400?random=12',
    mood: Mood.Hype,
    genre: 'Pop',
    plays: 4320,
    plays7Days: 980,
    likes: 1560,
    isFree: true,
    sellMethod: 'platform',
    category: 'loops',
    hasTagged: true
  },
  {
    id: 'loop-4',
    title: 'Cosmic Atmosphere Pads',
    producer: 'MetroSynth',
    bpm: 80,
    key: 'Cm',
    price: 12.99,
    tags: ['Ambient', 'Pads', 'Sci-Fi'],
    instruments: ['Washed-out Pads', 'Tape Delay'],
    coverImage: 'https://picsum.photos/400/400?random=13',
    mood: Mood.Dark,
    genre: 'Trap',
    plays: 1205,
    plays7Days: 180,
    likes: 430,
    isFree: false,
    sellMethod: 'platform',
    category: 'loops',
    licenses: [{ tierId: 'basic', price: 12.99 }]
  },
  // Samples / Sample Packs
  {
    id: 'sample-1',
    title: 'Abyss 808 Drums & Subs',
    producer: 'DrillMaster',
    bpm: 140,
    key: 'Fm',
    price: 15.0,
    tags: ['Samples', '808', 'Drums'],
    instruments: ['Subs', 'Kick Drums', 'Snares', 'Percussion'],
    coverImage: 'https://picsum.photos/400/400?random=20',
    mood: Mood.Dark,
    genre: 'Drill',
    plays: 3040,
    plays7Days: 520,
    likes: 1120,
    isFree: false,
    sellMethod: 'platform',
    category: 'samples',
    licenses: [{ tierId: 'basic', price: 15.0 }]
  },
  {
    id: 'sample-2',
    title: 'Ethereal Vocal Chops Vol. 1',
    producer: 'MetroSynth',
    bpm: 120,
    key: 'Am',
    price: 19.99,
    tags: ['Vocal', 'Chops', 'Phases'],
    instruments: ['Vocal Runs', 'Synthesized Vocals'],
    coverImage: 'https://picsum.photos/400/400?random=21',
    mood: Mood.Soulful,
    genre: 'R&B',
    plays: 4950,
    plays7Days: 1100,
    likes: 2200,
    isFree: false,
    sellMethod: 'platform',
    category: 'samples',
    hasStems: true,
    licenses: [
      { tierId: 'basic', price: 19.99 },
      { tierId: 'premium', price: 39.99 },
      { tierId: 'unlimited', price: 89.99 }
    ]
  },
  {
    id: 'sample-3',
    title: 'Boom Bap One-Shot Kit',
    producer: 'LoFi Chill',
    bpm: 90,
    key: 'Cmaj',
    price: 0.0,
    tags: ['Drums', 'OneShots', 'Vinyl'],
    instruments: ['Dusty Snares', 'Warm Kicks', 'Hi-Hats'],
    coverImage: 'https://picsum.photos/400/400?random=22',
    mood: Mood.Chill,
    genre: 'Hip Hop',
    plays: 6800,
    plays7Days: 1400,
    likes: 3010,
    isFree: true,
    sellMethod: 'platform',
    category: 'samples',
    hasTagged: true
  },
  {
    id: 'sample-4',
    title: 'Surgical Drill Sound FX Pack',
    producer: 'DrillMaster',
    bpm: 144,
    key: 'Dm',
    price: 9.99,
    tags: ['FX', 'Drill', 'Skins'],
    instruments: ['Gunshots', 'Sword Clangs', 'Transitions', 'Atmospheres'],
    coverImage: 'https://picsum.photos/400/400?random=23',
    mood: Mood.Aggressive,
    genre: 'Drill',
    plays: 1540,
    plays7Days: 310,
    likes: 505,
    isFree: false,
    sellMethod: 'platform',
    category: 'samples',
    licenses: [{ tierId: 'basic', price: 9.99 }]
  }
];

// The signed-in user's own submissions (My Tracks view).
export const MOCK_MY_TRACKS: Beat[] = [
  {
    id: 'mine-1',
    title: 'Velvet Skyline',
    producer: 'You',
    bpm: 132,
    key: 'Dm',
    price: 34.99,
    tags: ['Trap', 'Melodic'],
    instruments: ['Piano', '808'],
    coverImage: 'https://picsum.photos/400/400?random=31',
    mood: Mood.Trap,
    genre: 'Trap',
    plays: 2140,
    plays7Days: 310,
    likes: 812,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    status: 'published',
    hasStems: true,
    hasTagged: true,
    uploadDate: 'May 12, 2026',
    pendingEdit: 'Price change: Basic Lease $34.99 → $39.99 (submitted Jul 08, 2026)',
    licenses: [
      { tierId: 'basic', price: 34.99 },
      { tierId: 'premium', price: 69.99 },
      { tierId: 'exclusive', price: 599.99 }
    ]
  },
  {
    id: 'mine-2',
    title: 'Glass Rain',
    producer: 'You',
    bpm: 95,
    key: 'Am',
    price: 24.99,
    tags: ['R&B', 'Smooth'],
    instruments: ['Keys', 'Bass'],
    coverImage: 'https://picsum.photos/400/400?random=32',
    mood: Mood.Soulful,
    genre: 'R&B',
    plays: 0,
    likes: 0,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    status: 'awaiting_review',
    hasTagged: true,
    uploadDate: 'Jul 03, 2026',
    licenses: [{ tierId: 'basic', price: 24.99 }]
  },
  {
    id: 'mine-3',
    title: 'No Limits',
    producer: 'You',
    bpm: 150,
    key: 'Fm',
    price: 19.99,
    tags: ['Drill'],
    instruments: ['808', 'Strings'],
    coverImage: 'https://picsum.photos/400/400?random=33',
    mood: Mood.Aggressive,
    genre: 'Drill',
    plays: 0,
    likes: 0,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    status: 'rejected',
    rejectionReason: 'Cover art contains a third-party logo. Replace the artwork and resubmit.',
    uploadDate: 'Jun 21, 2026',
    licenses: [{ tierId: 'basic', price: 19.99 }]
  },
  {
    id: 'mine-4',
    title: 'Undertow',
    producer: 'You',
    bpm: 128,
    key: 'Gm',
    price: 29.99,
    tags: ['Trap', 'Dark'],
    instruments: ['Synth', '808'],
    coverImage: 'https://picsum.photos/400/400?random=34',
    mood: Mood.Dark,
    genre: 'Trap',
    plays: 5410,
    plays7Days: 120,
    likes: 1930,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    status: 'unlisted',
    hasTagged: true,
    uploadDate: 'Feb 02, 2026',
    licenses: [{ tierId: 'basic', price: 29.99 }]
  },
  {
    id: 'mine-5',
    title: 'Crown Me',
    producer: 'You',
    bpm: 141,
    key: 'Cm',
    price: 0,
    tags: ['Trap', 'Hype'],
    instruments: ['Brass', '808'],
    coverImage: 'https://picsum.photos/400/400?random=35',
    mood: Mood.Hype,
    genre: 'Trap',
    plays: 12400,
    plays7Days: 0,
    likes: 5230,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    status: 'sold_exclusively',
    hasStems: true,
    hasTagged: true,
    uploadDate: 'Nov 18, 2025'
  }
];

// Platform commission — a business setting (see spec §8).
export const PLATFORM_FEE_RATE = 0.12;

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TX-9921',
    beatId: '1',
    beatTitle: 'Nightfall',
    beatCover: 'https://picsum.photos/400/400?random=1',
    type: 'purchase',
    price: 29.99,
    leaseType: 'Basic Lease',
    date: 'Oct 24, 2025',
    partyName: 'MetroSynth',
    partyLegalName: 'Marcus Webb',
    status: 'Completed'
  },
  {
    id: 'TX-9919',
    beatId: '7',
    beatTitle: 'Cold Streets',
    beatCover: 'https://picsum.photos/400/400?random=7',
    type: 'purchase',
    price: 39.99,
    leaseType: 'Premium Lease',
    date: 'Sep 02, 2025',
    partyName: 'IcePick',
    partyLegalName: 'Ivan Kovac',
    status: 'Refunded',
    refundDate: 'Sep 18, 2025'
  },
  {
    id: 'TX-9922',
    beatId: '5',
    beatTitle: 'Summer Vibes',
    beatCover: 'https://picsum.photos/400/400?random=5',
    type: 'purchase',
    price: 59.99,
    leaseType: 'Premium Lease',
    date: 'Nov 12, 2025',
    partyName: 'PopKing',
    status: 'Completed'
  },
  {
    id: 'TX-9923',
    beatId: '2',
    beatTitle: 'Ocean Breeze',
    beatCover: 'https://picsum.photos/400/400?random=2',
    type: 'purchase',
    price: 0,
    leaseType: 'Free',
    date: 'Jan 08, 2026',
    partyName: 'LoFi Chill',
    status: 'Completed'
  },
  {
    id: 'TX-9924',
    beatId: '4',
    beatTitle: 'Heartbreak',
    beatCover: 'https://picsum.photos/400/400?random=4',
    type: 'purchase',
    price: 49.99,
    leaseType: 'Premium Lease',
    date: 'Jul 05, 2026',
    partyName: 'SadBoi',
    status: 'Pending'
  },
  {
    id: 'TX-8801',
    beatId: 'mine-4',
    beatTitle: 'Undertow',
    beatCover: 'https://picsum.photos/400/400?random=34',
    type: 'sale',
    price: 29.99,
    fee: 3.6,
    earnings: 26.39,
    leaseType: 'Basic Lease',
    date: 'Dec 05, 2025',
    partyName: 'Artist_Name_X',
    status: 'Completed'
  },
  {
    id: 'TX-8802',
    beatId: 'mine-5',
    beatTitle: 'Crown Me',
    beatCover: 'https://picsum.photos/400/400?random=35',
    type: 'sale',
    price: 750.0,
    fee: 90.0,
    earnings: 660.0,
    leaseType: 'Exclusive',
    date: 'Jan 15, 2026',
    partyName: 'BigRapper99',
    status: 'Completed'
  },
  {
    id: 'TX-8803',
    beatId: 'mine-1',
    beatTitle: 'Velvet Skyline',
    beatCover: 'https://picsum.photos/400/400?random=31',
    type: 'sale',
    price: 34.99,
    fee: 4.2,
    earnings: 30.79,
    leaseType: 'Basic Lease',
    date: 'Mar 30, 2026',
    partyName: 'WaveRunner',
    partyLegalName: 'Wayne Runnels',
    status: 'Refunded',
    refundDate: 'Apr 02, 2026'
  }
];

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', beatId: '1', author: 'WaveRunner', text: 'That piano melody is insane. Already writing to this.', date: 'Jul 02, 2026' },
  { id: 'c2', beatId: '1', author: 'LilVerse', text: 'Bought the premium lease — clean mix, stems well organized. 🔥', date: 'Jun 28, 2026' },
  { id: 'c3', beatId: '1', author: 'nightowl_99', text: 'This would go hard at 150 bpm too.', date: 'Jun 25, 2026' },
  { id: 'c4', beatId: '2', author: 'studyGrind', text: 'Perfect for my playlist. Credited you in the description!', date: 'Jun 30, 2026' },
  { id: 'c5', beatId: '4', author: 'EmoKid2000', text: 'The strings at the bridge... unreal.', date: 'Jul 01, 2026' }
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', type: 'sale', title: 'Your beat sold!', text: '"Velvet Skyline" sold a Basic Lease for $34.99 — you earned $30.79.', date: 'Jul 05, 2026', read: false, link: '/dashboard' },
  { id: 'n2', type: 'approved', title: 'Upload approved', text: '"Velvet Skyline" passed review and is now live on the marketplace.', date: 'Jul 04, 2026', read: false, link: '/my-tracks' },
  { id: 'n3', type: 'comment', title: 'New comment', text: 'WaveRunner commented on "Nightfall": "That piano melody is insane."', date: 'Jul 02, 2026', read: false, link: '/beat/1' },
  { id: 'n4', type: 'rejected', title: 'Upload rejected', text: '"No Limits" was rejected: cover art contains a third-party logo.', date: 'Jun 21, 2026', read: true, link: '/my-tracks' },
  { id: 'n5', type: 'like', title: 'New like', text: 'LilVerse liked your beat "Undertow".', date: 'Jun 20, 2026', read: true },
  { id: 'n6', type: 'follow', title: 'New follower', text: 'nightowl_99 started following you.', date: 'Jun 18, 2026', read: true },
  { id: 'n7', type: 'new_beat', title: 'New from MetroSynth', text: 'MetroSynth published a new beat: "Nightfall".', date: 'Jun 15, 2026', read: true, link: '/beat/1' },
  { id: 'n8', type: 'refund', title: 'Refund issued', text: 'The sale of "Velvet Skyline" to WaveRunner was refunded by an administrator.', date: 'Apr 02, 2026', read: true, link: '/dashboard' },
  { id: 'n9', type: 'report_resolved', title: 'Report resolved', text: 'Your report on "Stolen Melody Pack" was resolved: content removed.', date: 'Mar 12, 2026', read: true }
];

export const MOCK_REPORTS: Report[] = [
  { id: 'r1', targetType: 'beat', targetLabel: '"Midnight Copy" by FakeBeatz', category: 'Stolen content', details: 'This is my beat "Crown Me" which sold exclusively in January. Re-uploaded note for note.', reporter: 'You', date: 'Jul 04, 2026', status: 'open' },
  { id: 'r2', targetType: 'comment', targetLabel: 'Comment by spam_bot_42 on "Ocean Breeze"', category: 'Spam', details: 'Posting the same discount link on every beat page.', reporter: 'LoFi Chill', date: 'Jul 03, 2026', status: 'open' },
  { id: 'r3', targetType: 'profile', targetLabel: 'Profile "MetroSynth_Official"', category: 'Scam', details: 'Impersonating MetroSynth and directing buyers to an off-platform wallet.', reporter: 'MetroSynth', date: 'Jul 01, 2026', status: 'open' }
];

export const MOCK_ADMIN_USERS: AdminUser[] = [
  { id: 'u1', name: 'MetroSynth', email: 'metro@example.com', joined: 'Nov 2021', status: 'active', uploads: 142, sales: 890 },
  { id: 'u2', name: 'LoFi Chill', email: 'lofi@example.com', joined: 'Mar 2023', status: 'active', uploads: 58, sales: 210 },
  { id: 'u3', name: 'DrillMaster', email: 'drill@example.com', joined: 'Aug 2024', status: 'active', uploads: 34, sales: 96 },
  { id: 'u4', name: 'FakeBeatz', email: 'fake@example.com', joined: 'Jun 2026', status: 'active', uploads: 3, sales: 1 },
  { id: 'u5', name: 'spam_bot_42', email: 'spam@example.com', joined: 'Jul 2026', status: 'banned', uploads: 0, sales: 0 }
];

// Uploads waiting for admin review (spec §6 — nothing goes public unreviewed).
export const MOCK_REVIEW_QUEUE: (Beat & { submitter: string; submittedAt: string; isEdit?: boolean; duplicateFlag?: string })[] = [
  {
    id: 'rq-1',
    title: 'Glass Rain',
    producer: 'You',
    submitter: 'You',
    submittedAt: 'Jul 03, 2026',
    bpm: 95,
    key: 'Am',
    price: 24.99,
    tags: ['R&B', 'Smooth'],
    instruments: ['Keys', 'Bass'],
    coverImage: 'https://picsum.photos/400/400?random=32',
    mood: Mood.Soulful,
    genre: 'R&B',
    plays: 0,
    likes: 0,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    licenses: [{ tierId: 'basic', price: 24.99 }]
  },
  {
    id: 'rq-2',
    title: 'Midnight Copy',
    producer: 'FakeBeatz',
    submitter: 'FakeBeatz',
    submittedAt: 'Jul 02, 2026',
    duplicateFlag: 'Exact file match: "Crown Me" — sold exclusively on Jan 15, 2026',
    bpm: 141,
    key: 'Cm',
    price: 19.99,
    tags: ['Trap'],
    instruments: ['Brass', '808'],
    coverImage: 'https://picsum.photos/400/400?random=36',
    mood: Mood.Hype,
    genre: 'Trap',
    plays: 0,
    likes: 0,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    licenses: [{ tierId: 'basic', price: 19.99 }]
  },
  {
    id: 'rq-3',
    title: 'Nightfall (edit: price change)',
    producer: 'MetroSynth',
    submitter: 'MetroSynth',
    submittedAt: 'Jul 05, 2026',
    isEdit: true,
    bpm: 140,
    key: 'Cm',
    price: 39.99,
    tags: ['Trap', 'Dark', '808'],
    instruments: ['Synth', '808', 'Hi-Hats', 'Piano'],
    coverImage: 'https://picsum.photos/400/400?random=1',
    mood: Mood.Trap,
    genre: 'Trap',
    plays: 1250,
    likes: 1213,
    isFree: false,
    sellMethod: 'platform',
    category: 'beats',
    licenses: [{ tierId: 'basic', price: 39.99 }]
  }
];

export const MOCK_PRODUCERS: Producer[] = [
  {
    id: 'MetroSynth',
    name: 'MetroSynth',
    avatar: 'https://picsum.photos/seed/metro/200/200',
    banner: 'https://picsum.photos/seed/metrobanner/1200/400',
    bio: 'Multi-platinum producer specializing in dark trap and cinematic soundscapes.',
    location: 'Atlanta, GA',
    joinedDate: 'November 2021',
    socials: [
      { id: '1', platform: 'Instagram', value: 'metrosynth_beats' },
      { id: '2', platform: 'Twitter', value: 'metrosynth' },
      { id: '3', platform: 'YouTube', value: 'MetroSynthTV' },
      { id: '4', platform: 'Website', value: 'www.metrosynth.com' },
      { id: '5', platform: 'BeatStars', value: 'metrosynth' }
    ],
    stats: {
      followers: 15400,
      plays: 890000,
      tracks: 142
    }
  },
  {
    id: 'default',
    name: 'Producer',
    avatar: 'https://picsum.photos/seed/default/200/200',
    banner: 'https://picsum.photos/seed/defaultbanner/1200/400',
    bio: 'Professional music producer creating high-quality instrumentals.',
    location: 'Worldwide',
    joinedDate: 'January 2023',
    socials: [
      { id: '1', platform: 'Instagram', value: 'producer_life' },
      { id: '2', platform: 'Twitter', value: 'producer_tweets' }
    ],
    stats: {
      followers: 1200,
      plays: 45000,
      tracks: 24
    }
  }
];

export const POPULAR_TAGS = ['Trap', 'R&B', 'Drill', 'Lo-Fi', 'Pop', 'Afrobeat', 'Hip Hop'];

export const KEYS = [
  'Cm', 'Gmaj', 'Fm', 'Am', 'Dmaj', 'C#m', 'EbMaj', 'Gm', 'Cmaj', 'Dm'
];
