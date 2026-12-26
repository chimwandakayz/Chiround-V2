import { 
  Approval, 
  ApprovalVote, 
  Ballot, 
  BallotVote, 
  Club, 
  ClubInvite, 
  ContributionFrequency,
  ContributionHealthStatus,
  CurrencyCode, 
  CurrencyPortfolioSummary,
  Dispute, 
  DisputeStatus, 
  ExchangeRateEntry, 
  FraudAlert, 
  FraudSeverity, 
  HistoryLogEntry, 
  LanguageCode,
  Member, 
  MemberFinancialStatement, 
  MemberRole, 
  MemberScheduleHealth,
  NotificationItem, 
  NotificationType,
  OfflineQueueItem,
  Payment, 
  PaymentMethod, 
  Payout, 
  Profile, 
  ReminderConfig,
  TransparencyReport,
  TrustScoreBreakdown,
  TrustTier,
  TrustPillarScore
} from '../types/database';
import { generateHistoryHash } from './hashChain';

// Fictional test personas for testing multi-signature and role workflows
// Rule 6 Compliance & User Request: Tendai Mutasa replaces politician name
export const TEST_PERSONAS: Profile[] = [
  {
    id: 'user-farai-01',
    full_name: 'Farai Moyo',
    phone: '+263 77 234 5678',
    language: 'sn',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'user-chipo-02',
    full_name: 'Chipo Tsuro',
    phone: '+263 78 345 6789',
    language: 'en',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    created_at: '2026-01-12T09:30:00Z',
    updated_at: '2026-01-12T09:30:00Z',
  },
  {
    id: 'user-tariro-03',
    full_name: 'Tariro Kamwemba',
    phone: '+263 71 456 7890',
    language: 'nd',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    created_at: '2026-01-15T11:00:00Z',
    updated_at: '2026-01-15T11:00:00Z',
  },
  {
    id: 'user-tendai-04',
    full_name: 'Tendai Mutasa',
    phone: '+263 77 987 6543',
    language: 'sn',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    created_at: '2026-01-20T14:15:00Z',
    updated_at: '2026-01-20T14:15:00Z',
  },
];

// Initial seeded clubs representing real-world Zimbabwean use cases
const INITIAL_CLUBS: Club[] = [
  {
    id: 'club-harare-traders-01',
    name: 'Harare Traders Mukando',
    description: 'Monthly rotating savings pool for stall restocking and wholesale bulk purchases at Mbare Musika.',
    mode: 'rotating',
    currency: 'USD',
    contribution_amount: 50.00,
    frequency: 'monthly',
    early_exit_penalty_pct: 5.0,
    date_changes_used: 0,
    is_active: true,
    created_by: 'user-farai-01',
    created_at: '2026-01-10T10:00:00Z',
    updated_at: '2026-01-10T10:00:00Z',
  },
  {
    id: 'club-mbare-agri-02',
    name: 'Mbare Agribusiness ASCA',
    description: 'Partner-held accumulating savings for fertilizer, seed maize, and irrigation inputs with annual harvest share-out.',
    mode: 'partner_held',
    currency: 'ZiG',
    contribution_amount: 2000.00,
    frequency: 'weekly',
    early_exit_penalty_pct: 10.0,
    share_out_date: '2027-04-30',
    date_changes_used: 0,
    is_active: true,
    created_by: 'user-chipo-02',
    created_at: '2026-01-15T14:00:00Z',
    updated_at: '2026-01-15T14:00:00Z',
  },
  {
    id: 'club-bulawayo-traders-03',
    name: 'Bulawayo Cross-Border Chama',
    description: 'Fortnightly rotating ROSCA in South African Rand (ZAR) for cross-border stock replenishment and freight logistics.',
    mode: 'rotating',
    currency: 'ZAR',
    contribution_amount: 1000.00,
    frequency: 'fortnightly',
    early_exit_penalty_pct: 5.0,
    date_changes_used: 0,
    is_active: true,
    created_by: 'user-tariro-03',
    created_at: '2026-01-22T08:00:00Z',
    updated_at: '2026-01-22T08:00:00Z',
  },
];

const INITIAL_MEMBERS: Member[] = [
  // Club 1: Harare Traders (USD)
  {
    club_id: 'club-harare-traders-01',
    user_id: 'user-farai-01',
    role: 'organizer',
    status: 'active',
    payout_order: 1,
    joined_at: '2026-01-10T10:00:00Z',
  },
  {
    club_id: 'club-harare-traders-01',
    user_id: 'user-chipo-02',
    role: 'treasurer',
    status: 'active',
    payout_order: 2,
    joined_at: '2026-01-11T12:00:00Z',
  },
  {
    club_id: 'club-harare-traders-01',
    user_id: 'user-tariro-03',
    role: 'officer',
    status: 'active',
    payout_order: 3,
    joined_at: '2026-01-12T15:30:00Z',
  },
  {
    club_id: 'club-harare-traders-01',
    user_id: 'user-tendai-04',
    role: 'member',
    status: 'active',
    payout_order: 4,
    joined_at: '2026-01-14T09:00:00Z',
  },

  // Club 2: Mbare Agribusiness (ZiG)
  {
    club_id: 'club-mbare-agri-02',
    user_id: 'user-chipo-02',
    role: 'organizer',
    status: 'active',
    joined_at: '2026-01-15T14:00:00Z',
  },
  {
    club_id: 'club-mbare-agri-02',
    user_id: 'user-tariro-03',
    role: 'treasurer',
    status: 'active',
    joined_at: '2026-01-16T10:00:00Z',
  },
  {
    club_id: 'club-mbare-agri-02',
    user_id: 'user-farai-01',
    role: 'officer',
    status: 'active',
    joined_at: '2026-01-17T11:20:00Z',
  },
  {
    club_id: 'club-mbare-agri-02',
    user_id: 'user-tendai-04',
    role: 'member',
    status: 'active',
    joined_at: '2026-01-18T13:00:00Z',
  },

  // Club 3: Bulawayo Cross-Border (ZAR)
  {
    club_id: 'club-bulawayo-traders-03',
    user_id: 'user-tariro-03',
    role: 'organizer',
    status: 'active',
    payout_order: 1,
    joined_at: '2026-01-22T08:00:00Z',
  },
  {
    club_id: 'club-bulawayo-traders-03',
    user_id: 'user-chipo-02',
    role: 'treasurer',
    status: 'active',
    payout_order: 2,
    joined_at: '2026-01-23T09:00:00Z',
  },
  {
    club_id: 'club-bulawayo-traders-03',
    user_id: 'user-farai-01',
    role: 'officer',
    status: 'active',
    payout_order: 3,
    joined_at: '2026-01-24T10:00:00Z',
  },
  {
    club_id: 'club-bulawayo-traders-03',
    user_id: 'user-tendai-04',
    role: 'member',
    status: 'active',
    payout_order: 4,
    joined_at: '2026-01-25T11:00:00Z',
  },
];

const INITIAL_INVITES: ClubInvite[] = [
  {
    id: 'inv-harare-01',
    club_id: 'club-harare-traders-01',
    code: 'CR-8921',
    invited_by: 'user-farai-01',
    assigned_role: 'member',
    max_uses: 10,
    uses_count: 2,
    expires_at: '2027-01-01T00:00:00Z',
    is_revoked: false,
    created_at: '2026-01-11T10:00:00Z',
  },
  {
    id: 'inv-mbare-02',
    club_id: 'club-mbare-agri-02',
    code: 'CR-4419',
    invited_by: 'user-chipo-02',
    assigned_role: 'member',
    max_uses: 20,
    uses_count: 1,
    expires_at: '2027-01-01T00:00:00Z',
    is_revoked: false,
    created_at: '2026-01-16T12:00:00Z',
  },
  {
    id: 'inv-bulawayo-03',
    club_id: 'club-bulawayo-traders-03',
    code: 'CR-7722',
    invited_by: 'user-tariro-03',
    assigned_role: 'member',
    max_uses: 15,
    uses_count: 1,
    expires_at: '2027-01-01T00:00:00Z',
    is_revoked: false,
    created_at: '2026-01-23T14:00:00Z',
  },
];

const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'pay-001',
    club_id: 'club-harare-traders-01',
    member_id: 'user-farai-01',
    amount: 50.00,
    currency: 'USD',
    method: 'cash',
    reference: 'CSH-HRE-0101',
    paid_on: '2026-02-01',
    notes: 'Paid cash in person during monthly meeting at Mbare Musika.',
    status: 'confirmed',
    confirmed_by: 'user-chipo-02',
    confirmed_at: '2026-02-01T14:30:00Z',
    created_at: '2026-02-01T12:00:00Z',
  },
  {
    id: 'pay-002',
    club_id: 'club-harare-traders-01',
    member_id: 'user-chipo-02',
    amount: 50.00,
    currency: 'USD',
    method: 'innbucks',
    reference: 'IB-98234-A',
    paid_on: '2026-02-02',
    notes: 'InnBucks transfer directly to group authorized wallet.',
    status: 'confirmed',
    confirmed_by: 'user-farai-01',
    confirmed_at: '2026-02-02T16:00:00Z',
    created_at: '2026-02-02T15:10:00Z',
  },
  {
    id: 'pay-003',
    club_id: 'club-harare-traders-01',
    member_id: 'user-tariro-03',
    amount: 50.00,
    currency: 'USD',
    method: 'bank_transfer',
    reference: 'CBZ-REF-88912',
    paid_on: '2026-02-03',
    notes: 'CBZ Nostro account transfer for Cycle 1.',
    status: 'confirmed',
    confirmed_by: 'user-chipo-02',
    confirmed_at: '2026-02-03T18:00:00Z',
    created_at: '2026-02-03T17:00:00Z',
  },
  {
    id: 'pay-004',
    club_id: 'club-harare-traders-01',
    member_id: 'user-tendai-04',
    amount: 25.00,
    currency: 'USD',
    method: 'ecocash',
    reference: 'MP260204.0911.B821',
    paid_on: '2026-02-04',
    notes: 'Partial contribution (50% instalment) via EcoCash USD wallet.',
    status: 'pending',
    created_at: '2026-02-04T09:12:00Z',
  },
  {
    id: 'pay-005',
    club_id: 'club-mbare-agri-02',
    member_id: 'user-chipo-02',
    amount: 2000.00,
    currency: 'ZiG',
    method: 'ecocash',
    reference: 'MP260205.1012.C911',
    paid_on: '2026-02-05',
    notes: 'Weekly contribution paid via EcoCash ZiG.',
    status: 'confirmed',
    confirmed_by: 'user-tariro-03',
    confirmed_at: '2026-02-05T12:00:00Z',
    created_at: '2026-02-05T10:15:00Z',
  },
  {
    id: 'pay-008',
    club_id: 'club-bulawayo-traders-03',
    member_id: 'user-tariro-03',
    amount: 1000.00,
    currency: 'ZAR',
    method: 'cash',
    reference: 'ZAR-CSH-BYO-01',
    paid_on: '2026-02-08',
    notes: 'Rand cash handed over at Bulawayo depot.',
    status: 'confirmed',
    confirmed_by: 'user-chipo-02',
    confirmed_at: '2026-02-08T16:00:00Z',
    created_at: '2026-02-08T15:00:00Z',
  },
];

const INITIAL_PAYOUTS: Payout[] = [
  {
    id: 'payout-hre-01',
    club_id: 'club-harare-traders-01',
    recipient_id: 'user-farai-01',
    cycle_no: 1,
    amount: 200.00,
    currency: 'USD',
    scheduled_for: '2026-02-15',
    status: 'pending',
    created_at: '2026-02-01T10:00:00Z',
  },
];

const INITIAL_APPROVALS: Approval[] = [
  {
    id: 'appr-hre-01',
    club_id: 'club-harare-traders-01',
    kind: 'payout',
    target_id: 'payout-hre-01',
    proposed_value: {
      recipient: 'Farai Moyo',
      amount: 200.00,
      currency: 'USD',
      cycle: 1,
    },
    proposed_by: 'user-chipo-02',
    status: 'open',
    required_officer_votes: 2,
    created_at: '2026-02-05T09:00:00Z',
  },
];

const INITIAL_APPROVAL_VOTES: ApprovalVote[] = [
  {
    approval_id: 'appr-hre-01',
    voter_id: 'user-chipo-02',
    vote: 'yes',
    voted_at: '2026-02-05T09:05:00Z',
  },
];

