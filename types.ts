export enum Mood {
  Trap = 'Trap',
  Chill = 'Chill',
  Aggressive = 'Aggressive',
  Sad = 'Sad',
  Happy = 'Happy',
  Dark = 'Dark',
  Soulful = 'Soulful',
  Hype = 'Hype'
}

export type BeatStatus = 'published' | 'awaiting_review' | 'rejected' | 'unlisted' | 'sold_exclusively';

export type TierId = 'basic' | 'premium' | 'unlimited' | 'exclusive';

export interface LicenseOffer {
  tierId: TierId;
  price: number;
}

export interface LicenseTier {
  id: TierId;
  name: string;
  deliverables: string;
  streams: string;
  rights: string;
  features: string[];
  requiresStems: boolean;
}

export interface Beat {
  id: string;
  title: string;
  producer: string;
  bpm: number;
  key: string;
  price: number;
  tags: string[];
  instruments: string[];
  coverImage: string;
  mood: Mood;
  genre?: string;
  description?: string;
  audioUrl?: string; // Placeholder for actual audio
  plays: number;
  plays7Days?: number;
  likes: number;
  isFree: boolean;
  sellMethod?: 'platform' | 'external';
  category?: 'loops' | 'samples' | 'beats';
  status?: BeatStatus; // undefined = published
  rejectionReason?: string;
  hasStems?: boolean;
  hasTagged?: boolean;
  licenses?: LicenseOffer[];
  uploadDate?: string;
  pendingEdit?: string; // short description of an edit awaiting review (at most one per beat)
}

export interface SocialLink {
  id: string;
  platform: string;
  value: string;
}

export interface Producer {
  id: string; // We'll use the name as ID for this mock
  name: string;
  avatar: string;
  banner: string;
  bio: string;
  location: string;
  joinedDate: string;
  socials: SocialLink[];
  stats: {
    followers: number;
    plays: number;
    tracks: number;
  };
}

export interface FilterState {
  mood: string;
  minBpm: number;
  maxBpm: number;
  minPrice: number;
  maxPrice: number;
  isFree: boolean;
  key: string;
}

export type LicenseType = 'Basic Lease' | 'Premium Lease' | 'Unlimited Lease' | 'Exclusive' | 'Free';

export interface Transaction {
  id: string;
  beatId: string;
  beatTitle: string;
  beatCover: string;
  type: 'sale' | 'purchase';
  price: number;
  fee?: number; // Platform commission (for sales)
  earnings?: number; // Price minus fees (for sales)
  leaseType: LicenseType;
  date: string;
  partyName: string; // Buyer name for sales, Producer name for purchases
  partyLegalName?: string; // Self-declared legal name frozen into the contract
  status: 'Completed' | 'Pending' | 'Refunded';
  refundDate?: string; // Set when status is Refunded — stamped onto the VOID contract
}

export interface Comment {
  id: string;
  beatId: string;
  author: string;
  text: string;
  date: string;
}

export type NotificationType =
  | 'approved' | 'rejected' | 'sale' | 'purchase' | 'like'
  | 'comment' | 'follow' | 'new_beat' | 'report_resolved' | 'refund';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  text: string;
  date: string;
  read: boolean;
  link?: string;
}

export type ReportCategory = 'Stolen content' | 'Offensive content' | 'Spam' | 'Scam' | 'Other';

export interface Report {
  id: string;
  targetType: 'beat' | 'comment' | 'profile';
  targetLabel: string;
  category: ReportCategory;
  details: string;
  reporter: string;
  date: string;
  status: 'open' | 'resolved';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  joined: string;
  status: 'active' | 'banned';
  uploads: number;
  sales: number;
}
