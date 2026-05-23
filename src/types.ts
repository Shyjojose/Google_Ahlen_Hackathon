export interface VolunteerOpportunity {
  id: string;
  title: string;
  organization: string;
  category: 'education' | 'social' | 'environment' | 'health' | 'culture';
  date: string;
  duration: number; // hours
  reward: number;   // AhlenTalers
  spotsLeft: number;
  description: string;
  icon: string;
  logged: boolean;
  status?: 'idle' | 'pending' | 'approved' | 'rejected' | 'cancelled';
}

export interface Community {
  id: string;
  nameKey: string;
  descKey: string;
  icon: string;
  joinedDate: string;
  active: boolean;
}

export interface RedeemedCoupon {
  id: string;
  merchantId: string;
  merchantName: string;
  merchantIcon: string;
  offerTitle: string;
  cost: number;
  redeemedDate: string;
  expiryDate: string;
  couponCode: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  role: string;
  avatarInitials: string;
  volunteerHours: number;
  ahlenTalerBalance: number;
  totalEarned: number;
  totalRedeemed: number;
  volunteerHistory: VolunteerLogEntry[];
  joinedDate: string;
  level: 'Newcomer' | 'Helper' | 'Champion' | 'Hero' | 'Legend';
  communities: Community[];
  redeemedCoupons: RedeemedCoupon[];
}

export interface VolunteerLogEntry {
  id: string;
  opportunityTitle: string;
  date: string;
  hours: number;
  earned: number;
}

export interface MerchantOffer {
  id: string;
  title: string;
  description: string;
  cost: number; // AhlenTalers
  originalValue: string;
  available: boolean;
}

export interface Merchant {
  id: string;
  name: string;
  category: 'food' | 'retail' | 'culture' | 'wellness' | 'education';
  description: string;
  address: string;
  icon: string;
  fundingSupport: number; // AhlenTalers pledged
  redeemableCredits: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  offers: MerchantOffer[];
}

export interface CommunityStats {
  totalVolunteerHours: number;
  totalAhlenTalersIssued: number;
  totalAhlenTalersRedeemed: number;
  localBusinessesParticipating: number;
  merchantFundTotal: number;
  localEconomicImpact: number;
  communityScore: number;
  weeklyGrowth: number;
}

export type AppAction =
  | { type: 'APPLY_VOLUNTEER'; opportunityId: string }
  | { type: 'APPROVE_VOLUNTEER'; opportunityId: string }
  | { type: 'REJECT_VOLUNTEER'; opportunityId: string }
  | { type: 'LOG_VOLUNTEER'; opportunityId: string }
  | { type: 'ADD_OPPORTUNITY'; opportunity: VolunteerOpportunity }
  | { type: 'DELETE_OPPORTUNITY'; opportunityId: string }
  | { type: 'REDEEM_OFFER'; merchantId: string; offerId: string }
  | { type: 'DISMISS_TOAST' }
  | { type: 'SHOW_TOAST'; message: string; toastType: 'success' | 'error' | 'info' };

export interface AppState {
  profile: StudentProfile;
  opportunities: VolunteerOpportunity[];
  merchants: Merchant[];
  stats: CommunityStats;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
}
