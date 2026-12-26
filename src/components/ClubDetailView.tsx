import React, { useState, useEffect } from 'react';
import { 
  Club, 
  HistoryLogEntry, 
  LanguageCode, 
  Member, 
  MemberRole, 
  Payment, 
  Profile 
} from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { verifyHistoryChain } from '../lib/hashChain';
import { RecordPaymentModal } from './RecordPaymentModal';
import { TreasurerQueueModal } from './TreasurerQueueModal';
import { DigitalReceiptModal } from './DigitalReceiptModal';
import { ExchangeRateModal } from './ExchangeRateModal';
import { BallotManagerModal } from './BallotManagerModal';
import { DisputeResolutionModal } from './DisputeResolutionModal';
import { FraudAlertsModal } from './FraudAlertsModal';
import { TransparencyReportModal } from './TransparencyReportModal';
import { LeadershipHandoverModal } from './LeadershipHandoverModal';
import { TrustScoreModal } from './TrustScoreModal';
import { ReminderConfigModal } from './ReminderConfigModal';
import { 
  ArrowLeft, 
  Users, 
  ShieldCheck, 
  RotateCw, 
  PiggyBank, 
  Coins, 
  Calendar, 
  Share2, 
  FileText, 
  History, 
  CheckCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  UserCheck, 
  Scale,
  Receipt,
  Check,
  CreditCard,
  TrendingUp,
  Clock,
  MessageSquare,
  ChevronRight,
  Vote,
  Sparkles,
  ShieldAlert,
  BarChart3,
  Award,
  FileSpreadsheet,
  BellRing,
  Plus
} from 'lucide-react';

interface ClubDetailViewProps {
  clubId: string;
  currentLanguage: LanguageCode;
  currentUser: Profile;
  onBack: () => void;
  onOpenInviteModal: () => void;
  onDataUpdated?: () => void;
}