const INITIAL_EXCHANGE_RATES: ExchangeRateEntry[] = [
  {
    id: 'rate-001',
    base_currency: 'USD',
    quote_currency: 'ZiG',
    rate: 28.50,
    source: 'Club Consensus Rate (Mbare)',
    recorded_by: 'user-chipo-02',
    effective_date: '2026-02-01',
    created_at: '2026-02-01T08:00:00Z',
  },
  {
    id: 'rate-002',
    base_currency: 'USD',
    quote_currency: 'ZAR',
    rate: 18.25,
    source: 'Interbank Standard',
    recorded_by: 'user-farai-01',
    effective_date: '2026-02-01',
    created_at: '2026-02-01T08:00:00Z',
  },
  {
    id: 'rate-003',
    base_currency: 'ZAR',
    quote_currency: 'ZiG',
    rate: 1.56,
    source: 'Cross-Border Trading Benchmark',
    recorded_by: 'user-tariro-03',
    effective_date: '2026-02-01',
    created_at: '2026-02-01T08:00:00Z',
  },
];

// Phase 3 Initial Seeds
const INITIAL_BALLOTS: Ballot[] = [
  {
    id: 'ballot-hre-01',
    club_id: 'club-harare-traders-01',
    title: 'Emergency Solidarity Cushion Allocation',
    description: 'Should the club adopt an optional 5% emergency solidarity fund reserve from Cycle 2 onwards to cover bereavement or market emergencies?',
    ballot_type: 'yes_no',
    options: ['Yes, Support Solidarity Cushion', 'No, Keep Fixed Pot Only'],
    deadline: '2027-06-30T23:59:59Z',
    status: 'active',
    created_by: 'user-farai-01',
    created_at: '2026-02-06T10:00:00Z',
  },
  {
    id: 'ballot-hre-02',
    club_id: 'club-harare-traders-01',
    title: 'Monthly Meeting Schedule & Venue',
    description: 'Preferred timing for physical verification and ledger audit sessions.',
    ballot_type: 'multiple_choice',
    options: ['First Sunday Afternoon', 'First Saturday Morning', 'WhatsApp Group Call'],
    deadline: '2027-07-15T23:59:59Z',
    status: 'active',
    created_by: 'user-chipo-02',
    created_at: '2026-02-07T14:00:00Z',
  },
];

const INITIAL_BALLOT_VOTES: BallotVote[] = [
  {
    ballot_id: 'ballot-hre-01',
    user_id: 'user-farai-01',
    selected_option: 'Yes, Support Solidarity Cushion',
    voted_at: '2026-02-06T10:30:00Z',
  },
  {
    ballot_id: 'ballot-hre-01',
    user_id: 'user-chipo-02',
    selected_option: 'Yes, Support Solidarity Cushion',
    voted_at: '2026-02-06T11:00:00Z',
  },
];

const INITIAL_DISPUTES: Dispute[] = [
  {
    id: 'disp-001',
    club_id: 'club-harare-traders-01',
    payment_id: 'pay-004',
    raised_by: 'user-tendai-04',
    assigned_to: 'user-chipo-02',
    title: 'Verification Delay on EcoCash USD Transfer',
    description: 'Paid $25 on 4 Feb via EcoCash ref MP260204.0911.B821. Seeking formal reconciliation by Treasurer.',
    evidence_note: 'EcoCash SMS confirmation received on 077 987 6543 at 09:12 AM.',
    status: 'under_review',
    created_at: '2026-02-04T12:00:00Z',
  },
];

const INITIAL_FRAUD_ALERTS: FraudAlert[] = [
  {
    id: 'alert-001',
    club_id: 'club-harare-traders-01',
    severity: 'info',
    alert_type: 'duplicate_reference',
    description: 'Duplicate reference detection heuristic intercepted an identical external cash receipt code. The second submission was safely blocked.',
    metadata: { reference: 'CSH-HRE-0101', attempted_amount: 50.00 },
    status: 'new',
    created_at: '2026-02-05T14:00:00Z',
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-001',
    user_id: 'user-farai-01',
    club_id: 'club-harare-traders-01',
    type: 'voting_deadline',
    title: 'Democratic Ballot Active',
    message: 'Referendum "Emergency Solidarity Cushion Allocation" is open for voting.',
    is_read: false,
    created_at: '2026-02-06T10:00:00Z',
  },
  {
    id: 'notif-002',
    user_id: 'user-chipo-02',
    club_id: 'club-harare-traders-01',
    type: 'dispute_update',
    title: 'Dispute Assigned',
    message: 'Tendai Mutasa reported a verification query regarding payment MP260204.0911.B821.',
    is_read: false,
    created_at: '2026-02-04T12:00:00Z',
  },
  {
    id: 'notif-003',
    user_id: 'user-tendai-04',
    club_id: 'club-harare-traders-01',
    type: 'general',
    title: 'Welcome to Harare Traders Mukando',
    message: 'Your membership is active. You can record payments, vote in ballots, and view digital receipts.',
    is_read: true,
    created_at: '2026-01-14T09:00:00Z',
  },
];

const INITIAL_REMINDER_CONFIGS: ReminderConfig[] = [
  {
    club_id: 'club-harare-traders-01',
    enabled: true,
    days_before_due: 3,
    notify_on_overdue: true,
    cadence: 'per_cycle',
    include_whatsapp_template: true,
    custom_message: 'Mhoro / Sawubona! Friendly reminder to log your USD Mukando contribution proof.',
    updated_by: 'user-farai-01',
    updated_at: '2026-02-01T08:00:00Z',
  },
  {
    club_id: 'club-mbare-agri-02',
    enabled: true,
    days_before_due: 2,
    notify_on_overdue: true,
    cadence: 'weekly',
    include_whatsapp_template: true,
    custom_message: 'Weekly ZiG/ZWG agribusiness savings cycle reminder. Partial micro-payments welcome.',
    updated_by: 'user-chipo-02',
    updated_at: '2026-02-01T08:00:00Z',
  },
  {
    club_id: 'club-bulawayo-traders-03',
    enabled: true,
    days_before_due: 3,
    notify_on_overdue: true,
    cadence: 'per_cycle',
    include_whatsapp_template: true,
    custom_message: 'Cross-border ZAR cycle check-in. Please upload proof when settled.',
    updated_by: 'user-tariro-03',
    updated_at: '2026-02-01T08:00:00Z',
  },
];

const STORAGE_KEYS = {
  CURRENT_USER_ID: 'chiround_current_user_id_v3',
  PROFILES: 'chiround_profiles_v3',
  CLUBS: 'chiround_clubs_v3',
  MEMBERS: 'chiround_members_v3',
  INVITES: 'chiround_invites_v3',
  PAYMENTS: 'chiround_payments_v3',
  PAYOUTS: 'chiround_payouts_v3',
  APPROVALS: 'chiround_approvals_v3',
  APPROVAL_VOTES: 'chiround_approval_votes_v3',
  EXCHANGE_RATES: 'chiround_exchange_rates_v3',
  BALLOTS: 'chiround_ballots_v3',
  BALLOT_VOTES: 'chiround_ballot_votes_v3',
  DISPUTES: 'chiround_disputes_v3',
  FRAUD_ALERTS: 'chiround_fraud_alerts_v3',
  NOTIFICATIONS: 'chiround_notifications_v3',
  HISTORY: 'chiround_history_v3',
  REMINDER_CONFIGS: 'chiround_reminder_configs_v4',
  OFFLINE_QUEUE: 'chiround_offline_queue_v4',
  OFFLINE_SIM_MODE: 'chiround_offline_sim_mode_v4',
};

class DataService {
  private currentUserId: string = 'user-farai-01';

  constructor() {
    this.initStorage();
  }

  private safeEnsureKey(key: string, defaultValue: unknown) {
    try {
      const existing = localStorage.getItem(key);
      if (existing === null) {
        localStorage.setItem(key, JSON.stringify(defaultValue));
        return;
      }
      JSON.parse(existing);
    } catch {
      localStorage.setItem(key, JSON.stringify(defaultValue));
    }
  }

  private initStorage() {
    this.safeEnsureKey(STORAGE_KEYS.PROFILES, TEST_PERSONAS);
    this.safeEnsureKey(STORAGE_KEYS.CLUBS, INITIAL_CLUBS);
    this.safeEnsureKey(STORAGE_KEYS.MEMBERS, INITIAL_MEMBERS);
    this.safeEnsureKey(STORAGE_KEYS.INVITES, INITIAL_INVITES);
    this.safeEnsureKey(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
    this.safeEnsureKey(STORAGE_KEYS.PAYOUTS, INITIAL_PAYOUTS);
    this.safeEnsureKey(STORAGE_KEYS.APPROVALS, INITIAL_APPROVALS);
    this.safeEnsureKey(STORAGE_KEYS.APPROVAL_VOTES, INITIAL_APPROVAL_VOTES);
    this.safeEnsureKey(STORAGE_KEYS.EXCHANGE_RATES, INITIAL_EXCHANGE_RATES);
    this.safeEnsureKey(STORAGE_KEYS.BALLOTS, INITIAL_BALLOTS);
    this.safeEnsureKey(STORAGE_KEYS.BALLOT_VOTES, INITIAL_BALLOT_VOTES);
    this.safeEnsureKey(STORAGE_KEYS.DISPUTES, INITIAL_DISPUTES);
    this.safeEnsureKey(STORAGE_KEYS.FRAUD_ALERTS, INITIAL_FRAUD_ALERTS);
    this.safeEnsureKey(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    this.safeEnsureKey(STORAGE_KEYS.REMINDER_CONFIGS, INITIAL_REMINDER_CONFIGS);
    this.safeEnsureKey(STORAGE_KEYS.OFFLINE_QUEUE, []);

    const savedUserId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
    if (savedUserId) {
      this.currentUserId = savedUserId;
    }

    let hasValidHistory = false;
    try {
      const rawHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (rawHistory) {
        JSON.parse(rawHistory);
        hasValidHistory = true;
      }
    } catch {
      hasValidHistory = false;
    }
    if (!hasValidHistory) {
      this.initGenesisLogs();
    }
  }

  private async initGenesisLogs() {
    const genesisLogs: HistoryLogEntry[] = [];
    const now = '2026-01-10T10:00:00Z';
    const h1 = await generateHistoryHash({
      prevHash: 'GENESIS',
      clubId: 'club-harare-traders-01',
      actorId: 'user-farai-01',
      action: 'CLUB_FOUNDED',
      details: { name: 'Harare Traders Mukando', mode: 'rotating', currency: 'USD' },
      createdAt: now,
    });

    genesisLogs.push({
      id: 1,
      club_id: 'club-harare-traders-01',
      actor_id: 'user-farai-01',
      action: 'CLUB_FOUNDED',
      details: { name: 'Harare Traders Mukando', mode: 'rotating', currency: 'USD' },
      prev_hash: 'GENESIS',
      hash: h1,
      created_at: now,
      actor_name: 'Farai Moyo',
    });

    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(genesisLogs));
  }

  getCurrentUser(): Profile {
    const profiles = this.getProfiles();
    const user = profiles.find(p => p.id === this.currentUserId);
    return user || profiles[0];
  }

  setCurrentUser(userId: string): Profile {
    const profiles = this.getProfiles();
    const user = profiles.find(p => p.id === userId);
    if (!user) throw new Error('User not found');
    this.currentUserId = user.id;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, user.id);
    return user;
  }

