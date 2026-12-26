import React, { useState } from 'react';
import { X, Database, Copy, Check, ShieldCheck, Terminal } from 'lucide-react';

interface SqlSchemaViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SQL_SCHEMA_DDL = `-- ====================================================================
-- CHIROUND v2 (PHASE 1 & PHASE 2 FINANCIAL ENGINE POSTGRESQL SCHEMA)
-- STRICT NON-CUSTODIAL SAVINGS GROUP PLATFORM (ZIMBABWE)
-- ====================================================================
create extension if not exists pgcrypto;

-- 1. PROFILES TABLE (Mirrors Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  language text not null default 'en' check (language in ('en', 'sn', 'nd')),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. CLUBS TABLE (Dual/Tri-Currency: USD, ZiG, ZAR)
create table if not exists public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  mode text not null check (mode in ('rotating', 'partner_held')),
  currency text not null default 'USD' check (currency in ('USD', 'ZiG', 'ZAR')),
  contribution_amount numeric(12,2) not null check (contribution_amount > 0),
  frequency text not null check (frequency in ('daily', 'weekly', 'fortnightly', 'monthly', 'custom')),
  early_exit_penalty_pct numeric(5,2) not null default 0 check (early_exit_penalty_pct >= 0 and early_exit_penalty_pct <= 100),
  share_out_date date, -- Required for Mode B
  date_changes_used int not null default 0 check (date_changes_used <= 1),
  is_active boolean not null default true,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint share_out_required_for_partner_held check (
    mode != 'partner_held' or share_out_date is not null
  )
);

-- 3. MEMBERS TABLE (organizer = Chairman, officer = Loss Control Officer)
create table if not exists public.members (
  club_id uuid not null references public.clubs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'treasurer', 'officer', 'organizer')),
  status text not null default 'active' check (status in ('active', 'exited', 'defaulted')),
  payout_order int,
  joined_at timestamptz not null default now(),
  primary key (club_id, user_id)
);

-- 4. CLUB INVITES TABLE
create table if not exists public.club_invites (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  code text not null unique,
  invited_by uuid not null references public.profiles(id),
  assigned_role text not null default 'member' check (assigned_role in ('member', 'treasurer', 'officer')),
  max_uses int not null default 20 check (max_uses > 0),
  uses_count int not null default 0 check (uses_count >= 0),
  expires_at timestamptz not null default (now() + interval '14 days'),
  is_revoked boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. PAYMENTS TABLE (Phase 2 Financial Engine)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  member_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null check (currency in ('USD', 'ZiG', 'ZAR')),
  method text not null check (method in ('ecocash', 'onemoney', 'innbucks', 'bank_transfer', 'cash', 'mukuru_diaspora', 'other')),
  reference text not null,
  paid_on date not null default current_date,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'rejected')),
  rejection_reason text,
  idempotency_key text unique,
  confirmed_by uuid references public.profiles(id),
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint unique_club_payment_ref unique (club_id, reference)
);

-- 6. PAYOUTS TABLE (Mode A Rotations and Mode B Share-Out Releases)
create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  cycle_no int not null check (cycle_no > 0),
  amount numeric(12,2) not null check (amount > 0),
  currency text not null check (currency in ('USD', 'ZiG', 'ZAR')),
  scheduled_for date not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'paid')),
  disbursed_at timestamptz,
  disbursed_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

-- 7. APPROVALS TABLE (Multi-Signature Governance)
create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  kind text not null check (kind in ('payout', 'date_change', 'rule_change', 'early_exit')),
  target_id uuid,
  proposed_value jsonb not null default '{}'::jsonb,
  proposed_by uuid not null references public.profiles(id),
  status text not null default 'open' check (status in ('open', 'passed', 'rejected')),
  required_officer_votes int not null default 2,
  created_at timestamptz not null default now()
);

create table if not exists public.approval_votes (
  approval_id uuid not null references public.approvals(id) on delete cascade,
  voter_id uuid not null references public.profiles(id) on delete cascade,
  vote text not null check (vote in ('yes', 'no')),
  voted_at timestamptz not null default now(),
  primary key (approval_id, voter_id)
);

-- 8. EXCHANGE RATES & CONVERSION LEDGER
create table if not exists public.exchange_rates (
  id uuid primary key default gen_random_uuid(),
  club_id uuid references public.clubs(id) on delete cascade,
  base_currency text not null check (base_currency in ('USD', 'ZiG', 'ZAR')),
  quote_currency text not null check (quote_currency in ('USD', 'ZiG', 'ZAR')),
  rate numeric(14,6) not null check (rate > 0),
  source text not null default 'club_agreement',
  recorded_by uuid not null references public.profiles(id),
  effective_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- 9. TAMPER-EVIDENT HISTORY LOG (Hash-chained audit trail)
create table if not exists public.history_log (
  id bigserial primary key,
  club_id uuid not null references public.clubs(id) on delete cascade,
  actor_id uuid references public.profiles(id),
  action text not null,
  details jsonb not null default '{}'::jsonb,
  prev_hash text not null,
  hash text not null,
  created_at timestamptz not null default now()
);

-- Cryptographic trigger for history_log SHA-256 calculation
create or replace function public.log_history_hash() 
returns trigger as $$
declare
  last_hash text;
begin
  select hash into last_hash 
  from public.history_log
  where club_id = new.club_id 
  order by id desc 
  limit 1;

  new.prev_hash := coalesce(last_hash, 'GENESIS');
  new.created_at := coalesce(new.created_at, now());
  new.hash := encode(digest(
    new.prev_hash || 
    new.club_id::text || 
    coalesce(new.actor_id::text, '') ||
    new.action || 
    coalesce(new.details::text, '{}') || 
    new.created_at::text,
    'sha256'
  ), 'hex');
  return new;
end;
$$ language plpgsql security definer;

create trigger tr_history_hash
before insert on public.history_log
for each row execute function public.log_history_hash();

-- Immutability enforcement (prohibits updates/deletes)
create or replace function public.prevent_history_tampering() 
returns trigger as $$
begin 
  raise exception 'history_log is strictly append-only; alterations are prohibited.'; 
end; 
$$ language plpgsql;

create trigger tr_history_immutable
before update or delete on public.history_log
for each row execute function public.prevent_history_tampering();

-- ====================================================================
-- SECURITY DEFINER HELPERS (Breaks RLS infinite recursion)
-- ====================================================================
create or replace function public.is_club_member(_club_id uuid, _user_id uuid)
returns boolean as $$
  select exists (
    select 1 from public.members
    where club_id = _club_id and user_id = _user_id and status = 'active'
  );
$$ language sql security definer stable;

create or replace function public.is_club_officer(_club_id uuid, _user_id uuid)
returns boolean as $$
  select exists (
    select 1 from public.members
    where club_id = _club_id and user_id = _user_id and role in ('officer', 'organizer') and status = 'active'
  );
$$ language sql security definer stable;

create or replace function public.is_club_organizer(_club_id uuid, _user_id uuid)
returns boolean as $$
  select exists (
    select 1 from public.members
    where club_id = _club_id and user_id = _user_id and role = 'organizer' and status = 'active'
  );
$$ language sql security definer stable;

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
alter table public.profiles enable row level security;
alter table public.clubs enable row level security;
alter table public.members enable row level security;
alter table public.club_invites enable row level security;
alter table public.payments enable row level security;
alter table public.payouts enable row level security;
alter table public.approvals enable row level security;
alter table public.approval_votes enable row level security;
alter table public.exchange_rates enable row level security;
alter table public.history_log enable row level security;

-- Payments: Members see their club's payments; insert own claim (pending only)
create policy "payments_select_member" on public.payments
for select using (public.is_club_member(club_id, auth.uid()));

create policy "payments_insert_own" on public.payments
for insert with check (
  public.is_club_member(club_id, auth.uid()) and member_id = auth.uid() and status = 'pending'
);

create policy "payments_update_treasurer" on public.payments
for update using (
  exists (
    select 1 from public.members
    where club_id = payments.club_id and user_id = auth.uid() and role in ('treasurer', 'organizer') and status = 'active'
  )
);

-- 11. BALLOTS TABLE (Democratic Referendums)
create table if not exists public.ballots (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  title text not null,
  description text not null,
  ballot_type text not null default 'yes_no' check (ballot_type in ('yes_no', 'multiple_choice')),
  options jsonb not null default '["Yes", "No"]'::jsonb,
  deadline timestamptz not null,
  status text not null default 'active' check (status in ('active', 'closed')),
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);

-- 12. BALLOT VOTES (Strict 1 Member = 1 Vote)
create table if not exists public.ballot_votes (
  ballot_id uuid not null references public.ballots(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  selected_option text not null,
  voted_at timestamptz not null default now(),
  primary key (ballot_id, user_id)
);

-- 13. DISPUTES TABLE
create table if not exists public.disputes (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  payment_id uuid references public.payments(id) on delete set null,
  raised_by uuid not null references public.profiles(id),
  assigned_to uuid references public.profiles(id),
  title text not null,
  description text not null,
  evidence_note text,
  status text not null default 'open' check (status in ('open', 'under_review', 'resolved', 'dismissed')),
  resolution_notes text,
  resolved_by uuid references public.profiles(id),
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

-- 14. FRAUD ALERTS TABLE (Advisory Only)
create table if not exists public.fraud_alerts (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  severity text not null check (severity in ('info', 'warning', 'critical')),
  alert_type text not null,
  description text not null,
  suspect_user_id uuid references public.profiles(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'investigating', 'cleared')),
  resolved_by uuid references public.profiles(id),
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

-- 15. NOTIFICATIONS TABLE
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  club_id uuid references public.clubs(id) on delete cascade,
  type text not null check (type in ('voting_deadline', 'dispute_update', 'payout_update', 'fraud_alert', 'contribution_reminder', 'general')),
  title text not null,
  message text not null,
  is_read boolean not null default false,
  link_target text,
  created_at timestamptz not null default now()
);

alter table public.ballots enable row level security;
alter table public.ballot_votes enable row level security;
alter table public.disputes enable row level security;
alter table public.fraud_alerts enable row level security;
alter table public.notifications enable row level security;

-- Ballots & Democratic Voting: Active club members can view and vote once
create policy "ballots_select_member" on public.ballots
for select using (public.is_club_member(club_id, auth.uid()));

create policy "ballot_votes_insert_own" on public.ballot_votes
for insert with check (
  exists (
    select 1 from public.ballots b
    where b.id = ballot_votes.ballot_id and public.is_club_member(b.club_id, auth.uid())
  ) and user_id = auth.uid()
);

-- Disputes: Club members can view & raise disputes; officials resolve
create policy "disputes_select_member" on public.disputes
for select using (public.is_club_member(club_id, auth.uid()));

create policy "disputes_insert_member" on public.disputes
for insert with check (
  public.is_club_member(club_id, auth.uid()) and raised_by = auth.uid()
);

-- Notifications: Users only see their own notifications
create policy "notifications_select_own" on public.notifications
for select using (user_id = auth.uid());

-- ====================================================================
-- LEVEL 4 MIGRATIONS: THE ZIMBABWE INTELLIGENCE ENGINE
-- Preserves all Phase 1, 2 & 3 tables and RLS policies intact.
-- ====================================================================

-- 16. CLUB REMINDER CONFIGURATIONS (Configurable Savings Reminders)
create table if not exists public.club_reminder_configs (
  club_id uuid primary key references public.clubs(id) on delete cascade,
  enabled boolean not null default true,
  days_before_due int not null default 3 check (days_before_due >= 0 and days_before_due <= 14),
  notify_on_overdue boolean not null default true,
  cadence text not null default 'per_cycle' check (cadence in ('daily', 'weekly', 'per_cycle')),
  include_whatsapp_template boolean not null default true,
  custom_message text,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

alter table public.club_reminder_configs enable row level security;

create policy "reminder_configs_select_member" on public.club_reminder_configs
for select using (public.is_club_member(club_id, auth.uid()));

create policy "reminder_configs_upsert_official" on public.club_reminder_configs
for all using (
  exists (
    select 1 from public.members
    where club_id = club_reminder_configs.club_id
      and user_id = auth.uid()
      and role in ('organizer', 'treasurer', 'officer')
      and status = 'active'
  )
);

-- 17. OFFLINE SYNC RECEIPTS (Idempotent Low-Connectivity Sync Ledger)
create table if not exists public.offline_sync_receipts (
  client_mutation_id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  club_id uuid not null references public.clubs(id) on delete cascade,
  action_type text not null check (action_type in ('record_payment', 'update_reminder_config')),
  synced_payment_id uuid references public.payments(id) on delete set null,
  status text not null default 'synced' check (status in ('synced', 'conflict')),
  created_at timestamptz not null default now()
);

alter table public.offline_sync_receipts enable row level security;

create policy "offline_sync_own" on public.offline_sync_receipts
for all using (user_id = auth.uid());

-- 18. READ-ONLY DETERMINISTIC CHIROUND TRUST SCORE VIEW
-- Cannot be arbitrarily edited by any administrator or Chairman.
-- Uses security_invoker = true so member RLS constraints remain enforced.
create or replace view public.club_trust_scores
with (security_invoker = true) as
select
  c.id as club_id,
  c.name as club_name,
  c.currency,
  count(distinct m.user_id) filter (where m.status = 'active') as active_members,
  count(distinct p.id) filter (where p.status = 'confirmed') as confirmed_payments,
  count(distinct p.id) filter (where p.status = 'pending') as pending_payments,
  count(distinct d.id) filter (where d.status in ('open', 'under_review')) as unresolved_disputes,
  count(distinct h.id) as audit_log_entries,
  now() as computed_at
from public.clubs c
left join public.members m on m.club_id = c.id
left join public.payments p on p.club_id = c.id
left join public.disputes d on d.club_id = c.id
left join public.history_log h on h.club_id = c.id
group by c.id, c.name, c.currency;
`;

export const SqlSchemaViewerModal: React.FC<SqlSchemaViewerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SCHEMA_DDL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0B192C] text-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#1E3E62] flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#1E3E62] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-[#E5B842]" />
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                ChiRound v2 Full Schema & RLS Policies
              </h3>
              <p className="text-xs text-amber-200/80">
                Phase 1–3 & Level 4 Zimbabwe Intelligence Engine: Isolated Ledgers, Referendums, Disputes, Reminders, Offline Sync & Trust Score View.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3E62] hover:bg-[#284f7a] rounded-lg text-xs font-mono font-medium text-amber-200 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy SQL'}</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-5 overflow-y-auto flex-1 bg-slate-950/80 font-mono text-xs text-slate-300 leading-relaxed">
          <pre className="whitespace-pre-wrap">{SQL_SCHEMA_DDL}</pre>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#1E3E62] bg-[#0B192C] flex items-center justify-between text-xs text-slate-400">
          <span>Ready for deployment on Supabase or Cloud SQL</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1E3E62] hover:bg-[#284f7a] text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
