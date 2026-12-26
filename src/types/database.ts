/**
 * Database and Domain Types for ChiRound v2
 * Strictly mirrors the PostgreSQL schema with RLS constraints
 */

export type LanguageCode = 'en' | 'sn' | 'nd';
export type ClubMode = 'rotating' | 'partner_held';
export type CurrencyCode = 'USD' | 'ZiG' | 'ZAR';
export type ContributionFrequency = 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'custom';
export type MemberRole = 'member' | 'treasurer' | 'officer' | 'organizer'; // Displayed: Member, Treasurer, Loss Control Officer, Chairman
export type MemberStatus = 'active' | 'exited' | 'defaulted';

export type PaymentMethod = 
  | 'ecocash' 
  | 'onemoney' 
  | 'innbucks' 
  | 'bank_transfer' 
  | 'cash' 
  | 'mukuru_diaspora' 
  | 'other';

export type PaymentStatus = 'pending' | 'confirmed' | 'rejected';
export type PayoutStatus = 'pending' | 'approved' | 'paid';
export type ApprovalStatus = 'open' | 'passed' | 'rejected';

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  language: LanguageCode;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Club {
  id: string;
  name: string;
  description?: string;
  mode: ClubMode;
  currency: CurrencyCode;
  contribution_amount: number;
  frequency: ContributionFrequency;
  early_exit_penalty_pct: number;
  share_out_date?: string; // Required for Mode B
  date_changes_used: number; // Max 1 per cycle
  is_active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Member {
  club_id: string;
  user_id: string;
  role: MemberRole;
  status: MemberStatus;
  payout_order?: number; // Position in Mode A payout cycle
  joined_at: string;
  profile?: Profile; // Populated via join
}

export interface ClubInvite {
  id: string;
  club_id: string;
  code: string; // 6-character short code (e.g. CR-8921)
  invited_by: string;
  assigned_role: 'member' | 'treasurer' | 'officer';
  max_uses: number;
  uses_count: number;
  expires_at: string;
  is_revoked: boolean;
  created_at: string;
}

export interface Payment {
  id: string;
  club_id: string;
  member_id: string;
  amount: number;
  currency: CurrencyCode;
  method: PaymentMethod;
  reference: string;
  paid_on: string;
  notes?: string;
  status: PaymentStatus;
  rejection_reason?: string;
  idempotency_key?: string;
  confirmed_by?: string;
  confirmed_at?: string;
  created_at: string;
  member?: Profile;
  confirmer?: Profile;
}

export interface Payout {
  id: string;
  club_id: string;
  recipient_id: string;
  cycle_no: number;
  amount: number;
  currency: CurrencyCode;
  scheduled_for: string;
  status: PayoutStatus;
  disbursed_at?: string;
  disbursed_by?: string;
  created_at: string;
  recipient?: Profile;
}

export interface Approval {
  id: string;
  club_id: string;
  kind: 'payout' | 'date_change' | 'rule_change' | 'early_exit';
  target_id?: string;
  proposed_value: Record<string, unknown>;
  proposed_by: string;
  status: ApprovalStatus;
  required_officer_votes: number; // Defaults to 2
  created_at: string;
  proposer?: Profile;
}

export interface ApprovalVote {
  approval_id: string;
  voter_id: string;
  vote: 'yes' | 'no';
  voted_at: string;
  voter?: Profile;
}

export interface ExchangeRateEntry {
  id: string;
  club_id?: string;
  base_currency: CurrencyCode;
  quote_currency: CurrencyCode;
  rate: number;
  source: string;
  recorded_by: string;
  effective_date: string;
  created_at: string;
  recorder?: Profile;
}

export interface MemberFinancialStatement {
  member_id: string;
  full_name: string;
  expected_contributions: number;
  confirmed_contributions: number;
  pending_contributions: number;
  outstanding_balance: number;
  payouts_received: number;
  currency: CurrencyCode;
  payments: Payment[];
}

// =========================================================================
// PHASE 3: THE TRUST & GOVERNANCE ENGINE TYPES
// =========================================================================

export type BallotType = 'yes_no' | 'multiple_choice';
export type BallotStatus = 'active' | 'closed';

export interface Ballot {
  id: string;
  club_id: string;
  title: string;
  description: string;
  ballot_type: BallotType;
  options: string[];
  deadline: string;
  status: BallotStatus;
  created_by: string;
  created_at: string;
  creator?: Profile;
}

export interface BallotVote {
  ballot_id: string;
  user_id: string;
  selected_option: string;
  voted_at: string;
  voter?: Profile;
}

export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'dismissed';

export interface Dispute {
  id: string;
  club_id: string;
  payment_id?: string;
  raised_by: string;
  assigned_to?: string;
  title: string;
  description: string;
  evidence_note?: string;
  status: DisputeStatus;
  resolution_notes?: string;
  resolved_by?: string;
  resolved_at?: string;
  created_at: string;
  raiser?: Profile;
  assignee?: Profile;
  resolver?: Profile;
  payment?: Payment;
}

export type FraudSeverity = 'info' | 'warning' | 'critical';
export type FraudAlertType = 
  | 'duplicate_reference' 
  | 'rapid_submissions' 
  | 'aberrant_amount' 
  | 'failed_auth' 
  | 'unauthorized_attempt';

export type FraudAlertStatus = 'new' | 'investigating' | 'cleared';

export interface FraudAlert {
  id: string;
  club_id: string;
  severity: FraudSeverity;
  alert_type: FraudAlertType;
  description: string;
  suspect_user_id?: string;
  metadata: Record<string, unknown>;
  status: FraudAlertStatus;
  resolved_by?: string;
  resolved_at?: string;
  created_at: string;
  suspect_user?: Profile;
}

export type NotificationType = 
  | 'voting_deadline' 
  | 'dispute_update' 
  | 'payout_update' 
  | 'fraud_alert' 
  | 'contribution_reminder'
  | 'general';

export interface NotificationItem {
  id: string;
  user_id: string;
  club_id?: string;
  type: NotificationType;
  title: string;
  message: string;
  is_read: boolean;
  link_target?: string;
  created_at: string;
}

export interface TransparencyReport {
  club_id: string;
  club_name: string;
  currency: CurrencyCode;
  mode: ClubMode;
  total_verified_contributions: number;
  total_approved_payouts: number;
  total_pending_verifications: number;
  total_outstanding_arrears: number;
  member_count: number;
  active_disputes_count: number;
  open_ballots_count: number;
  generated_at: string;
}

export interface HistoryLogEntry {
  id: number;
  club_id: string;
  actor_id?: string;
  action: string;
  details: Record<string, unknown>;
  prev_hash: string;
  hash: string;
  created_at: string;
  actor_name?: string;
}

// =========================================================================
// CHIROUND TRUST SCORE TYPES
// =========================================================================

export type TrustTier = 'exemplary' | 'high' | 'established' | 'developing';

export interface TrustPillarScore {
  name: string;
  score: number; // 0 to 20
  maxScore: number; // 20
  status: 'excellent' | 'good' | 'fair' | 'needs_attention';
  summary: string;
  details: string;
}

export interface TrustScoreBreakdown {
  club_id: string;
  club_name: string;
  overallScore: number; // 0 to 100
  tier: TrustTier;
  tierLabel: string;
  generated_at: string;
  pillars: {
    contributionConsistency: TrustPillarScore;
    disputeResolution: TrustPillarScore;
    recordCompleteness: TrustPillarScore;
    timelyReporting: TrustPillarScore;
    governanceCompliance: TrustPillarScore;
  };
  irregularIncomeProtectionNotice: string;
  nonCreditRatingDisclaimer: string;
  actionableRecommendations: string[];
  deterministicAuditNote: string;
}

// =========================================================================
// LEVEL 4: THE ZIMBABWE INTELLIGENCE ENGINE TYPES
// =========================================================================

export type ContributionHealthStatus = 'on_track' | 'partial_progress' | 'due_soon' | 'overdue';

export interface ReminderConfig {
  club_id: string;
  enabled: boolean;
  days_before_due: number;
  notify_on_overdue: boolean;
  cadence: 'daily' | 'weekly' | 'per_cycle';
  include_whatsapp_template: boolean;
  custom_message?: string;
  updated_by?: string;
  updated_at: string;
}

export interface MemberScheduleHealth {
  member_id: string;
  full_name: string;
  phone: string;
  role: MemberRole;
  status: ContributionHealthStatus;
  cycles_elapsed: number;
  expected_total: number;
  confirmed_total: number;
  pending_total: number;
  arrears_amount: number;
  next_due_date: string;
  days_overdue: number;
  missed_cycles: number;
  irregular_income_protected: boolean;
}

export type OfflineActionType = 'record_payment' | 'update_reminder_config';
export type OfflineQueueStatus = 'queued' | 'synced' | 'conflict';

export interface OfflineQueueItem {
  id: string;
  client_mutation_id: string;
  action_type: OfflineActionType;
  club_id: string;
  club_name: string;
  summary: string;
  payload: Record<string, unknown>;
  created_at: string;
  status: OfflineQueueStatus;
  synced_at?: string;
  error_message?: string;
}

export interface CurrencyPortfolioSummary {
  currency: CurrencyCode;
  club_count: number;
  total_verified_pot: number;
  total_pending_claims: number;
  total_approved_payouts: number;
  total_outstanding_arrears: number;
  verified_payment_count: number;
  pending_payment_count: number;
  overdue_members_count: number;
}