  getProfiles(): Profile[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILES);
    return raw ? JSON.parse(raw) : TEST_PERSONAS;
  }

  updateProfile(profile: Partial<Profile> & { id: string }): Profile {
    const profiles = this.getProfiles();
    const index = profiles.findIndex(p => p.id === profile.id);
    if (index === -1) throw new Error('Profile not found');
    
    profiles[index] = {
      ...profiles[index],
      ...profile,
      updated_at: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    return profiles[index];
  }

  createUser(fullName: string, phone: string, language: 'en' | 'sn' | 'nd'): Profile {
    const profiles = this.getProfiles();
    const newProfile: Profile = {
      id: `user-${Date.now()}`,
      full_name: fullName,
      phone,
      language,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    profiles.push(newProfile);
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    this.setCurrentUser(newProfile.id);
    return newProfile;
  }

  getClubsForCurrentUser(): Array<Club & { userRole: MemberRole | null; memberCount: number }> {
    const clubs: Club[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLUBS) || '[]');
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
    const currentId = this.currentUserId;

    return clubs
      .filter(club => {
        const isMember = members.some(m => m.club_id === club.id && m.user_id === currentId && m.status === 'active');
        const isCreator = club.created_by === currentId;
        return isMember || isCreator;
      })
      .map(club => {
        const membership = members.find(m => m.club_id === club.id && m.user_id === currentId && m.status === 'active');
        const memberCount = members.filter(m => m.club_id === club.id && m.status === 'active').length;
        return {
          ...club,
          userRole: membership?.role || (club.created_by === currentId ? 'organizer' : null),
          memberCount,
        };
      });
  }

  getClubById(clubId: string): Club | null {
    const clubs: Club[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLUBS) || '[]');
    return clubs.find(c => c.id === clubId) || null;
  }

  async createClub(params: {
    name: string;
    description?: string;
    mode: 'rotating' | 'partner_held';
    currency: CurrencyCode;
    contribution_amount: number;
    frequency: 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'custom';
    early_exit_penalty_pct: number;
    share_out_date?: string;
  }): Promise<Club> {
    const current = this.getCurrentUser();
    const clubs: Club[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLUBS) || '[]');
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');

    const newClubId = `club-${Date.now()}`;
    const newClub: Club = {
      id: newClubId,
      name: params.name.trim(),
      description: params.description?.trim(),
      mode: params.mode,
      currency: params.currency,
      contribution_amount: Number(params.contribution_amount),
      frequency: params.frequency,
      early_exit_penalty_pct: Number(params.early_exit_penalty_pct || 0),
      share_out_date: params.mode === 'partner_held' ? params.share_out_date : undefined,
      date_changes_used: 0,
      is_active: true,
      created_by: current.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const organizerMember: Member = {
      club_id: newClubId,
      user_id: current.id,
      role: 'organizer',
      status: 'active',
      payout_order: params.mode === 'rotating' ? 1 : undefined,
      joined_at: new Date().toISOString(),
    };

    clubs.push(newClub);
    members.push(organizerMember);

    localStorage.setItem(STORAGE_KEYS.CLUBS, JSON.stringify(clubs));
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));

    await this.appendHistoryLog({
      clubId: newClubId,
      actorId: current.id,
      action: 'CLUB_FOUNDED',
      details: {
        name: newClub.name,
        mode: newClub.mode,
        currency: newClub.currency,
        contribution_amount: newClub.contribution_amount,
        frequency: newClub.frequency,
      },
    });

    return newClub;
  }

  getClubMembers(clubId: string): Array<Member & { profile: Profile }> {
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
    const profiles = this.getProfiles();

    return members
      .filter(m => m.club_id === clubId && m.status === 'active')
      .map(m => {
        const prof = profiles.find(p => p.id === m.user_id) || {
          id: m.user_id,
          full_name: 'Unknown Member',
          phone: '',
          language: 'en' as const,
          created_at: '',
          updated_at: '',
        };
        return {
          ...m,
          profile: prof,
        };
      })
      .sort((a, b) => {
        const weight: Record<MemberRole, number> = {
          organizer: 4,
          treasurer: 3,
          officer: 2,
          member: 1,
        };
        return weight[b.role] - weight[a.role];
      });
  }

  async updateMemberRole(clubId: string, targetUserId: string, newRole: MemberRole): Promise<void> {
    const current = this.getCurrentUser();
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
    
    const requester = members.find(m => m.club_id === clubId && m.user_id === current.id && m.status === 'active');
    if (!requester || requester.role !== 'organizer') {
      throw new Error('Unauthorized: Only the club Chairman has authority to reassign roles.');
    }

    if (newRole !== 'organizer') {
      const activeOrganizers = members.filter(m => m.club_id === clubId && m.role === 'organizer' && m.status === 'active');
      if (activeOrganizers.length === 1 && activeOrganizers[0].user_id === targetUserId) {
        throw new Error('Rule Violation: A club must maintain at least one active Chairman.');
      }
    }

    const memberIndex = members.findIndex(m => m.club_id === clubId && m.user_id === targetUserId && m.status === 'active');
    if (memberIndex === -1) throw new Error('Member not found in this club');

    const previousRole = members[memberIndex].role;
    members[memberIndex].role = newRole;
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));

    await this.appendHistoryLog({
      clubId,
      actorId: current.id,
      action: 'ROLE_MODIFIED',
      details: {
        targetUserId,
        previousRole,
        newRole,
      },
    });
  }

  // Invitation Engine
  getClubInvites(clubId: string): ClubInvite[] {
    const invites: ClubInvite[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.INVITES) || '[]');
    return invites.filter(inv => inv.club_id === clubId && !inv.is_revoked);
  }

  async createInvite(clubId: string, role: 'member' | 'treasurer' | 'officer' = 'member'): Promise<ClubInvite> {
    const current = this.getCurrentUser();
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');

    const requester = members.find(m => m.club_id === clubId && m.user_id === current.id && m.status === 'active');
    if (!requester || (requester.role !== 'organizer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only Loss Control Officers or the Chairman can generate club invitations.');
    }

    const invites: ClubInvite[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.INVITES) || '[]');
    const randomCode = `CR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInvite: ClubInvite = {
      id: `inv-${Date.now()}`,
      club_id: clubId,
      code: randomCode,
      invited_by: current.id,
      assigned_role: role,
      max_uses: 20,
      uses_count: 0,
      expires_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      is_revoked: false,
      created_at: new Date().toISOString(),
    };

    invites.push(newInvite);
    localStorage.setItem(STORAGE_KEYS.INVITES, JSON.stringify(invites));

    await this.appendHistoryLog({
      clubId,
      actorId: current.id,
      action: 'INVITE_GENERATED',
      details: {
        code: newInvite.code,
        assigned_role: newInvite.assigned_role,
        max_uses: newInvite.max_uses,
      },
    });

    return newInvite;
  }

  async joinClubByCode(code: string): Promise<{ club: Club; role: MemberRole }> {
    const cleanCode = code.trim().toUpperCase();
    const current = this.getCurrentUser();
    const invites: ClubInvite[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.INVITES) || '[]');
    const clubs: Club[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLUBS) || '[]');
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');

    const invite = invites.find(inv => inv.code.toUpperCase() === cleanCode && !inv.is_revoked);
    if (!invite) throw new Error('Invalid invite code. Please check with your club officer.');
    if (new Date(invite.expires_at) < new Date()) throw new Error('This invitation has expired.');
    if (invite.uses_count >= invite.max_uses) throw new Error('This invitation link has reached its maximum allowed uses.');

    const club = clubs.find(c => c.id === invite.club_id);
    if (!club) throw new Error('Club associated with this invitation was not found.');

    const existing = members.find(m => m.club_id === club.id && m.user_id === current.id);
    if (existing && existing.status === 'active') throw new Error('You are already an active member of this club.');

    const nextPayoutOrder = members.filter(m => m.club_id === club.id && m.status === 'active').length + 1;
    const newMember: Member = {
      club_id: club.id,
      user_id: current.id,
      role: invite.assigned_role,
      status: 'active',
      payout_order: club.mode === 'rotating' ? nextPayoutOrder : undefined,
      joined_at: new Date().toISOString(),
    };

    if (existing) {
      existing.status = 'active';
      existing.role = invite.assigned_role;
    } else {
      members.push(newMember);
    }

    invite.uses_count += 1;
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
    localStorage.setItem(STORAGE_KEYS.INVITES, JSON.stringify(invites));

    await this.appendHistoryLog({
      clubId: club.id,
      actorId: current.id,
      action: 'MEMBER_JOINED',
      details: {
        userName: current.full_name,
        role: newMember.role,
        viaInviteCode: invite.code,
      },
    });

    return { club, role: newMember.role };
  }

  // =========================================================================
  // FINANCIAL ENGINE METHODS (Preserved & Enhanced)
  // =========================================================================

  getClubPayments(clubId: string): Payment[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
    const payments: Payment[] = raw ? JSON.parse(raw) : [];
    const profiles = this.getProfiles();

    return payments
      .filter(p => p.club_id === clubId)
      .map(p => ({
        ...p,
        member: profiles.find(pr => pr.id === p.member_id),
        confirmer: p.confirmed_by ? profiles.find(pr => pr.id === p.confirmed_by) : undefined,
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async recordPayment(params: {
    clubId: string;
    amount: number;
    method: PaymentMethod;
    reference: string;
    paidOn: string;
    notes?: string;
    idempotencyKey?: string;
  }): Promise<Payment> {
    const current = this.getCurrentUser();
    const club = this.getClubById(params.clubId);
    if (!club) throw new Error('Club not found.');

    const cleanRef = params.reference.trim();
    if (!cleanRef) throw new Error('A transaction reference code is required.');

    const payments: Payment[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');

    // Idempotency guard for safe offline-to-online synchronization
    if (params.idempotencyKey) {
      const existingByKey = payments.find(p => p.idempotency_key === params.idempotencyKey);
      if (existingByKey) {
        return existingByKey;
      }
    }

    // Duplicate reference check for this club
    const isDuplicate = payments.some(
      p => p.club_id === params.clubId && p.reference.toLowerCase() === cleanRef.toLowerCase()
    );
    if (isDuplicate) {
      // Trigger Smart Fraud Advisory Alert
      this.createFraudAlert({
        clubId: params.clubId,
        severity: 'warning',
        alertType: 'duplicate_reference',
        description: `Duplicate reference code "${cleanRef}" submitted by member. Submission was blocked.`,
        suspectUserId: current.id,
        metadata: { attempted_reference: cleanRef, attempted_amount: params.amount },
      });
      throw new Error(`Transaction reference "${cleanRef}" has already been recorded for this club.`);
    }

    // Heuristic: Check for aberrant contribution amounts (>= 5x normal target)
    if (params.amount >= Number(club.contribution_amount) * 5) {
      this.createFraudAlert({
        clubId: params.clubId,
        severity: 'info',
        alertType: 'aberrant_amount',
        description: `Unusually high contribution (${club.currency} ${params.amount}) submitted by ${current.full_name}. Target is ${club.contribution_amount}.`,
        suspectUserId: current.id,
        metadata: { amount: params.amount, target: club.contribution_amount },
      });
    }

    const idempotencyKey = params.idempotencyKey || `idem-${params.clubId}-${current.id}-${cleanRef}-${Date.now()}`;
    const newPayment: Payment = {
      id: `pay-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      club_id: params.clubId,
      member_id: current.id,
      amount: Number(params.amount),
      currency: club.currency,
      method: params.method,
      reference: cleanRef,
      paid_on: params.paidOn,
      notes: params.notes?.trim(),
      status: 'pending',
      idempotency_key: idempotencyKey,
      created_at: new Date().toISOString(),
    };

    payments.push(newPayment);
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'PAYMENT_RECORDED',
      details: {
        paymentId: newPayment.id,
        amount: newPayment.amount,
        currency: newPayment.currency,
        method: newPayment.method,
        reference: newPayment.reference,
        status: 'pending',
        idempotencyKey,
      },
    });

    return newPayment;
  }

  async confirmPayment(paymentId: string): Promise<Payment> {
    const current = this.getCurrentUser();
    const payments: Payment[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) throw new Error('Payment not found.');

    const members = this.getClubMembers(payment.club_id);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'treasurer' && requester.role !== 'organizer')) {
      throw new Error('Unauthorized: Only a designated Treasurer or Chairman can verify payments.');
    }

    payment.status = 'confirmed';
    payment.confirmed_by = current.id;
    payment.confirmed_at = new Date().toISOString();

    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));

    await this.appendHistoryLog({
      clubId: payment.club_id,
      actorId: current.id,
      action: 'PAYMENT_CONFIRMED',
      details: {
        paymentId: payment.id,
        memberId: payment.member_id,
        amount: payment.amount,
        currency: payment.currency,
        reference: payment.reference,
      },
    });

    this.addNotification({
      userId: payment.member_id,
      clubId: payment.club_id,
      type: 'general',
      title: 'Payment Confirmed',
      message: `Your payment of ${payment.currency} ${Number(payment.amount).toFixed(2)} (Ref: ${payment.reference}) has been confirmed by the Treasurer.`,
    });

    return payment;
  }

  async rejectPayment(paymentId: string, reason: string): Promise<Payment> {
    const current = this.getCurrentUser();
    const payments: Payment[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) throw new Error('Payment not found.');

    const members = this.getClubMembers(payment.club_id);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'treasurer' && requester.role !== 'organizer')) {
      throw new Error('Unauthorized: Only a designated Treasurer or Chairman can reject payments.');
    }

    payment.status = 'rejected';
    payment.rejection_reason = reason.trim() || 'Payment details could not be verified by Treasurer.';
    payment.confirmed_by = current.id;
    payment.confirmed_at = new Date().toISOString();

    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));

    await this.appendHistoryLog({
      clubId: payment.club_id,
      actorId: current.id,
      action: 'PAYMENT_REJECTED',
      details: {
        paymentId: payment.id,
        memberId: payment.member_id,
        amount: payment.amount,
        reason: payment.rejection_reason,
      },
    });

    this.addNotification({
      userId: payment.member_id,
      clubId: payment.club_id,
      type: 'general',
      title: 'Payment Rejected by Treasurer',
      message: `Your contribution claim (Ref: ${payment.reference}) was rejected. Reason: ${payment.rejection_reason}`,
    });

    return payment;
  }

  getMemberStatement(clubId: string, memberId: string): MemberFinancialStatement {
    const club = this.getClubById(clubId);
    const profiles = this.getProfiles();
    const memberProfile = profiles.find(p => p.id === memberId);
    const allPayments = this.getClubPayments(clubId);
    const memberPayments = allPayments.filter(p => p.member_id === memberId);

    const targetAmount = club ? Number(club.contribution_amount) : 0;
    const confirmedPaid = memberPayments
      .filter(p => p.status === 'confirmed')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const pendingPaid = memberPayments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const expected = targetAmount;
    const arrears = Math.max(0, expected - confirmedPaid);

    return {
      member_id: memberId,
      full_name: memberProfile?.full_name || 'Member',
      expected_contributions: expected,
      confirmed_contributions: confirmedPaid,
      pending_contributions: pendingPaid,
      outstanding_balance: arrears,
      payouts_received: 0,
      currency: club?.currency || 'USD',
      payments: memberPayments,
    };
  }

  getClubFinancialSummary(clubId: string): {
    totalPot: number;
    confirmedTotal: number;
    pendingTotal: number;
    pendingCount: number;
    currency: CurrencyCode;
    memberBalances: Array<{
      member: Profile;
      role: MemberRole;
      confirmed: number;
      pending: number;
      arrears: number;
      projectedShare: number;
    }>;
  } {
    const club = this.getClubById(clubId);
    const members = this.getClubMembers(clubId);
    const payments = this.getClubPayments(clubId);

    const currency: CurrencyCode = club?.currency || 'USD';
    const targetPerMember = club ? Number(club.contribution_amount) : 0;

    const confirmedTotal = payments
      .filter(p => p.status === 'confirmed')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const pendingPayments = payments.filter(p => p.status === 'pending');
    const pendingTotal = pendingPayments.reduce((sum, p) => sum + Number(p.amount), 0);
    const pendingCount = pendingPayments.length;

    const memberBalances = members.map(m => {
      const mPayments = payments.filter(p => p.member_id === m.user_id);
      const confirmed = mPayments
        .filter(p => p.status === 'confirmed')
        .reduce((sum, p) => sum + Number(p.amount), 0);
      const pending = mPayments
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + Number(p.amount), 0);

      const arrears = Math.max(0, targetPerMember - confirmed);

      let projectedShare = 0;
      if (confirmedTotal > 0) {
        projectedShare = Math.round((confirmed / confirmedTotal) * confirmedTotal * 100) / 100;
      }

      return {
        member: m.profile,
        role: m.role,
        confirmed,
        pending,
        arrears,
        projectedShare,
      };
    });

    return {
      totalPot: confirmedTotal,
      confirmedTotal,
      pendingTotal,
      pendingCount,
      currency,
      memberBalances,
    };
  }

  getPayouts(clubId: string): Payout[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PAYOUTS);
    const payouts: Payout[] = raw ? JSON.parse(raw) : [];
    const profiles = this.getProfiles();
    return payouts
      .filter(p => p.club_id === clubId)
      .map(p => ({
        ...p,
        recipient: profiles.find(pr => pr.id === p.recipient_id),
      }));
  }

  getApprovals(clubId: string): Array<Approval & { votes: ApprovalVote[]; yesVotesCount: number }> {
    const rawA = localStorage.getItem(STORAGE_KEYS.APPROVALS);
    const approvals: Approval[] = rawA ? JSON.parse(rawA) : [];
    const rawV = localStorage.getItem(STORAGE_KEYS.APPROVAL_VOTES);
    const votes: ApprovalVote[] = rawV ? JSON.parse(rawV) : [];
    const profiles = this.getProfiles();

    return approvals
      .filter(a => a.club_id === clubId)
      .map(a => {
        const aVotes = votes
          .filter(v => v.approval_id === a.id)
          .map(v => ({
            ...v,
            voter: profiles.find(p => p.id === v.voter_id),
          }));
        const yesCount = aVotes.filter(v => v.vote === 'yes').length;
        return {
          ...a,
          proposer: profiles.find(p => p.id === a.proposed_by),
          votes: aVotes,
          yesVotesCount: yesCount,
        };
      });
  }

  async castApprovalVote(approvalId: string, vote: 'yes' | 'no'): Promise<void> {
    const current = this.getCurrentUser();
    const approvals: Approval[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPROVALS) || '[]');
    const approval = approvals.find(a => a.id === approvalId);
    if (!approval) throw new Error('Approval request not found.');

    const members = this.getClubMembers(approval.club_id);
    const officer = members.find(m => m.user_id === current.id);
    if (!officer || (officer.role !== 'officer' && officer.role !== 'organizer' && officer.role !== 'treasurer')) {
      throw new Error('Unauthorized: Only designated Loss Control Officers, Treasurer, or the Chairman can cast approval votes.');
    }

    const votes: ApprovalVote[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPROVAL_VOTES) || '[]');
    const existingIndex = votes.findIndex(v => v.approval_id === approvalId && v.voter_id === current.id);

    if (existingIndex !== -1) {
      votes[existingIndex].vote = vote;
      votes[existingIndex].voted_at = new Date().toISOString();
    } else {
      votes.push({
        approval_id: approvalId,
        voter_id: current.id,
        vote,
        voted_at: new Date().toISOString(),
      });
    }

    localStorage.setItem(STORAGE_KEYS.APPROVAL_VOTES, JSON.stringify(votes));

    const yesVotes = votes.filter(v => v.approval_id === approvalId && v.vote === 'yes');
    if (yesVotes.length >= approval.required_officer_votes) {
      approval.status = 'passed';
      localStorage.setItem(STORAGE_KEYS.APPROVALS, JSON.stringify(approvals));

      if (approval.kind === 'payout' && approval.target_id) {
        const payouts: Payout[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYOUTS) || '[]');
        const payout = payouts.find(p => p.id === approval.target_id);
        if (payout) {
          payout.status = 'approved';
          localStorage.setItem(STORAGE_KEYS.PAYOUTS, JSON.stringify(payouts));
          this.addNotification({
            userId: payout.recipient_id,
            clubId: approval.club_id,
            type: 'payout_update',
            title: 'Payout Approved (2-Officer Signoff)',
            message: `Your payout of ${payout.currency} ${Number(payout.amount).toFixed(2)} (Cycle ${payout.cycle_no}) reached 2-officer approval.`,
          });
        }
      }

      await this.appendHistoryLog({
        clubId: approval.club_id,
        actorId: current.id,
        action: 'TWO_OFFICER_APPROVAL_PASSED',
        details: {
          approvalId: approval.id,
          kind: approval.kind,
          officersApproved: yesVotes.map(v => v.voter_id),
        },
      });
    }
  }

  async proposePayout(params: {
    clubId: string;
    recipientId: string;
    amount: number;
    cycleNo: number;
    scheduledFor: string;
    notes?: string;
  }): Promise<{ payout: Payout; approval: Approval }> {
    const current = this.getCurrentUser();
    const club = this.getClubById(params.clubId);
    if (!club) throw new Error('Club not found.');

    const members = this.getClubMembers(params.clubId);
    const actorMembership = members.find(m => m.user_id === current.id);
    if (
      !actorMembership ||
      (actorMembership.role !== 'organizer' &&
        actorMembership.role !== 'treasurer' &&
        actorMembership.role !== 'officer')
    ) {
      throw new Error('Unauthorized: Only the Chairman, Treasurer, or Loss Control Officer can propose a payout release.');
    }

    const recipient = members.find(m => m.user_id === params.recipientId);
    if (!recipient) {
      throw new Error('Selected recipient is not an active member of this club.');
    }

    const numericAmount = Number(params.amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      throw new Error('Please enter a valid payment amount greater than zero.');
    }

    const now = new Date().toISOString();
    const payoutId = `payout-${Date.now()}`;
    const approvalId = `approval-${Date.now()}`;

    const newPayout: Payout = {
      id: payoutId,
      club_id: club.id,
      recipient_id: params.recipientId,
      cycle_no: Math.max(1, Math.floor(Number(params.cycleNo) || 1)),
      amount: Math.round(numericAmount * 100) / 100,
      currency: club.currency,
      scheduled_for: params.scheduledFor || now.split('T')[0],
      status: 'pending',
      created_at: now,
    };

    const newApproval: Approval = {
      id: approvalId,
      club_id: club.id,
      kind: 'payout',
      target_id: payoutId,
      proposed_value: {
        amount: newPayout.amount,
        currency: club.currency,
        recipient_id: params.recipientId,
        recipient_name: recipient.profile?.full_name || 'Member',
        cycle_no: newPayout.cycle_no,
        notes: params.notes?.trim() || '',
      },
      proposed_by: current.id,
      status: 'open',
      required_officer_votes: 2,
      created_at: now,
    };

    const payouts: Payout[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYOUTS) || '[]');
    payouts.push(newPayout);
    localStorage.setItem(STORAGE_KEYS.PAYOUTS, JSON.stringify(payouts));

    const approvals: Approval[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPROVALS) || '[]');
    approvals.push(newApproval);
    localStorage.setItem(STORAGE_KEYS.APPROVALS, JSON.stringify(approvals));

    // Proposer signs as 1st officer approval; a second distinct officer must confirm.
    const votes: ApprovalVote[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPROVAL_VOTES) || '[]');
    votes.push({
      approval_id: approvalId,
      voter_id: current.id,
      vote: 'yes',
      voted_at: now,
    });
    localStorage.setItem(STORAGE_KEYS.APPROVAL_VOTES, JSON.stringify(votes));

    await this.appendHistoryLog({
      clubId: club.id,
      actorId: current.id,
      action: 'PAYOUT_PROPOSED',
      details: {
        payoutId,
        approvalId,
        recipientId: params.recipientId,
        amount: newPayout.amount,
        currency: club.currency,
        cycleNo: newPayout.cycle_no,
      },
    });

    // Notify other officers to co-sign
    members
      .filter(
        m =>
          m.user_id !== current.id &&
          (m.role === 'organizer' || m.role === 'treasurer' || m.role === 'officer')
      )
      .forEach(m => {
        this.addNotification({
          userId: m.user_id,
          clubId: club.id,
          type: 'payout_update',
          title: 'Second Signature Needed for Payout',
          message: `${current.full_name} proposed releasing ${club.currency} ${newPayout.amount.toFixed(2)} to ${recipient.profile?.full_name || 'Member'} (Cycle ${newPayout.cycle_no}).`,
        });
      });

    // Notify recipient if different from proposer
    if (params.recipientId !== current.id) {
      this.addNotification({
        userId: params.recipientId,
        clubId: club.id,
        type: 'payout_update',
        title: 'Payout Release Proposed',
        message: `A payout of ${club.currency} ${newPayout.amount.toFixed(2)} has been queued for 2-officer approval.`,
      });
    }

    return { payout: newPayout, approval: newApproval };
  }

  getExchangeRates(clubId?: string): ExchangeRateEntry[] {
    const raw = localStorage.getItem(STORAGE_KEYS.EXCHANGE_RATES);
    const rates: ExchangeRateEntry[] = raw ? JSON.parse(raw) : [];
    const profiles = this.getProfiles();

    return rates
      .filter(r => !clubId || !r.club_id || r.club_id === clubId)
      .map(r => ({
        ...r,
        recorder: profiles.find(p => p.id === r.recorded_by),
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async recordExchangeRate(params: {
    clubId?: string;
    baseCurrency: CurrencyCode;
    quoteCurrency: CurrencyCode;
    rate: number;
    source: string;
  }): Promise<ExchangeRateEntry> {
    const current = this.getCurrentUser();
    const rates: ExchangeRateEntry[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.EXCHANGE_RATES) || '[]');

    const newRate: ExchangeRateEntry = {
      id: `rate-${Date.now()}`,
      club_id: params.clubId,
      base_currency: params.baseCurrency,
      quote_currency: params.quoteCurrency,
      rate: Number(params.rate),
      source: params.source.trim(),
      recorded_by: current.id,
      effective_date: new Date().toISOString().split('T')[0],
      created_at: new Date().toISOString(),
    };

    rates.push(newRate);
    localStorage.setItem(STORAGE_KEYS.EXCHANGE_RATES, JSON.stringify(rates));

    if (params.clubId) {
      await this.appendHistoryLog({
        clubId: params.clubId,
        actorId: current.id,
        action: 'EXCHANGE_RATE_RECORDED',
        details: {
          base: newRate.base_currency,
          quote: newRate.quote_currency,
          rate: newRate.rate,
          source: newRate.source,
        },
      });
    }

    return newRate;
  }

  // =========================================================================
  // PHASE 3: THE TRUST & GOVERNANCE ENGINE METHODS
  // =========================================================================

  // 1. Democratic Voting System
  getClubBallots(clubId: string): Array<Ballot & { votes: BallotVote[]; totalVotes: number; userHasVoted: boolean }> {
    const rawB = localStorage.getItem(STORAGE_KEYS.BALLOTS);
    const ballots: Ballot[] = rawB ? JSON.parse(rawB) : [];
    const rawV = localStorage.getItem(STORAGE_KEYS.BALLOT_VOTES);
    const votes: BallotVote[] = rawV ? JSON.parse(rawV) : [];
    const profiles = this.getProfiles();
    const currentId = this.currentUserId;

    return ballots
      .filter(b => b.club_id === clubId)
      .map(b => {
        const bVotes = votes.filter(v => v.ballot_id === b.id).map(v => ({
          ...v,
          voter: profiles.find(p => p.id === v.user_id),
        }));
        const userHasVoted = bVotes.some(v => v.user_id === currentId);
        return {
          ...b,
          creator: profiles.find(p => p.id === b.created_by),
          votes: bVotes,
          totalVotes: bVotes.length,
          userHasVoted,
        };
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async createBallot(params: {
    clubId: string;
    title: string;
    description: string;
    ballotType: 'yes_no' | 'multiple_choice';
    options: string[];
    deadline: string;
  }): Promise<Ballot> {
    const current = this.getCurrentUser();
    const members = this.getClubMembers(params.clubId);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'organizer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only club officials can establish new referendums or ballots.');
    }

    const ballots: Ballot[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.BALLOTS) || '[]');
    const newBallot: Ballot = {
      id: `ballot-${Date.now()}`,
      club_id: params.clubId,
      title: params.title.trim(),
      description: params.description.trim(),
      ballot_type: params.ballotType,
      options: params.options.filter(o => o.trim().length > 0),
      deadline: params.deadline,
      status: 'active',
      created_by: current.id,
      created_at: new Date().toISOString(),
    };

    ballots.push(newBallot);
    localStorage.setItem(STORAGE_KEYS.BALLOTS, JSON.stringify(ballots));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'BALLOT_CREATED',
      details: {
        ballotId: newBallot.id,
        title: newBallot.title,
        deadline: newBallot.deadline,
      },
    });

    // Notify members of new referendum
    members.forEach(m => {
      this.addNotification({
        userId: m.user_id,
        clubId: params.clubId,
        type: 'voting_deadline',
        title: 'New Democratic Ballot Open',
        message: `"${newBallot.title}" is open for member voting until ${new Date(newBallot.deadline).toLocaleDateString()}.`,
      });
    });

    return newBallot;
  }

  async castBallotVote(ballotId: string, selectedOption: string): Promise<void> {
    const current = this.getCurrentUser();
    const ballots: Ballot[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.BALLOTS) || '[]');
    const ballot = ballots.find(b => b.id === ballotId);
    if (!ballot) throw new Error('Ballot not found.');

    if (ballot.status === 'closed' || new Date(ballot.deadline) < new Date()) {
      throw new Error('Voting for this ballot has officially closed.');
    }

    const members = this.getClubMembers(ballot.club_id);
    const isMember = members.some(m => m.user_id === current.id && m.status === 'active');
    if (!isMember) throw new Error('Unauthorized: Only active club members can cast ballot votes.');

    const votes: BallotVote[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.BALLOT_VOTES) || '[]');
    const alreadyVoted = votes.some(v => v.ballot_id === ballotId && v.user_id === current.id);
    if (alreadyVoted) {
      throw new Error('Duplicate vote prevented: You have already cast your vote in this referendum.');
    }

    votes.push({
      ballot_id: ballotId,
      user_id: current.id,
      selected_option: selectedOption,
      voted_at: new Date().toISOString(),
    });

    localStorage.setItem(STORAGE_KEYS.BALLOT_VOTES, JSON.stringify(votes));

    await this.appendHistoryLog({
      clubId: ballot.club_id,
      actorId: current.id,
      action: 'BALLOT_VOTE_CAST',
      details: {
        ballotId: ballot.id,
        selectedOption,
      },
    });
  }

  // 2. Dispute Resolution
  getClubDisputes(clubId: string): Dispute[] {
    const raw = localStorage.getItem(STORAGE_KEYS.DISPUTES);
    const disputes: Dispute[] = raw ? JSON.parse(raw) : [];
    const profiles = this.getProfiles();
    const payments = this.getClubPayments(clubId);

    return disputes
      .filter(d => d.club_id === clubId)
      .map(d => ({
        ...d,
        raiser: profiles.find(p => p.id === d.raised_by),
        assignee: d.assigned_to ? profiles.find(p => p.id === d.assigned_to) : undefined,
        resolver: d.resolved_by ? profiles.find(p => p.id === d.resolved_by) : undefined,
        payment: d.payment_id ? payments.find(p => p.id === d.payment_id) : undefined,
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async fileDispute(params: {
    clubId: string;
    paymentId?: string;
    title: string;
    description: string;
    evidenceNote?: string;
  }): Promise<Dispute> {
    const current = this.getCurrentUser();
    const members = this.getClubMembers(params.clubId);
    const isMember = members.some(m => m.user_id === current.id);
    if (!isMember) throw new Error('Unauthorized: Only active club members can raise disputes.');

    // Assign automatically to Treasurer or Organizer
    const treasurer = members.find(m => m.role === 'treasurer') || members.find(m => m.role === 'organizer');

    const disputes: Dispute[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISPUTES) || '[]');
    const newDispute: Dispute = {
      id: `disp-${Date.now()}`,
      club_id: params.clubId,
      payment_id: params.paymentId,
      raised_by: current.id,
      assigned_to: treasurer?.user_id,
      title: params.title.trim(),
      description: params.description.trim(),
      evidence_note: params.evidenceNote?.trim(),
      status: 'open',
      created_at: new Date().toISOString(),
    };

    disputes.push(newDispute);
    localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'DISPUTE_FILED',
      details: {
        disputeId: newDispute.id,
        title: newDispute.title,
        paymentId: newDispute.payment_id,
      },
    });

    if (treasurer) {
      this.addNotification({
        userId: treasurer.user_id,
        clubId: params.clubId,
        type: 'dispute_update',
        title: 'New Member Dispute Assigned',
        message: `${current.full_name} reported a dispute: "${newDispute.title}". Please review evidence.`,
      });
    }

    return newDispute;
  }

  async resolveDispute(disputeId: string, status: DisputeStatus, resolutionNotes: string): Promise<Dispute> {
    const current = this.getCurrentUser();
    const disputes: Dispute[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISPUTES) || '[]');
    const dispute = disputes.find(d => d.id === disputeId);
    if (!dispute) throw new Error('Dispute not found.');

    const members = this.getClubMembers(dispute.club_id);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'treasurer' && requester.role !== 'organizer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only an appointed club official can resolve disputes.');
    }

    dispute.status = status;
    dispute.resolution_notes = resolutionNotes.trim();
    dispute.resolved_by = current.id;
    dispute.resolved_at = new Date().toISOString();

    localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));

    await this.appendHistoryLog({
      clubId: dispute.club_id,
      actorId: current.id,
      action: 'DISPUTE_RESOLVED',
      details: {
        disputeId: dispute.id,
        resolutionStatus: status,
        resolutionNotes: dispute.resolution_notes,
      },
    });

    this.addNotification({
      userId: dispute.raised_by,
      clubId: dispute.club_id,
      type: 'dispute_update',
      title: `Dispute ${status === 'resolved' ? 'Resolved' : 'Updated'}`,
      message: `Your dispute "${dispute.title}" was resolved by ${current.full_name}: ${dispute.resolution_notes}`,
    });

    return dispute;
  }

  // 3. Smart Fraud Alerts (Advisory Only)
  getClubFraudAlerts(clubId: string): FraudAlert[] {
    const raw = localStorage.getItem(STORAGE_KEYS.FRAUD_ALERTS);
    const alerts: FraudAlert[] = raw ? JSON.parse(raw) : [];
    const profiles = this.getProfiles();

    return alerts
      .filter(a => a.club_id === clubId)
      .map(a => ({
        ...a,
        suspect_user: a.suspect_user_id ? profiles.find(p => p.id === a.suspect_user_id) : undefined,
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  createFraudAlert(params: {
    clubId: string;
    severity: FraudSeverity;
    alertType: 'duplicate_reference' | 'rapid_submissions' | 'aberrant_amount' | 'failed_auth' | 'unauthorized_attempt';
    description: string;
    suspectUserId?: string;
    metadata?: Record<string, unknown>;
  }): FraudAlert {
    const alerts: FraudAlert[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.FRAUD_ALERTS) || '[]');
    const newAlert: FraudAlert = {
      id: `alert-${Date.now()}`,
      club_id: params.clubId,
      severity: params.severity,
      alert_type: params.alertType,
      description: params.description,
      suspect_user_id: params.suspectUserId,
      metadata: params.metadata || {},
      status: 'new',
      created_at: new Date().toISOString(),
    };

    alerts.push(newAlert);
    localStorage.setItem(STORAGE_KEYS.FRAUD_ALERTS, JSON.stringify(alerts));

    // Notify officers
    const members = this.getClubMembers(params.clubId);
    const officers = members.filter(m => m.role === 'organizer' || m.role === 'treasurer' || m.role === 'officer');
    officers.forEach(o => {
      this.addNotification({
        userId: o.user_id,
        clubId: params.clubId,
        type: 'fraud_alert',
        title: `Advisory Alert: ${params.alertType.replace('_', ' ').toUpperCase()}`,
        message: params.description,
      });
    });

    return newAlert;
  }

  async clearFraudAlert(alertId: string): Promise<void> {
    const current = this.getCurrentUser();
    const alerts: FraudAlert[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.FRAUD_ALERTS) || '[]');
    const alert = alerts.find(a => a.id === alertId);
    if (!alert) return;

    alert.status = 'cleared';
    alert.resolved_by = current.id;
    alert.resolved_at = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.FRAUD_ALERTS, JSON.stringify(alerts));

    await this.appendHistoryLog({
      clubId: alert.club_id,
      actorId: current.id,
      action: 'FRAUD_ALERT_CLEARED',
      details: { alertId: alert.id, type: alert.alert_type },
    });
  }

  // 4. Financial Transparency & Export
  getClubTransparencyReport(clubId: string): TransparencyReport {
    const club = this.getClubById(clubId);
    const members = this.getClubMembers(clubId);
    const payments = this.getClubPayments(clubId);
    const payouts = this.getPayouts(clubId);
    const disputes = this.getClubDisputes(clubId);
    const ballots = this.getClubBallots(clubId);

    const verifiedTotal = payments
      .filter(p => p.status === 'confirmed')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const approvedPayoutsTotal = payouts
      .filter(p => p.status === 'approved' || p.status === 'paid')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const pendingTotal = payments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + Number(p.amount), 0);

    const targetPerMember = club ? Number(club.contribution_amount) : 0;
    const totalArrears = members.reduce((sum, m) => {
      const paid = payments
        .filter(p => p.member_id === m.user_id && p.status === 'confirmed')
        .reduce((s, p) => s + Number(p.amount), 0);
      return sum + Math.max(0, targetPerMember - paid);
    }, 0);

    return {
      club_id: clubId,
      club_name: club?.name || 'Club',
      currency: club?.currency || 'USD',
      mode: club?.mode || 'rotating',
      total_verified_contributions: verifiedTotal,
      total_approved_payouts: approvedPayoutsTotal,
      total_pending_verifications: pendingTotal,
      total_outstanding_arrears: totalArrears,
      member_count: members.length,
      active_disputes_count: disputes.filter(d => d.status === 'open' || d.status === 'under_review').length,
      open_ballots_count: ballots.filter(b => b.status === 'active').length,
      generated_at: new Date().toISOString(),
    };
  }

  exportReportCSV(clubId: string): string {
    const club = this.getClubById(clubId);
    const payments = this.getClubPayments(clubId);
    const currency = club?.currency || 'USD';

    const headers = ['Receipt No', 'Date', 'Member Name', 'Amount', 'Currency', 'Channel', 'Reference', 'Status', 'Verified By'];
    const rows = payments.map(p => [
      `REC-${p.paid_on.replace(/-/g, '')}-${p.id.slice(-4).toUpperCase()}`,
      p.paid_on,
      `"${p.member?.full_name || 'Member'}"`,
      Number(p.amount).toFixed(2),
      currency,
      p.method.toUpperCase(),
      `"${p.reference}"`,
      p.status.toUpperCase(),
      `"${p.confirmer?.full_name || '-'}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    return `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`;
  }

  generateWhatsAppSummary(clubId: string): string {
    const report = this.getClubTransparencyReport(clubId);
    const symbol = report.currency === 'USD' ? '$' : report.currency === 'ZiG' ? 'ZiG ' : 'R ';

    return `*ChiRound Financial Transparency Report*\n` +
      `Club: *${report.club_name}*\n` +
      `Ledger: ${report.currency} (${report.mode.toUpperCase()})\n` +
      `Date: ${new Date(report.generated_at).toLocaleDateString()}\n\n` +
      `💰 Total Verified Pot: ${symbol}${report.total_verified_contributions.toFixed(2)}\n` +
      `📤 Approved Payouts: ${symbol}${report.total_approved_payouts.toFixed(2)}\n` +
      `⏳ Pending Verifications: ${symbol}${report.total_pending_verifications.toFixed(2)}\n` +
      `⚠️ Outstanding Arrears: ${symbol}${report.total_outstanding_arrears.toFixed(2)}\n` +
      `👥 Active Members: ${report.member_count}\n` +
      `⚖️ Active Disputes: ${report.active_disputes_count}\n\n` +
      `_ChiRound: Smart Savings. Simple Trust._`;
  }

  // 5. Leadership Handover & Elections
  async performLeadershipHandover(params: {
    clubId: string;
    targetUserId: string;
    newRole: MemberRole;
    reason: string;
  }): Promise<void> {
    const current = this.getCurrentUser();
    const members: Member[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
    
    const requester = members.find(m => m.club_id === params.clubId && m.user_id === current.id);
    if (!requester || requester.role !== 'organizer') {
      throw new Error('Unauthorized: Only the presiding Chairman can authorize a leadership handover.');
    }

    const targetIndex = members.findIndex(m => m.club_id === params.clubId && m.user_id === params.targetUserId);
    if (targetIndex === -1) throw new Error('Target user is not a member of this club.');

    const previousRole = members[targetIndex].role;
    members[targetIndex].role = params.newRole;

    // If handing over Chairman role, requester steps down to Loss Control Officer
    if (params.newRole === 'organizer' && requester.user_id !== params.targetUserId) {
      requester.role = 'officer';
    }

    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'LEADERSHIP_HANDOVER',
      details: {
        transferredBy: current.id,
        targetUserId: params.targetUserId,
        previousRole,
        newRole: params.newRole,
        reason: params.reason,
      },
    });

    members.forEach(m => {
      this.addNotification({
        userId: m.user_id,
        clubId: params.clubId,
        type: 'general',
        title: 'Club Leadership Transition',
        message: `Leadership transition finalized: ${params.newRole.toUpperCase()} assigned. Reason: "${params.reason}".`,
      });
    });
  }

  // 6. In-App Low-Data Notifications
  getNotifications(userId: string): NotificationItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const list: NotificationItem[] = raw ? JSON.parse(raw) : [];
    return list
      .filter(n => n.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  addNotification(params: {
    userId: string;
    clubId?: string;
    type: NotificationType;
    title: string;
    message: string;
  }): void {
    const list: NotificationItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      user_id: params.userId,
      club_id: params.clubId,
      type: params.type,
      title: params.title,
      message: params.message,
      is_read: false,
      created_at: new Date().toISOString(),
    };

    list.push(newNotif);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
  }

  markNotificationRead(notificationId: string): void {
    const list: NotificationItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    const item = list.find(n => n.id === notificationId);
    if (item) {
      item.is_read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    }
  }

  markAllNotificationsRead(userId: string): void {
    const list: NotificationItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    list.forEach(n => {
      if (n.user_id === userId) n.is_read = true;
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
  }

  // Tamper-evident History Log
  async appendHistoryLog(params: {
    clubId: string;
    actorId?: string;
    action: string;
    details?: Record<string, unknown>;
  }): Promise<HistoryLogEntry> {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const logs: HistoryLogEntry[] = raw ? JSON.parse(raw) : [];
    
    const clubLogs = logs.filter(l => l.club_id === params.clubId);
    const lastLog = clubLogs.length > 0 ? clubLogs[clubLogs.length - 1] : null;
    const prevHash = lastLog ? lastLog.hash : 'GENESIS';
    const createdAt = new Date().toISOString();

    const hash = await generateHistoryHash({
      prevHash,
      clubId: params.clubId,
      actorId: params.actorId,
      action: params.action,
      details: params.details,
      createdAt,
    });

    const currentActor = params.actorId ? this.getProfiles().find(p => p.id === params.actorId) : undefined;

    const newEntry: HistoryLogEntry = {
      id: logs.length + 1,
      club_id: params.clubId,
      actor_id: params.actorId,
      action: params.action,
      details: params.details || {},
      prev_hash: prevHash,
      hash,
      created_at: createdAt,
      actor_name: currentActor?.full_name || 'System / Anonymous',
    };

    logs.push(newEntry);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(logs));
    return newEntry;
  }

  // 7. ChiRound Trust Score Calculation Engine (Deterministic & Tamper-Resistant)
  calculateClubTrustScore(clubId: string): TrustScoreBreakdown {
    const club = this.getClubById(clubId);
    const members = this.getClubMembers(clubId);
    const payments = this.getClubPayments(clubId);
    const approvals = this.getApprovals(clubId);
    const disputes = this.getClubDisputes(clubId);
    const ballots = this.getClubBallots(clubId);
    const fraudAlerts = this.getClubFraudAlerts(clubId);
    const historyLogs = this.getClubHistory(clubId);

    // PILLAR 1: Contribution Consistency (0 - 20 pts)
    // Irregular Income Protection Guarantee: Evaluates collective forward momentum,
    // fractional micro-contributions, and active participation rather than punishing
    // informal traders, cross-border vendors, or farmers for fluctuating cash flows.
    const activeMembers = members.filter(m => m.status === 'active');
    const membersWithContributions = activeMembers.filter(m =>
      payments.some(p => p.member_id === m.user_id && (p.status === 'confirmed' || p.status === 'pending'))
    );
    const participationRate = activeMembers.length > 0 ? membersWithContributions.length / activeMembers.length : 1;

    let consistencyScore = 14; // Baseline protecting informal earners
    if (participationRate >= 0.8) consistencyScore += 6;
    else if (participationRate >= 0.5) consistencyScore += 4;
    else consistencyScore += 2;
    consistencyScore = Math.min(20, Math.max(10, consistencyScore));

    const consistencyPillar: TrustPillarScore = {
      name: 'Contribution Consistency',
      score: consistencyScore,
      maxScore: 20,
      status: consistencyScore >= 18 ? 'excellent' : consistencyScore >= 15 ? 'good' : 'fair',
      summary: `${Math.round(participationRate * 100)}% member participation rhythm`,
      details: 'Recognizes active micro-payments, flexible schedules, and collective momentum without penalizing irregular incomes.',
    };

    // PILLAR 2: Dispute Resolution Performance (0 - 20 pts)
    let disputeScore = 20;
    let disputeSummary = 'Zero unresolved grievances';
    let disputeStatus: 'excellent' | 'good' | 'fair' | 'needs_attention' = 'excellent';

    if (disputes.length > 0) {
      const resolvedCount = disputes.filter(d => d.status === 'resolved' || d.status === 'dismissed').length;
      const inReviewCount = disputes.filter(d => d.status === 'under_review').length;
      const weighted = resolvedCount + inReviewCount * 0.7;
      disputeScore = Math.round((weighted / disputes.length) * 20);
      disputeScore = Math.max(8, Math.min(20, disputeScore));
      disputeSummary = `${resolvedCount + inReviewCount}/${disputes.length} disputes addressed or resolved by officials`;
      disputeStatus = disputeScore >= 18 ? 'excellent' : disputeScore >= 14 ? 'good' : 'needs_attention';
    }

    const disputePillar: TrustPillarScore = {
      name: 'Dispute Resolution Performance',
      score: disputeScore,
      maxScore: 20,
      status: disputeStatus,
      summary: disputeSummary,
      details: 'Evaluates official arbitration responsiveness, evidence-backed hearings, and fair grievance closure.',
    };

    // PILLAR 3: Financial Record Completeness (0 - 20 pts)
    const confirmedPayments = payments.filter(p => p.status === 'confirmed');
    const documentedPayments = confirmedPayments.filter(p => p.reference && p.reference.trim().length > 3);
    const documentationRate = confirmedPayments.length > 0 ? documentedPayments.length / confirmedPayments.length : 1;
    const unclearedCriticalAlerts = fraudAlerts.filter(a => a.status !== 'cleared' && a.severity === 'critical').length;

    let recordScore = Math.round(documentationRate * 15) + (confirmedPayments.length > 0 ? 5 : 4) - unclearedCriticalAlerts * 2;
    recordScore = Math.min(20, Math.max(10, recordScore));

    const recordPillar: TrustPillarScore = {
      name: 'Financial Record Completeness',
      score: recordScore,
      maxScore: 20,
      status: recordScore >= 18 ? 'excellent' : recordScore >= 15 ? 'good' : 'fair',
      summary: `${confirmedPayments.length} verified receipts with SHA-256 seals · ${historyLogs.length} audit log blocks`,
      details: 'Measures transaction reference validity across EcoCash, OneMoney, InnBucks, cash, and bank channels.',
    };

    // PILLAR 4: Timely Reporting & Velocity (0 - 20 pts)
    const pendingCount = payments.filter(p => p.status === 'pending').length;
    let reportingScore = 20;
    if (pendingCount > 5) reportingScore = 14;
    else if (pendingCount > 2) reportingScore = 16;
    else if (pendingCount > 0) reportingScore = 18;

    const reportingPillar: TrustPillarScore = {
      name: 'Timely Reporting & Velocity',
      score: reportingScore,
      maxScore: 20,
      status: reportingScore >= 18 ? 'excellent' : reportingScore >= 15 ? 'good' : 'fair',
      summary: pendingCount === 0 ? 'Treasurer queue fully cleared' : `${pendingCount} claims pending review`,
      details: 'Measures Treasurer verification turnaround and proactive ledger reconciliation.',
    };

    // PILLAR 5: Governance Compliance (0 - 20 pts)
    let govScore = 14;
    if (approvals.length > 0) {
      const compliantApprovals = approvals.filter(a => a.yesVotesCount >= a.required_officer_votes || a.status === 'passed').length;
      govScore += compliantApprovals === approvals.length ? 4 : 2;
    } else {
      govScore += 4;
    }
    if (ballots.length > 0) {
      govScore += 2;
    } else {
      govScore += 1;
    }
    govScore = Math.min(20, Math.max(12, govScore));

    const govPillar: TrustPillarScore = {
      name: 'Governance Compliance',
      score: govScore,
      maxScore: 20,
      status: govScore >= 18 ? 'excellent' : 'good',
      summary: `2-Officer Multi-Sig active · ${ballots.length} democratic ballot(s)`,
      details: 'Verifies multi-signature payout sign-offs, democratic voting, and tamper-evident hash chain integrity.',
    };

    const overallScore = consistencyScore + disputeScore + recordScore + reportingScore + govScore;

    let tier: TrustTier = 'exemplary';
    let tierLabel = 'Exemplary Trust · Ndarama / Igolide (Gold Tier)';
    if (overallScore < 60) {
      tier = 'developing';
      tierLabel = 'Developing Trust';
    } else if (overallScore < 75) {
      tier = 'established';
      tierLabel = 'Established Trust · Mhangura / Ithusi (Bronze Tier)';
    } else if (overallScore < 90) {
      tier = 'high';
      tierLabel = 'High Trust · Sirivha / Isiliva (Silver Tier)';
    }

    const recommendations: string[] = [];
    if (pendingCount > 0) {
      recommendations.push(`Treasurer has ${pendingCount} pending payment claim(s). Verifying these boosts Timely Reporting.`);
    }
    const openDisputes = disputes.filter(d => d.status === 'open' || d.status === 'under_review');
    if (openDisputes.length > 0) {
      recommendations.push(`Convene Chairman and Loss Control Officers to conclude ${openDisputes.length} active grievance(s).`);
    }
    if (participationRate < 0.8) {
      recommendations.push('Remind members that flexible micro-payments count positively for Contribution Consistency.');
    }
    if (recommendations.length === 0) {
      recommendations.push('Strong operational transparency: multi-signature approvals, verified receipts, and dispute channels are healthy.');
    }

    return {
      club_id: clubId,
      club_name: club?.name || 'Club',
      overallScore,
      tier,
      tierLabel,
      generated_at: new Date().toISOString(),
      pillars: {
        contributionConsistency: consistencyPillar,
        disputeResolution: disputePillar,
        recordCompleteness: recordPillar,
        timelyReporting: reportingPillar,
        governanceCompliance: govPillar,
      },
      irregularIncomeProtectionNotice:
        'Irregular Income Protection Guarantee: ChiRound evaluates active collective engagement and flexible partial contributions rather than punishing vendors, farmers, and informal earners for non-linear cash flow rhythms.',
      nonCreditRatingDisclaimer:
        'Operational Transparency Notice: The ChiRound Trust Score reflects verified club record-keeping and governance behaviour only. It is NOT a credit rating, loan eligibility score, or financial guarantee.',
      actionableRecommendations: recommendations,
      deterministicAuditNote:
        'Read-Only Deterministic Score: Computed automatically from immutable payment, ballot, dispute, and audit records. Administrators cannot manually edit or override scores.',
    };
  }

  getClubHistory(clubId: string): HistoryLogEntry[] {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const logs: HistoryLogEntry[] = raw ? JSON.parse(raw) : [];
    return logs.filter(l => l.club_id === clubId);
  }

  // =========================================================================
  // LEVEL 4: THE ZIMBABWE INTELLIGENCE ENGINE
  // =========================================================================

  // 1. Dual-Currency Segregated Portfolio Overview (USD, ZiG/ZWG, ZAR)
  // Strict Invariant: NEVER combines or auto-converts currencies.
  getCurrencySeparatedOverview(): CurrencyPortfolioSummary[] {
    const userClubs = this.getClubsForCurrentUser();
    const currencies: CurrencyCode[] = ['USD', 'ZiG', 'ZAR'];

    return currencies.map(currency => {
      const clubsInCurrency = userClubs.filter(c => c.currency === currency);
      let verifiedPot = 0;
      let pendingClaims = 0;
      let approvedPayouts = 0;
      let outstandingArrears = 0;
      let verifiedPaymentCount = 0;
      let pendingPaymentCount = 0;
      let overdueMembersCount = 0;

      clubsInCurrency.forEach(club => {
        const payments = this.getClubPayments(club.id);
        const payouts = this.getPayouts(club.id);
        const health = this.evaluateClubContributionHealth(club.id);

        const confirmed = payments.filter(p => p.status === 'confirmed');
        const pending = payments.filter(p => p.status === 'pending');

        verifiedPot += confirmed.reduce((sum, p) => sum + Number(p.amount), 0);
        pendingClaims += pending.reduce((sum, p) => sum + Number(p.amount), 0);
        approvedPayouts += payouts
          .filter(p => p.status === 'approved' || p.status === 'paid')
          .reduce((sum, p) => sum + Number(p.amount), 0);
        outstandingArrears += health.reduce((sum, h) => sum + h.arrears_amount, 0);
        verifiedPaymentCount += confirmed.length;
        pendingPaymentCount += pending.length;
        overdueMembersCount += health.filter(h => h.status === 'overdue').length;
      });

      return {
        currency,
        club_count: clubsInCurrency.length,
        total_verified_pot: verifiedPot,
        total_pending_claims: pendingClaims,
        total_approved_payouts: approvedPayouts,
        total_outstanding_arrears: outstandingArrears,
        verified_payment_count: verifiedPaymentCount,
        pending_payment_count: pendingPaymentCount,
        overdue_members_count: overdueMembersCount,
      };
    });
  }

  exportCurrencyContributionReportCSV(currency: CurrencyCode): string {
    const userClubs = this.getClubsForCurrentUser().filter(c => c.currency === currency);
    const headers = [
      'Currency Ledger',
      'Club Name',
      'Mode',
      'Receipt No',
      'Paid On',
      'Member Name',
      'Amount',
      'Channel',
      'Reference',
      'Status',
      'Verified By',
    ];
    const rows: string[][] = [];

    userClubs.forEach(club => {
      const payments = this.getClubPayments(club.id);
      payments.forEach(p => {
        rows.push([
          currency,
          `"${club.name}"`,
          club.mode.toUpperCase(),
          `REC-${p.paid_on.replace(/-/g, '')}-${p.id.slice(-4).toUpperCase()}`,
          p.paid_on,
          `"${p.member?.full_name || 'Member'}"`,
          Number(p.amount).toFixed(2),
          p.method.toUpperCase(),
          `"${p.reference}"`,
          p.status.toUpperCase(),
          `"${p.confirmer?.full_name || '-'}"`,
        ]);
      });
    });

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    return `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`;
  }

  // 2. Configurable Contribution Amount & Frequency (Flexible Savings Management)
  async updateClubContributionSettings(params: {
    clubId: string;
    contributionAmount: number;
    frequency: ContributionFrequency;
  }): Promise<Club> {
    const current = this.getCurrentUser();
    const members = this.getClubMembers(params.clubId);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'organizer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only the Chairman or Loss Control Officer can modify contribution schedule rules.');
    }
    if (isNaN(params.contributionAmount) || params.contributionAmount <= 0) {
      throw new Error('Contribution amount must be greater than zero.');
    }

    const clubs: Club[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLUBS) || '[]');
    const idx = clubs.findIndex(c => c.id === params.clubId);
    if (idx === -1) throw new Error('Club not found.');

    const before = {
      contribution_amount: clubs[idx].contribution_amount,
      frequency: clubs[idx].frequency,
    };

    clubs[idx].contribution_amount = Number(params.contributionAmount);
    clubs[idx].frequency = params.frequency;
    clubs[idx].updated_at = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.CLUBS, JSON.stringify(clubs));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'CONTRIBUTION_SETTINGS_UPDATED',
      details: {
        before,
        after: {
          contribution_amount: clubs[idx].contribution_amount,
          frequency: clubs[idx].frequency,
        },
      },
    });

    members.forEach(m => {
      this.addNotification({
        userId: m.user_id,
        clubId: params.clubId,
        type: 'general',
        title: 'Club Contribution Schedule Updated',
        message: `${clubs[idx].name} updated target contribution to ${clubs[idx].currency} ${clubs[idx].contribution_amount.toFixed(2)} (${clubs[idx].frequency}).`,
      });
    });

    return clubs[idx];
  }

  // 3. Configurable Contribution Reminders & Overdue Detection
  getClubReminderConfig(clubId: string): ReminderConfig {
    const raw = localStorage.getItem(STORAGE_KEYS.REMINDER_CONFIGS);
    const configs: ReminderConfig[] = raw ? JSON.parse(raw) : [];
    const found = configs.find(c => c.club_id === clubId);
    if (found) return found;
    return {
      club_id: clubId,
      enabled: true,
      days_before_due: 3,
      notify_on_overdue: true,
      cadence: 'per_cycle',
      include_whatsapp_template: true,
      updated_at: new Date().toISOString(),
    };
  }

  async updateClubReminderConfig(params: {
    clubId: string;
    enabled: boolean;
    daysBeforeDue: number;
    notifyOnOverdue: boolean;
    cadence: 'daily' | 'weekly' | 'per_cycle';
    includeWhatsappTemplate: boolean;
    customMessage?: string;
  }): Promise<ReminderConfig> {
    const current = this.getCurrentUser();
    const members = this.getClubMembers(params.clubId);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'organizer' && requester.role !== 'treasurer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only club officials can configure reminder schedules.');
    }

    const configs: ReminderConfig[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REMINDER_CONFIGS) || '[]');
    const idx = configs.findIndex(c => c.club_id === params.clubId);
    const before = idx >= 0 ? { ...configs[idx] } : null;

    const updated: ReminderConfig = {
      club_id: params.clubId,
      enabled: params.enabled,
      days_before_due: Math.max(0, Math.min(14, Number(params.daysBeforeDue))),
      notify_on_overdue: params.notifyOnOverdue,
      cadence: params.cadence,
      include_whatsapp_template: params.includeWhatsappTemplate,
      custom_message: params.customMessage?.trim(),
      updated_by: current.id,
      updated_at: new Date().toISOString(),
    };

    if (idx >= 0) configs[idx] = updated;
    else configs.push(updated);

    localStorage.setItem(STORAGE_KEYS.REMINDER_CONFIGS, JSON.stringify(configs));

    await this.appendHistoryLog({
      clubId: params.clubId,
      actorId: current.id,
      action: 'REMINDER_CONFIG_UPDATED',
      details: { before, after: updated },
    });

    return updated;
  }

  evaluateClubContributionHealth(clubId: string): MemberScheduleHealth[] {
    const club = this.getClubById(clubId);
    if (!club) return [];

    const members = this.getClubMembers(clubId);
    const payments = this.getClubPayments(clubId);
    const reminderConfig = this.getClubReminderConfig(clubId);

    const cycleDaysMap: Record<ContributionFrequency, number> = {
      daily: 1,
      weekly: 7,
      fortnightly: 14,
      monthly: 30,
      custom: 30,
    };
    const cycleDays = cycleDaysMap[club.frequency] || 30;
    const nowMs = Date.now();
    const targetPerCycle = Number(club.contribution_amount);

    return members.map(m => {
      const joinedMs = new Date(m.joined_at || club.created_at).getTime();
      const daysSinceJoin = Math.max(0, Math.floor((nowMs - joinedMs) / (1000 * 60 * 60 * 24)));
      // Keep active cycle count grounded cleanly to current active round (1 to 3 cycles)
      const cyclesElapsed = Math.max(1, Math.min(3, Math.floor(daysSinceJoin / cycleDays) + 1));

      const mPayments = payments.filter(p => p.member_id === m.user_id);
      const confirmedTotal = mPayments
        .filter(p => p.status === 'confirmed')
        .reduce((sum, p) => sum + Number(p.amount), 0);
      const pendingTotal = mPayments
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + Number(p.amount), 0);

      // Fair cycle expectation against current round target (honoring flexible partial instalments)
      const expectedTotal = targetPerCycle;
      const arrears = Math.max(0, expectedTotal - confirmedTotal);

      const nextCycleStartMs = joinedMs + cyclesElapsed * cycleDays * 24 * 60 * 60 * 1000;
      const nextDueDate = new Date(nextCycleStartMs).toISOString().split('T')[0];
      const daysUntilNextDue = Math.ceil((nextCycleStartMs - nowMs) / (1000 * 60 * 60 * 24));
      const daysOverdue = arrears > 0 ? Math.max(0, daysSinceJoin % cycleDays) : 0;
      const missedCycles = arrears > 0 && confirmedTotal === 0 && pendingTotal === 0 ? Math.max(1, Math.floor(daysSinceJoin / cycleDays)) : 0;

      let status: ContributionHealthStatus = 'on_track';
      const hasAnyProgress = confirmedTotal > 0 || pendingTotal > 0;
      if (arrears <= 0) {
        status = 'on_track';
      } else if (hasAnyProgress && confirmedTotal + pendingTotal >= targetPerCycle * 0.4) {
        status = 'partial_progress';
      } else if (daysUntilNextDue <= reminderConfig.days_before_due && daysUntilNextDue >= 0) {
        status = 'due_soon';
      } else if (arrears > 0) {
        status = 'overdue';
      }

      return {
        member_id: m.user_id,
        full_name: m.profile.full_name,
        phone: m.profile.phone,
        role: m.role,
        status,
        cycles_elapsed: cyclesElapsed,
        expected_total: expectedTotal,
        confirmed_total: confirmedTotal,
        pending_total: pendingTotal,
        arrears_amount: arrears,
        next_due_date: nextDueDate,
        days_overdue: daysOverdue,
        missed_cycles: missedCycles,
        irregular_income_protected: status === 'partial_progress',
      };
    });
  }

  async dispatchDueAndOverdueReminders(clubId: string): Promise<{ sentCount: number }> {
    const current = this.getCurrentUser();
    const club = this.getClubById(clubId);
    if (!club) throw new Error('Club not found.');

    const members = this.getClubMembers(clubId);
    const requester = members.find(m => m.user_id === current.id);
    if (!requester || (requester.role !== 'organizer' && requester.role !== 'treasurer' && requester.role !== 'officer')) {
      throw new Error('Unauthorized: Only club officials can dispatch cycle reminders.');
    }

    const config = this.getClubReminderConfig(clubId);
    if (!config.enabled) {
      throw new Error('Contribution reminders are currently disabled for this club.');
    }

    const healthList = this.evaluateClubContributionHealth(clubId);
    const targets = healthList.filter(
      h => h.status === 'overdue' || h.status === 'due_soon' || h.status === 'partial_progress'
    );

    const symbol = club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R ';
    targets.forEach(target => {
      const prefix = config.custom_message ? `${config.custom_message} ` : '';
      this.addNotification({
        userId: target.member_id,
        clubId,
        type: 'contribution_reminder',
        title:
          target.status === 'overdue'
            ? `Contribution Reminder (${club.name})`
            : target.status === 'partial_progress'
            ? `Partial Progress Appreciated (${club.name})`
            : `Upcoming Contribution Cycle (${club.name})`,
        message: `${prefix}Remaining cycle target: ${symbol}${target.arrears_amount.toFixed(2)}. Next cycle date: ${target.next_due_date}. Partial micro-payments remain welcome.`,
      });
    });

    await this.appendHistoryLog({
      clubId,
      actorId: current.id,
      action: 'CONTRIBUTION_REMINDERS_DISPATCHED',
      details: {
        recipientsCount: targets.length,
        statusesIncluded: ['overdue', 'due_soon', 'partial_progress'],
      },
    });

    return { sentCount: targets.length };
  }

  // 4. Offline-Friendly Record Keeping & Safe Idempotent Synchronization
  getOfflineSimulationMode(): boolean {
    return localStorage.getItem(STORAGE_KEYS.OFFLINE_SIM_MODE) === 'true';
  }

  setOfflineSimulationMode(offline: boolean): void {
    localStorage.setItem(STORAGE_KEYS.OFFLINE_SIM_MODE, offline ? 'true' : 'false');
  }

  isEffectivelyOffline(): boolean {
    const browserOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    return browserOffline || this.getOfflineSimulationMode();
  }

  getOfflineQueue(): OfflineQueueItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
    const items: OfflineQueueItem[] = raw ? JSON.parse(raw) : [];
    return items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async submitPaymentSafe(params: {
    clubId: string;
    amount: number;
    method: PaymentMethod;
    reference: string;
    paidOn: string;
    notes?: string;
  }): Promise<{ mode: 'online' | 'queued_offline'; payment?: Payment; queueItem?: OfflineQueueItem }> {
    const club = this.getClubById(params.clubId);
    if (!club) throw new Error('Club not found.');
    const cleanRef = params.reference.trim();
    if (!cleanRef) throw new Error('A transaction reference code is required.');

    const clientMutationId = `mut-${params.clubId}-${this.currentUserId}-${cleanRef.toUpperCase()}`;

    if (!this.isEffectivelyOffline()) {
      const payment = await this.recordPayment({
        ...params,
        idempotencyKey: clientMutationId,
      });
      return { mode: 'online', payment };
    }

    // Offline Mode: Queue securely with idempotency key; NEVER auto-confirm.
    const queue = this.getOfflineQueue();
    const existingQueued = queue.find(
      item => item.client_mutation_id === clientMutationId && item.status === 'queued'
    );
    if (existingQueued) {
      return { mode: 'queued_offline', queueItem: existingQueued };
    }

    const queueItem: OfflineQueueItem = {
      id: `oq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      client_mutation_id: clientMutationId,
      action_type: 'record_payment',
      club_id: params.clubId,
      club_name: club.name,
      summary: `${club.currency} ${Number(params.amount).toFixed(2)} · Ref ${cleanRef}`,
      payload: {
        clubId: params.clubId,
        amount: Number(params.amount),
        method: params.method,
        reference: cleanRef,
        paidOn: params.paidOn,
        notes: params.notes?.trim() || '',
      },
      created_at: new Date().toISOString(),
      status: 'queued',
    };

    queue.push(queueItem);
    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
    return { mode: 'queued_offline', queueItem };
  }

  async syncOfflineQueue(): Promise<{ synced: number; conflicts: number; skippedDuplicates: number }> {
    if (this.isEffectivelyOffline()) {
      throw new Error('Device is still offline. Reconnect or disable Offline Simulation Mode to sync safely.');
    }

    const raw = localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
    const queue: OfflineQueueItem[] = raw ? JSON.parse(raw) : [];
    const payments: Payment[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');

    let synced = 0;
    let conflicts = 0;
    let skippedDuplicates = 0;

    for (const item of queue) {
      if (item.status !== 'queued') continue;

      if (item.action_type === 'record_payment') {
        const alreadySynced = payments.some(p => p.idempotency_key === item.client_mutation_id);
        if (alreadySynced) {
          item.status = 'synced';
          item.synced_at = new Date().toISOString();
          skippedDuplicates++;
          continue;
        }

        try {
          await this.recordPayment({
            clubId: String(item.payload.clubId),
            amount: Number(item.payload.amount),
            method: item.payload.method as PaymentMethod,
            reference: String(item.payload.reference),
            paidOn: String(item.payload.paidOn),
            notes: item.payload.notes ? String(item.payload.notes) : undefined,
            idempotencyKey: item.client_mutation_id,
          });
          item.status = 'synced';
          item.synced_at = new Date().toISOString();
          synced++;
        } catch (err: unknown) {
          item.status = 'conflict';
          item.error_message = err instanceof Error ? err.message : 'Sync conflict';
          conflicts++;
        }
      }
    }

    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
    return { synced, conflicts, skippedDuplicates };
  }

  clearSyncedOfflineItems(): void {
    const queue = this.getOfflineQueue().filter(item => item.status === 'queued' || item.status === 'conflict');
    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
  }

  // 5. Full Portable Backup, Restore & Reset
  exportAllDataJSON(): string {
    const stores: Record<string, unknown> = {};
    Object.values(STORAGE_KEYS).forEach((storageKey) => {
      const raw = localStorage.getItem(storageKey);
      if (raw === null) return;
      if (storageKey === STORAGE_KEYS.CURRENT_USER_ID || storageKey === STORAGE_KEYS.OFFLINE_SIM_MODE) {
        stores[storageKey] = raw;
      } else {
        try {
          stores[storageKey] = JSON.parse(raw);
        } catch {
          stores[storageKey] = raw;
        }
      }
    });

    const payload = {
      app: 'ChiRound',
      schema_version: '2.4',
      exported_at: new Date().toISOString(),
      developer: 'chimwandakayz@gmail.com',
      stores,
    };

    return JSON.stringify(payload, null, 2);
  }

  importAllDataJSON(rawJson: string): { keysRestored: number } {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      throw new Error('Invalid backup file: content is not valid JSON.');
    }

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      (parsed as { app?: string }).app !== 'ChiRound' ||
      !(parsed as { stores?: unknown }).stores ||
      typeof (parsed as { stores?: unknown }).stores !== 'object'
    ) {
      throw new Error('Invalid backup file: unrecognized ChiRound backup schema.');
    }

    const allowedKeys = new Set<string>(Object.values(STORAGE_KEYS));
    const stores = (parsed as { stores: Record<string, unknown> }).stores;
    let keysRestored = 0;

    for (const [key, value] of Object.entries(stores)) {
      if (!allowedKeys.has(key)) continue;
      if (key === STORAGE_KEYS.CURRENT_USER_ID || key === STORAGE_KEYS.OFFLINE_SIM_MODE) {
        localStorage.setItem(key, String(value));
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
      keysRestored++;
    }

    if (keysRestored === 0) {
      throw new Error('Invalid backup file: no ChiRound data stores found.');
    }

    this.initStorage();
    return { keysRestored };
  }

  resetDemoData(): void {
    Object.values(STORAGE_KEYS).forEach((storageKey) => {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // Ignore storage removal errors
      }
    });
    this.currentUserId = 'user-farai-01';
    this.initStorage();
  }

  // 6. Multilingual Domain Error Helper
  getLocalizedError(rawMessage: string, lang: LanguageCode): string {
    if (lang === 'en') return rawMessage;
    const lower = rawMessage.toLowerCase();

    if (lower.includes('already been recorded') || lower.includes('duplicate')) {
      return lang === 'sn'
        ? 'Kodhi yemuripo iyi yakatonyorwa kare mumukando uyu. Haibvumirwe kunyorwa kaviri.'
        : 'Le nombolo yobufakazi isike yabhalwa kakade kulesi siphala. Akuvunyelwa ukuphindaphinda.';
    }
    if (lower.includes('unauthorized')) {
      return lang === 'sn'
        ? 'Hauna mvumo yekuita chiito ichi maererano nemutemo wemukando.'
        : 'Awulalo mvumo yokwenza lesi senzo ngaphansi kwemithetho yesiphala.';
    }
    if (lower.includes('still offline')) {
      return lang === 'sn'
        ? 'Foni ichiri offline. Batidza internet kana kudzima Offline Mode kuti utumire zvakachengetwa.'
        : 'Ucingo luse-offline. Vula i-internet kumbe uvale i-Offline Mode ukuze uvumelanise.';
    }
    if (lower.includes('valid payment amount') || lower.includes('greater than zero')) {
      return lang === 'sn'
        ? 'Ndapota isa mari chaiyo inopfuura zero.'
        : 'Sicela ufake inani lemali elingaphezu kwe-zero.';
    }
    if (lower.includes('reference code is required')) {
      return lang === 'sn'
        ? 'Kodhi yehumbowo hwemuripo inodiwa.'
        : 'Inombolo yobufakazi bokubhadala iyadingeka.';
    }
    if (lower.includes('invalid invite code')) {
      return lang === 'sn'
        ? 'Kodhi yekukokwa haisi kushanda. Bvunza mukuru wemukando.'
        : 'Ikhodi yesimemo ayisebenzi. Buza isiphathamandla sesiphala.';
    }
    if (lower.includes('invalid backup file')) {
      return lang === 'sn'
        ? 'Faira rebackup harina kunaka kana kuti harisi reChiRound.'
        : 'Ifayela le-backup alilunganga kumbe alisilo le-ChiRound.';
    }
    if (lower.includes('recipient is not an active member')) {
      return lang === 'sn'
        ? 'Munhu wasarudzwa haasi nhengo iri kushanda mumukando uyu.'
        : 'Umuntu okhethiweyo akasilo ilunga elisebenzayo kulesi siphala.';
    }
    return rawMessage;
  }
}

export const dataService = new DataService();