export const ClubDetailView: React.FC<ClubDetailViewProps> = ({
  clubId,
  currentLanguage,
  currentUser,
  onBack,
  onOpenInviteModal,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];
  const [activeTab, setActiveTab] = useState<'ledger' | 'statement' | 'payouts' | 'members' | 'constitution' | 'history' | 'ballots' | 'disputes' | 'fraud_alerts'>('ledger');
  
  // Modals state
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [isTreasurerQueueOpen, setIsTreasurerQueueOpen] = useState(false);
  const [isExchangeRateOpen, setIsExchangeRateOpen] = useState(false);
  const [selectedReceiptPayment, setSelectedReceiptPayment] = useState<Payment | null>(null);

  // Phase 3 & Level 4 Modals
  const [isBallotModalOpen, setIsBallotModalOpen] = useState(false);
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);
  const [disputePaymentId, setDisputePaymentId] = useState<string | undefined>(undefined);
  const [isFraudAlertsModalOpen, setIsFraudAlertsModalOpen] = useState(false);
  const [isTransparencyModalOpen, setIsTransparencyModalOpen] = useState(false);
  const [isLeadershipModalOpen, setIsLeadershipModalOpen] = useState(false);
  const [isTrustScoreOpen, setIsTrustScoreOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  // Status & Actions
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [chainVerified, setChainVerified] = useState<boolean | null>(null);
  const [, setDataVersion] = useState(0);

  // Payout Proposal Form State
  const [showProposePayout, setShowProposePayout] = useState(false);
  const [payoutRecipientId, setPayoutRecipientId] = useState('');
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutCycleNo, setPayoutCycleNo] = useState('1');
  const [payoutDate, setPayoutDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [payoutNotes, setPayoutNotes] = useState('');
  const [isProposingPayout, setIsProposingPayout] = useState(false);

  useEffect(() => {
    setActionError(null);
    setActionSuccess(null);
    setChainVerified(null);
    setShowProposePayout(false);
    setPayoutRecipientId('');
    setPayoutAmount('');
    setPayoutNotes('');
  }, [clubId]);

  const refreshData = () => {
    setDataVersion(v => v + 1);
    onDataUpdated?.();
  };

  const club = dataService.getClubById(clubId);
  const members = dataService.getClubMembers(clubId);
  const historyLogs = dataService.getClubHistory(clubId);
  const payments = dataService.getClubPayments(clubId);
  const financialSummary = dataService.getClubFinancialSummary(clubId);
  const myStatement = dataService.getMemberStatement(clubId, currentUser.id);
  const payouts = dataService.getPayouts(clubId);
  const approvals = dataService.getApprovals(clubId);

  // Phase 3 & Level 4 Collections
  const ballots = dataService.getClubBallots(clubId);
  const disputes = dataService.getClubDisputes(clubId);
  const fraudAlerts = dataService.getClubFraudAlerts(clubId);
  const trustScore = dataService.calculateClubTrustScore(clubId);
  const contributionHealth = dataService.evaluateClubContributionHealth(clubId);
  const activeDisputesCount = disputes.filter(d => d.status === 'open' || d.status === 'under_review').length;
  const activeBallotsCount = ballots.filter(b => b.status === 'active').length;
  const newFraudAlertsCount = fraudAlerts.filter(a => a.status === 'new').length;

  if (!club) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-slate-600 mb-4">Savings club not found.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-[#0B192C] text-white rounded-xl text-xs font-semibold"
        >
          Return to Clubs
        </button>
      </div>
    );
  }

  const currentMembership = members.find(m => m.user_id === currentUser.id);
  const userRole: MemberRole = currentMembership?.role || (club.created_by === currentUser.id ? 'organizer' : 'member');
  const isOrganizer = userRole === 'organizer';
  const isTreasurer = userRole === 'treasurer' || isOrganizer;
  const isOfficer = userRole === 'officer' || isOrganizer;
  const canManagePayouts = isOrganizer || userRole === 'treasurer' || userRole === 'officer';

  const currencySymbol = club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R ';

  const handleRoleChange = async (targetUserId: string, newRole: MemberRole) => {
    setActionError(null);
    setActionSuccess(null);
    try {
      await dataService.updateMemberRole(club.id, targetUserId, newRole);
      setActionSuccess('Member role successfully updated and signed into history log.');
      refreshData();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setActionError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const handleVerifyChain = async () => {
    const result = await verifyHistoryChain(historyLogs);
    setChainVerified(result.isValid);
  };

  const handleCastVote = async (approvalId: string, vote: 'yes' | 'no') => {
    setActionError(null);
    setActionSuccess(null);
    try {
      await dataService.castApprovalVote(approvalId, vote);
      setActionSuccess(`Loss Control approval vote cast successfully (${vote.toUpperCase()}).`);
      refreshData();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setActionError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const buildWhatsAppReminderUrl = (memberName: string, phone: string, arrearsAmount: number) => {
    const amountFormatted = `${currencySymbol}${arrearsAmount.toFixed(2)}`;
    const text =
      currentLanguage === 'sn'
        ? `Makadii ${memberName},\n\nChiyeuchidzo chemupiro wemukando "${club.name}". Mari yasara munguva ino i${amountFormatted}. Tinokutendai nekuchengetedza mukando wedu.\n_ChiRound: Smart Savings. Simple Trust._`
        : currentLanguage === 'nd'
        ? `Salibonani ${memberName},\n\nIsikhumbuzo somnikelo wesiphala "${club.name}". Imali eseleyo kulesi sigaba ngu${amountFormatted}. Siyabonga ngokugcina isiphala sethu siqinile.\n_ChiRound: Smart Savings. Simple Trust._`
        : `Salibonani / Masikati ${memberName},\n\nThis is a friendly savings reminder from "${club.name}". Your outstanding contribution balance for this cycle is ${amountFormatted}.\n\nThank you for keeping our club strong and reliable.\n_ChiRound: Smart Savings. Simple Trust._`;
    return `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  const handleProposePayout = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setActionSuccess(null);
    setIsProposingPayout(true);
    try {
      const targetRecipient = payoutRecipientId || members[0]?.user_id;
      const defaultPot = Number(club.contribution_amount) * Math.max(1, members.length);
      const parsedAmount = parseFloat(payoutAmount || String(defaultPot));
      await dataService.proposePayout({
        clubId: club.id,
        recipientId: targetRecipient,
        amount: parsedAmount,
        cycleNo: parseInt(payoutCycleNo, 10) || 1,
        scheduledFor: payoutDate,
        notes: payoutNotes,
      });
      setActionSuccess('Payout release proposed (1/2 officer signature recorded). A second officer must co-sign.');
      setShowProposePayout(false);
      setPayoutNotes('');
      setPayoutAmount('');
      refreshData();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setActionError(dataService.getLocalizedError(msg, currentLanguage));
    } finally {
      setIsProposingPayout(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Breadcrumb & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#0B192C]" />
          <span>{t.clubs.myClubs}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Record Payment Button */}
          <button
            onClick={() => setIsRecordPaymentOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-[#0B192C] text-white hover:bg-[#1E3E62] transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            <CreditCard className="w-3.5 h-3.5 text-[#E5B842]" />
            <span>{t.finance.recordPaymentBtn}</span>
          </button>

          {/* Reminders & Schedule Button */}
          <button
            onClick={() => setIsReminderModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-amber-50 text-amber-950 hover:bg-amber-100 transition-all border border-amber-300 whitespace-nowrap"
          >
            <BellRing className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.level4.remindersBtn}</span>
          </button>

          {/* Audit Report Button */}
          <button
            onClick={() => setIsTransparencyModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-all border border-emerald-300 whitespace-nowrap"
            title={t.governance.transparencyTitle}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-700" />
            <span className="hidden sm:inline">{t.governance.transparencyTab}</span>
          </button>

          {/* Treasurer Verification Queue Button */}
          {isTreasurer && (
            <button
              onClick={() => setIsTreasurerQueueOpen(true)}
              className="relative flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-[#E5B842] text-[#0B192C] hover:bg-[#d4a835] transition-all shadow-sm active:scale-95 whitespace-nowrap"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.finance.treasurerQueueBtn}</span>
              {financialSummary.pendingCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-rose-600 text-white font-mono text-[10px] flex items-center justify-center font-bold">
                  {financialSummary.pendingCount}
                </span>
              )}
            </button>
          )}

          {/* Invite Member Button */}
          {isOfficer && (
            <button
              onClick={onOpenInviteModal}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all border border-slate-300 whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{t.members.inviteMemberBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Hero Financial Banner */}
      <div className="bg-[#0B192C] text-white rounded-3xl p-6 sm:p-8 border border-[#1E3E62] shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#E5B842] bg-[#E5B842]/15 px-2.5 py-0.5 rounded-md border border-[#E5B842]/30 flex items-center gap-1">
                {club.mode === 'rotating' ? <RotateCw className="w-3 h-3" /> : <PiggyBank className="w-3 h-3" />}
                {club.mode === 'rotating' ? t.modes.rotating : t.modes.partner_held}
              </span>

              <span className="font-mono text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30 font-bold">
                {club.currency === 'USD' ? 'USD ($) Ledger' : club.currency === 'ZiG' ? 'ZiG / ZWG Ledger' : 'ZAR (R) Ledger'}
              </span>

              <span className="text-slate-300">
                {members.length} {t.clubs.membersCount}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              {club.name}
            </h1>

            {club.description && (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {club.description}
              </p>
            )}

            {/* Micro Financial Stats Strip & Trust Score Trigger */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono">
              <div>
                <span className="opacity-70 text-[10px] block uppercase tracking-wider text-slate-300">
                  {t.finance.totalPot}
                </span>
                <span className="text-xl font-bold text-[#E5B842] font-num">
                  {currencySymbol}{financialSummary.totalPot.toFixed(2)}
                </span>
              </div>

              <div className="border-l border-white/20 pl-4">
                <span className="opacity-70 text-[10px] block uppercase tracking-wider text-slate-300">
                  {t.finance.expectedCycle}
                </span>
                <span className="text-sm font-bold text-white font-num">
                  {currencySymbol}{Number(club.contribution_amount).toFixed(2)}
                </span>
                <span className="text-xs opacity-70 ml-1 text-slate-300">/ {t.frequencies[club.frequency]}</span>
              </div>

              {financialSummary.pendingTotal > 0 && (
                <div className="border-l border-white/20 pl-4">
                  <span className="opacity-70 text-[10px] block uppercase tracking-wider text-amber-300">
                    {t.finance.pendingTotal}
                  </span>
                  <span className="text-sm font-bold text-amber-300 font-num">
                    {currencySymbol}{financialSummary.pendingTotal.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-amber-200/80 ml-1">({financialSummary.pendingCount} claims)</span>
                </div>
              )}

              <div className="border-l border-white/20 pl-4">
                <button
                  type="button"
                  onClick={() => setIsTrustScoreOpen(true)}
                  className="text-left group flex items-center gap-2.5 bg-[#1E3E62]/70 hover:bg-[#1E3E62] border border-[#E5B842]/40 rounded-xl px-3 py-1.5 transition-colors"
                >
                  <Award className="w-5 h-5 text-[#E5B842] shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-amber-200">
                      {t.trustScore.title}
                    </span>
                    <span className="font-num font-bold text-sm text-white">
                      {trustScore.overallScore}/100
                    </span>
                    <span className="ml-1.5 text-[10px] text-[#E5B842] group-hover:underline font-sans">
                      {t.trustScore.viewBreakdownBtn} →
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Financial Standing & Action Box */}
          <div className="bg-[#1E3E62]/80 backdrop-blur-sm rounded-2xl p-5 border border-white/10 lg:w-80 shrink-0 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">Your Standing ({currentUser.full_name})</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide bg-amber-400/20 text-[#E5B842]">
                {t.roles[userRole]}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span>Confirmed Paid:</span>
                <span className="font-num font-bold text-white">
                  {currencySymbol}{myStatement.confirmed_contributions.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Pending Review:</span>
                <span className="font-num text-amber-300">
                  {currencySymbol}{myStatement.pending_contributions.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Outstanding:</span>
                <span className={myStatement.outstanding_balance > 0 ? 'font-num text-rose-300 font-bold' : 'font-num text-emerald-300 font-bold'}>
                  {currencySymbol}{myStatement.outstanding_balance.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsRecordPaymentOpen(true)}
              className="w-full py-2 bg-[#E5B842] hover:bg-[#d4a835] text-[#0B192C] text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Record Contribution</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {actionError && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}
      {actionSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Financial Engine Tabs Navigation (Horizontally scrollable on mobile) */}
      <div className="flex flex-nowrap items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('ledger')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'ledger'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>{t.finance.ledgerTab}</span>
        </button>

        <button
          onClick={() => setActiveTab('statement')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'statement'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t.finance.statementTab}</span>
        </button>

        <button
          onClick={() => setActiveTab('payouts')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'payouts'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Vote className="w-4 h-4" />
          <span>{t.finance.payoutsTab} ({approvals.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('members')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'members'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t.members.title} ({members.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('constitution')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'constitution'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>{t.clubs.constitution}</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'history'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <History className="w-4 h-4" />
          <span>{t.audit.title} ({historyLogs.length})</span>
        </button>

        {/* Phase 3 Tabs */}
        <button
          onClick={() => setActiveTab('ballots')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'ballots'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Vote className="w-4 h-4 text-[#E5B842]" />
          <span>{t.governance.ballotsTab} ({ballots.length})</span>
          {activeBallotsCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#E5B842] text-[#0B192C] font-mono text-[9px] font-bold">
              {activeBallotsCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('disputes')}
          className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'disputes'
              ? 'bg-[#0B192C] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Scale className="w-4 h-4 text-amber-500" />
          <span>{t.governance.disputesTab} ({disputes.length})</span>
          {activeDisputesCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white font-mono text-[9px] font-bold">
              {activeDisputesCount}
            </span>
          )}
        </button>

        {isTreasurer && (
          <button
            onClick={() => setActiveTab('fraud_alerts')}
            className={`flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'fraud_alerts'
                ? 'bg-[#0B192C] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span>{t.governance.fraudTab} ({fraudAlerts.length})</span>
            {newFraudAlertsCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white font-mono text-[9px] font-bold">
                {newFraudAlertsCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* TAB 1: LEDGER & GROUP BALANCES */}
      {activeTab === 'ledger' && (
        <div className="space-y-6">
          {/* Pending Verifications Callout */}
          {financialSummary.pendingCount > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                    {financialSummary.pendingCount} Pending Payment Claims Awaiting Review
                  </h4>
                  <p className="text-xs text-amber-800">
                    Totaling <span className="font-num font-bold">{currencySymbol}{financialSummary.pendingTotal.toFixed(2)}</span>. In accordance with Rule 5, unconfirmed claims are not counted in the group pot.
                  </p>
                </div>
              </div>

              {isTreasurer && (
                <button
                  onClick={() => setIsTreasurerQueueOpen(true)}
                  className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3E62] transition-colors shrink-0"
                >
                  Open Treasurer Queue
                </button>
              )}
            </div>
          )}

          {/* Member Balance Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-base text-slate-900">
                  Member Contribution Balances
                </h3>
                <p className="text-xs text-slate-500">
                  Transparent breakdown of confirmed payments, pending submissions, and outstanding arrears.
                </p>
              </div>

              <button
                onClick={() => setIsExchangeRateOpen(true)}
                className="text-xs text-amber-900 font-semibold bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors flex items-center gap-1.5"
              >
                <TrendingUp className="w-3.5 h-3.5 text-amber-700" />
                <span>Conversion Ledger</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {financialSummary.memberBalances.map((mb) => {
                const memberHealth = contributionHealth.find((h) => h.member_id === mb.member.id);
                const statusBadge =
                  memberHealth?.status === 'on_track'
                    ? { label: t.level4.statusOnTrack, cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
                    : memberHealth?.status === 'partial_progress'
                    ? { label: t.level4.statusPartialProgress, cls: 'bg-blue-50 text-blue-800 border-blue-200' }
                    : memberHealth?.status === 'due_soon'
                    ? { label: t.level4.statusDueSoon, cls: 'bg-amber-50 text-amber-800 border-amber-200' }
                    : { label: t.level4.statusOverdue, cls: 'bg-rose-50 text-rose-800 border-rose-200' };

                return (
                  <div key={mb.member.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#0B192C] text-[#E5B842] font-serif font-bold flex items-center justify-center shrink-0 border border-[#E5B842]/30">
                        {mb.member.full_name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-sm text-slate-900">{mb.member.full_name}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide bg-slate-100 text-slate-700">
                            {t.roles[mb.role]}
                          </span>
                          {memberHealth && (
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${statusBadge.cls}`}>
                              {statusBadge.label}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 font-num flex flex-wrap items-center gap-2 mt-0.5">
                          <span>{mb.member.phone}</span>
                          {memberHealth && (
                            <>
                              <span>·</span>
                              <span>{t.level4.nextDueDate}: {memberHealth.next_due_date}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Confirmed</span>
                        <span className="font-num font-bold text-slate-900 text-sm">
                          {currencySymbol}{mb.confirmed.toFixed(2)}
                        </span>
                      </div>

                      {mb.pending > 0 && (
                        <div>
                          <span className="text-[10px] text-amber-600 block uppercase">Pending</span>
                          <span className="font-num font-semibold text-amber-700 text-sm">
                            {currencySymbol}{mb.pending.toFixed(2)}
                          </span>
                        </div>
                      )}

                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Arrears</span>
                        <span className={mb.arrears > 0 ? 'font-num font-bold text-rose-700 text-sm' : 'font-num font-bold text-emerald-700 text-sm'}>
                          {currencySymbol}{mb.arrears.toFixed(2)}
                        </span>
                      </div>

                      {club.mode === 'partner_held' && (
                        <div>
                          <span className="text-[10px] text-slate-400 block uppercase">Projected Share</span>
                          <span className="font-num font-bold text-[#0B192C] text-sm">
                            {currencySymbol}{mb.projectedShare.toFixed(2)}
                          </span>
                        </div>
                      )}

                      {/* WhatsApp Reminder Link if in Arrears */}
                      {mb.arrears > 0 && isOfficer && (
                        <a
                          href={buildWhatsAppReminderUrl(mb.member.full_name, mb.member.phone, mb.arrears)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-emerald-700 hover:bg-emerald-50 rounded-lg border border-emerald-200 transition-colors"
                          title={t.finance.whatsappReminderBtn}
                          aria-label={t.finance.whatsappReminderBtn}
                        >
                          <MessageSquare className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Club Transactions History */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-base text-slate-900">
                  Recent Club Transactions
                </h3>
                <p className="text-xs text-slate-500">
                  Authoritative chronological ledger of all recorded payment claims.
                </p>
              </div>
            </div>

            {payments.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                {t.finance.noPaymentsYet}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {payments.map((p) => (
                  <div key={p.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">
                          {p.member?.full_name || 'Member'}
                        </span>
                        <span className="text-[10px] font-mono uppercase bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">
                          {p.method.replace('_', ' ')}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                          p.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : p.status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {p.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">
                        Ref: <strong className="text-slate-800">{p.reference}</strong> · {p.paid_on}
                      </div>
                      {p.notes && <p className="text-xs text-slate-500 italic mt-0.5">"{p.notes}"</p>}
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <span className="font-num font-bold text-sm text-slate-900">
                        {currencySymbol}{Number(p.amount).toFixed(2)}
                      </span>

                      {p.status === 'confirmed' && (
                        <button
                          onClick={() => setSelectedReceiptPayment(p)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors border border-slate-200"
                        >
                          <Receipt className="w-3.5 h-3.5 text-[#0B192C]" />
                          <span>Receipt</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MY FINANCIAL STATEMENT */}
      {activeTab === 'statement' && (
        <div className="space-y-6">
          {/* Member Statement Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Individual Financial Statement
                </span>
                <h3 className="font-serif font-bold text-2xl text-slate-900">
                  {currentUser.full_name}
                </h3>
                <p className="text-xs text-slate-500 font-num">
                  Phone: {currentUser.phone} · Role: {t.roles[userRole]}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 block uppercase">Total Confirmed Contributions</span>
                <span className="text-3xl font-num font-bold text-[#0B192C]">
                  {currencySymbol}{myStatement.confirmed_contributions.toFixed(2)}
                </span>
              </div>
            </div>

            {/* 3 Metric Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-bold">
                  Target Contribution
                </span>
                <span className="text-xl font-num font-bold text-slate-900 block mt-1">
                  {currencySymbol}{myStatement.expected_contributions.toFixed(2)}
                </span>
                <span className="text-[11px] text-slate-500">Per cycle requirement</span>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <span className="text-[10px] text-amber-700 block uppercase tracking-wider font-bold">
                  Pending Verification
                </span>
                <span className="text-xl font-num font-bold text-amber-900 block mt-1">
                  {currencySymbol}{myStatement.pending_contributions.toFixed(2)}
                </span>
                <span className="text-[11px] text-amber-700">Awaiting Treasurer review</span>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-bold">
                  Outstanding Balance
                </span>
                <span className={myStatement.outstanding_balance > 0 ? 'text-xl font-num font-bold text-rose-700 block mt-1' : 'text-xl font-num font-bold text-emerald-700 block mt-1'}>
                  {currencySymbol}{myStatement.outstanding_balance.toFixed(2)}
                </span>
                <span className="text-[11px] text-slate-500">{myStatement.outstanding_balance > 0 ? 'Payment in arrears' : 'Up to date'}</span>
              </div>
            </div>

            {/* My Payment History Table */}
            <div className="space-y-3 pt-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                My Transaction History
              </h4>

              {myStatement.payments.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-4">You have not recorded any contributions yet.</p>
              ) : (
                <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
                  {myStatement.payments.map((p) => (
                    <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold uppercase text-slate-900">{p.method}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            p.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : p.status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {p.status}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 font-mono block mt-0.5">
                          Ref: {p.reference} · {p.paid_on}
                        </span>
                        {p.rejection_reason && (
                          <span className="text-xs text-rose-700 font-medium block mt-0.5">
                            Reason: {p.rejection_reason}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-num font-bold text-sm text-slate-900 mr-1">
                          {currencySymbol}{Number(p.amount).toFixed(2)}
                        </span>
                        {p.status === 'confirmed' && (
                          <button
                            onClick={() => setSelectedReceiptPayment(p)}
                            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg border border-slate-300 transition-colors flex items-center gap-1"
                          >
                            <Receipt className="w-3.5 h-3.5 text-[#0B192C]" />
                            <span>Receipt</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setDisputePaymentId(p.id);
                            setIsDisputeModalOpen(true);
                          }}
                          className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-semibold rounded-lg border border-amber-200 transition-colors flex items-center gap-1"
                          title="Report discrepancy or uncredited payment"
                        >
                          <Scale className="w-3 h-3 text-amber-700" />
                          <span className="hidden sm:inline">Dispute</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PAYOUTS & 2-OFFICER APPROVALS */}
      {activeTab === 'payouts' && (
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-3">
            <Vote className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <div className="text-xs text-blue-900 space-y-1">
              <span className="font-bold uppercase tracking-wider block">Loss Control & Chairman Multi-Signature Governance</span>
              <p>
                To eliminate unauthorized disbursements, every pot payout requires verified affirmative votes from at least <strong>two distinct active officers (Chairman, Treasurer, or Loss Control Officer)</strong> before funds are released.
              </p>
            </div>
          </div>

          {/* Active Approvals Console */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Active Governance Approvals
              </h3>
              {canManagePayouts && (
                <button
                  type="button"
                  onClick={() => {
                    if (!showProposePayout) {
                      setPayoutRecipientId(members[0]?.user_id || '');
                      setPayoutAmount(String(Number(club.contribution_amount) * Math.max(1, members.length)));
                      setPayoutCycleNo(String(payouts.length + 1));
                    }
                    setShowProposePayout(!showProposePayout);
                  }}
                  className="px-3.5 py-2 min-h-[38px] text-xs font-semibold bg-[#0B192C] hover:bg-[#1E3E62] text-white rounded-xl flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-[#E5B842]" />
                  <span>{showProposePayout ? t.common.cancel : 'Propose Payout Release'}</span>
                </button>
              )}
            </div>

            {/* Propose Payout Release Form */}
            {canManagePayouts && showProposePayout && (
              <form
                onSubmit={handleProposePayout}
                className="p-5 bg-white rounded-2xl border border-[#E5B842]/50 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h4 className="font-serif font-bold text-sm text-[#0B192C]">
                    Initiate 2-Officer Payout Approval
                  </h4>
                  <span className="text-[10px] font-mono bg-[#0B192C] text-[#E5B842] px-2 py-0.5 rounded">
                    {club.currency === 'ZiG' ? 'ZiG / ZWG' : club.currency}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Recipient Member
                    </label>
                    <select
                      required
                      value={payoutRecipientId}
                      onChange={(e) => setPayoutRecipientId(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                    >
                      {members.map((m) => (
                        <option key={m.user_id} value={m.user_id}>
                          {m.profile?.full_name || m.user_id}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Amount ({club.currency})
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      className="w-full px-3 py-2 font-num font-semibold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Cycle #
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={payoutCycleNo}
                      onChange={(e) => setPayoutCycleNo(e.target.value)}
                      className="w-full px-3 py-2 font-num bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Scheduled Date
                    </label>
                    <input
                      type="date"
                      required
                      value={payoutDate}
                      onChange={(e) => setPayoutDate(e.target.value)}
                      className="w-full px-3 py-2 font-num bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Justification / Meeting Minute Reference
                  </label>
                  <input
                    type="text"
                    value={payoutNotes}
                    onChange={(e) => setPayoutNotes(e.target.value)}
                    placeholder="e.g., Cycle 2 rotating pot verified against EcoCash statement"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] text-slate-500">
                    Submitting records your 1st officer signature. A distinct 2nd officer must approve.
                  </span>
                  <button
                    type="submit"
                    disabled={isProposingPayout}
                    className="px-4 py-2 text-xs font-semibold bg-[#E5B842] hover:bg-[#d4a835] text-[#0B192C] rounded-xl transition-colors disabled:opacity-50 whitespace-nowrap"
                  >
                    {isProposingPayout ? 'Submitting...' : 'Submit & Sign (1/2)'}
                  </button>
                </div>
              </form>
            )}

            {approvals.length === 0 ? (
              <p className="text-xs text-slate-500 italic p-4 bg-white rounded-xl border border-slate-200">
                No open payout approval requests pending votes.
              </p>
            ) : (
              approvals.map((a) => {
                const proposedRecipient = (a.proposed_value as { recipient_name?: string })?.recipient_name;
                return (
                  <div key={a.id} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-[#0B192C] uppercase tracking-wide">
                            Payout Release Request
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            a.status === 'passed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {a.status === 'passed' ? 'Approved (2/2 Signatures)' : `${a.yesVotesCount}/${a.required_officer_votes} Loss Control Approvals`}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          Proposed by <strong className="text-slate-800">{a.proposer?.full_name}</strong> on {new Date(a.created_at).toLocaleDateString()}
                          {proposedRecipient ? <> · Recipient: <strong className="text-slate-800">{proposedRecipient}</strong></> : null}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-slate-400 block uppercase">Disbursal Amount</span>
                        <span className="text-2xl font-num font-bold text-[#0B192C]">
                          {currencySymbol}{Number((a.proposed_value as { amount?: number }).amount || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Officer Signatures List */}
                    <div className="text-xs space-y-1">
                      <span className="font-semibold text-slate-700">Authorised Signatures:</span>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {a.votes.map((v) => (
                          <span
                            key={v.voter_id}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium ${
                              v.vote === 'yes'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}
                          >
                            <Check className={`w-3.5 h-3.5 ${v.vote === 'yes' ? 'text-emerald-600' : 'text-rose-600'}`} />
                            <span>{v.voter?.full_name} ({v.vote === 'yes' ? 'Signed' : 'Declined'})</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Officer Voting Action */}
                    {canManagePayouts && a.status === 'open' && (
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCastVote(a.id, 'no')}
                          className="px-3.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors border border-rose-200"
                        >
                          Decline Payout
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCastVote(a.id, 'yes')}
                          className="px-4 py-1.5 text-xs font-semibold bg-[#0B192C] text-white hover:bg-[#1E3E62] rounded-lg transition-colors flex items-center gap-1.5 shadow-sm active:scale-95"
                        >
                          <Check className="w-3.5 h-3.5 text-[#E5B842]" />
                          <span>Cast Approval Vote (Loss Control Signoff)</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Mode A Schedule */}
          {club.mode === 'rotating' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-900">
                Rotating Payout Order (Mode A)
              </h3>
              <div className="divide-y divide-slate-100">
                {members.map((m) => (
                  <div key={m.user_id} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0B192C] text-[#E5B842] font-mono font-bold flex items-center justify-center text-[10px]">
                        {m.payout_order || 1}
                      </span>
                      <span className="font-semibold text-slate-900">{m.profile.full_name}</span>
                    </div>
                    <span className="font-mono text-slate-500">
                      Cycle {m.payout_order || 1} Pot: {currencySymbol}{(Number(club.contribution_amount) * members.length).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MEMBERS & ROLES (Preserved from Phase 1) */}
      {activeTab === 'members' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Active Club Members
              </h3>
              <p className="text-xs text-slate-500">Roles, responsibilities, and democratic participation.</p>
            </div>

            {isOrganizer && (
              <button
                onClick={() => setIsLeadershipModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B192C] text-white hover:bg-[#1E3E62] text-xs font-semibold rounded-xl transition-all shadow-sm"
              >
                <Award className="w-4 h-4 text-[#E5B842]" />
                <span>Leadership Handover / Elections</span>
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
            {members.map((m) => {
              const isTargetSelf = m.user_id === currentUser.id;
              return (
                <div key={m.user_id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#0B192C] text-[#E5B842] font-serif font-bold flex items-center justify-center shrink-0 border border-[#E5B842]/40">
                      {m.profile?.full_name?.charAt(0) || 'M'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">
                          {m.profile?.full_name}
                        </span>
                        {isTargetSelf && (
                          <span className="text-[10px] bg-slate-100 text-slate-600 font-medium px-1.5 py-0.5 rounded">
                            You
                          </span>
                        )}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                          m.role === 'organizer'
                            ? 'bg-amber-100 text-amber-900'
                            : m.role === 'treasurer'
                            ? 'bg-blue-100 text-blue-900'
                            : m.role === 'officer'
                            ? 'bg-purple-100 text-purple-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {t.roles[m.role]}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="font-num">{m.profile?.phone || 'No phone'}</span>
                        <span>·</span>
                        <span>Joined {new Date(m.joined_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isOrganizer && !isTargetSelf && (
                      <select
                        value={m.role}
                        onChange={(e) => handleRoleChange(m.user_id, e.target.value as MemberRole)}
                        className="text-xs bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                      >
                        <option value="member">{t.roles.member}</option>
                        <option value="officer">{t.roles.officer}</option>
                        <option value="treasurer">{t.roles.treasurer}</option>
                        <option value="organizer">{t.roles.organizer}</option>
                      </select>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: CONSTITUTION & RULES (Preserved from Phase 1) */}
      {activeTab === 'constitution' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <h3 className="font-serif font-bold text-xl text-slate-900 mb-1">
              Club Constitution & Governance Rules
            </h3>
            <p className="text-xs text-slate-500">
              Immutable governing rules for {club.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-slate-700 block">Rule 1: Non-Custodial Architecture</span>
              <p className="text-slate-600 leading-relaxed">
                ChiRound never holds, transfers, or escrows members' funds. All money resides directly in member accounts.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-slate-700 block">Rule 2: Loss Control & Chairman Approval</span>
              <p className="text-slate-600 leading-relaxed">
                Pot releases and payout disbursements require verified signatures from at least 2 distinct officers (Chairman, Treasurer, or Loss Control Officer).
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-slate-700 block">Rule 3: Ledger Currency Isolation</span>
              <p className="text-slate-600 leading-relaxed">
                Transactions are bound to <strong className="font-mono">{club.currency}</strong>. Conversions from other currencies must be explicitly logged.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-slate-700 block">Rule 4: Early Exit Penalty</span>
              <p className="text-slate-600 leading-relaxed">
                Exiting members receive strictly confirmed payments minus <strong className="font-num">{club.early_exit_penalty_pct}%</strong> on the share-out date.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: HISTORY LOG (Preserved from Phase 1) */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                {t.audit.title}
              </h3>
              <p className="text-xs text-slate-500">
                {t.audit.subtitle}
              </p>
            </div>

            <button
              onClick={handleVerifyChain}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B192C] text-white hover:bg-[#1E3E62] text-xs font-mono font-semibold rounded-lg transition-colors shadow-sm self-start sm:self-auto"
            >
              <CheckCircle className="w-3.5 h-3.5 text-[#E5B842]" />
              <span>Verify Cryptographic Chain</span>
            </button>
          </div>

          {chainVerified !== null && (
            <div className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
              chainVerified ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>{t.audit.verifiedChain}</strong>: All SHA-256 block hashes match their parent hashes consecutively.</span>
            </div>
          )}

          <div className="space-y-3">
            {historyLogs.map((log) => (
              <div key={log.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                      #{log.id}
                    </span>
                    <span className="text-xs font-bold text-[#0B192C]">
                      {log.action}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      by {log.actor_name || 'System'}
                    </span>
                  </div>
                  <span className="text-[11px] font-num text-slate-400">
                    {new Date(log.created_at).toLocaleString()}
                  </span>
                </div>

                <div className="font-mono text-[11px] text-slate-600 space-y-1">
                  <div className="truncate">
                    <span className="text-slate-400">Hash: </span>
                    <span className="text-[#0B192C] font-semibold">{log.hash}</span>
                  </div>
                  <div className="truncate">
                    <span className="text-slate-400">Prev: </span>
                    <span className="text-slate-500">{log.prev_hash}</span>
                  </div>
                </div>

                {log.details && Object.keys(log.details).length > 0 && (
                  <pre className="p-2 bg-slate-50 rounded-lg text-[10px] font-mono text-slate-700 overflow-x-auto">
                    {JSON.stringify(log.details, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: DEMOCRATIC REFERENDUMS & BALLOTS */}
      {activeTab === 'ballots' && (
        <div className="space-y-4">
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Vote className="w-5 h-5 text-purple-700 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-purple-950 uppercase tracking-wide">
                  Democratic Member Referendums
                </h4>
                <p className="text-xs text-purple-800">
                  1 Member = 1 Vote. Participate in constitutional amendments, contribution adjustments, and club decisions.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsBallotModalOpen(true)}
              className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3E62] transition-colors shrink-0 flex items-center gap-1.5"
            >
              <Vote className="w-4 h-4 text-[#E5B842]" />
              <span>Open Ballot Chamber</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ballots.map(ballot => {
              const isClosed = ballot.status === 'closed' || new Date(ballot.deadline) < new Date();
              return (
                <div key={ballot.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      isClosed ? 'bg-slate-200 text-slate-700' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {isClosed ? 'Closed' : 'Active Referendum'}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Closes {new Date(ballot.deadline).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-slate-900">
                    {ballot.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {ballot.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-mono">
                      {ballot.votes?.length || 0} votes recorded
                    </span>
                    <button
                      onClick={() => setIsBallotModalOpen(true)}
                      className="text-xs font-semibold text-[#0B192C] hover:underline flex items-center gap-1"
                    >
                      {ballot.userHasVoted ? 'View Results' : 'Cast Vote'} <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 8: DISPUTE RESOLUTION CHAMBER */}
      {activeTab === 'disputes' && (
        <div className="space-y-4">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Scale className="w-5 h-5 text-amber-700 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                  Formal Dispute Resolution
                </h4>
                <p className="text-xs text-amber-800">
                  Report discrepancies, attach payment trace IDs, and view official arbitration rulings signed into the audit log.
                </p>
              </div>
            </div>

            <button
              onClick={() => { setDisputePaymentId(undefined); setIsDisputeModalOpen(true); }}
              className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3E62] transition-colors shrink-0 flex items-center gap-1.5"
            >
              <Scale className="w-4 h-4 text-[#E5B842]" />
              <span>Report Grievance / Discrepancy</span>
            </button>
          </div>

          <div className="space-y-3">
            {disputes.length === 0 ? (
              <div className="p-6 bg-white rounded-2xl border border-slate-200 text-center text-slate-500">
                <Scale className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="font-semibold text-slate-700">No active grievances</p>
                <p className="text-xs text-slate-400">All member records and transactions are verified without disputes.</p>
              </div>
            ) : (
              disputes.map(dispute => (
                <div key={dispute.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        dispute.status === 'resolved' ? 'bg-emerald-100 text-emerald-800' :
                        dispute.status === 'under_review' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {dispute.status.replace('_', ' ')}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">{dispute.title}</h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      Filed: {new Date(dispute.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {dispute.description}
                  </p>

                  {dispute.resolution_notes && (
                    <div className="p-2.5 bg-emerald-50 rounded-xl text-xs text-emerald-900 border border-emerald-100">
                      <span className="font-bold">Ruling: </span>{dispute.resolution_notes}
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                    <span>Raiser: {dispute.raiser?.full_name || 'Member'}</span>
                    <button
                      onClick={() => { setDisputePaymentId(undefined); setIsDisputeModalOpen(true); }}
                      className="font-semibold text-[#0B192C] hover:underline"
                    >
                      Open in Resolution Chamber →
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 9: FRAUD & INTEGRITY ALERTS (OFFICERS ONLY) */}
      {activeTab === 'fraud_alerts' && isTreasurer && (
        <div className="space-y-4">
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-rose-950 uppercase tracking-wide">
                  Advisory Security & Anomaly Detection
                </h4>
                <p className="text-xs text-rose-800">
                  Flags duplicate payment references, anomalous contribution spikes, and rapid submissions for officer investigation.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsFraudAlertsModalOpen(true)}
              className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3E62] transition-colors shrink-0 flex items-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Inspect Security Center</span>
            </button>
          </div>

          <div className="space-y-3">
            {fraudAlerts.map(alert => (
              <div key={alert.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      alert.severity === 'critical' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{alert.alert_type.replace(/_/g, ' ').toUpperCase()}</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold ${alert.status === 'cleared' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {alert.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-xs text-slate-700">{alert.description}</p>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>Detected: {new Date(alert.created_at).toLocaleString()}</span>
                  <button
                    onClick={() => setIsFraudAlertsModalOpen(true)}
                    className="font-semibold text-[#0B192C] hover:underline"
                  >
                    View Anomaly Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Phase 2 Financial Modals */}
      <RecordPaymentModal
        isOpen={isRecordPaymentOpen}
        onClose={() => setIsRecordPaymentOpen(false)}
        club={club}
        currentLanguage={currentLanguage}
        onPaymentRecorded={refreshData}
      />

      <TreasurerQueueModal
        isOpen={isTreasurerQueueOpen}
        onClose={() => setIsTreasurerQueueOpen(false)}
        club={club}
        currentLanguage={currentLanguage}
        onQueueUpdated={refreshData}
      />

      {selectedReceiptPayment && (
        <DigitalReceiptModal
          isOpen={true}
          onClose={() => setSelectedReceiptPayment(null)}
          payment={selectedReceiptPayment}
          club={club}
          currentLanguage={currentLanguage}
        />
      )}

      <ExchangeRateModal
        isOpen={isExchangeRateOpen}
        onClose={() => setIsExchangeRateOpen(false)}
        clubId={club.id}
        currentLanguage={currentLanguage}
        onRateAdded={refreshData}
      />

      {/* Phase 3 Trust & Governance Modals */}
      <BallotManagerModal
        clubId={club.id}
        isOpen={isBallotModalOpen}
        onClose={() => setIsBallotModalOpen(false)}
        currentUser={currentUser}
        userRole={userRole}
        currentLanguage={currentLanguage}
        onDataUpdated={refreshData}
      />

      <DisputeResolutionModal
        clubId={club.id}
        isOpen={isDisputeModalOpen}
        onClose={() => { setIsDisputeModalOpen(false); setDisputePaymentId(undefined); }}
        currentUser={currentUser}
        userRole={userRole}
        currentLanguage={currentLanguage}
        onDataUpdated={refreshData}
        defaultPaymentId={disputePaymentId}
      />

      <FraudAlertsModal
        clubId={club.id}
        isOpen={isFraudAlertsModalOpen}
        onClose={() => setIsFraudAlertsModalOpen(false)}
        currentUser={currentUser}
        userRole={userRole}
        currentLanguage={currentLanguage}
        onDataUpdated={refreshData}
      />

      <TransparencyReportModal
        clubId={club.id}
        isOpen={isTransparencyModalOpen}
        onClose={() => setIsTransparencyModalOpen(false)}
        currentUser={currentUser}
        userRole={userRole}
        currentLanguage={currentLanguage}
      />

      <LeadershipHandoverModal
        clubId={club.id}
        isOpen={isLeadershipModalOpen}
        onClose={() => setIsLeadershipModalOpen(false)}
        currentUser={currentUser}
        userRole={userRole}
        currentLanguage={currentLanguage}
        onDataUpdated={refreshData}
      />

      {/* Level 4 Modals: ChiRound Trust Score & Contribution Reminders */}
      <TrustScoreModal
        clubId={club.id}
        isOpen={isTrustScoreOpen}
        onClose={() => setIsTrustScoreOpen(false)}
        currentLanguage={currentLanguage}
      />

      <ReminderConfigModal
        club={club}
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        userRole={userRole}
        currentLanguage={currentLanguage}
        onUpdated={refreshData}
      />
    </div>
  );
};
