import React, { useState, useEffect } from 'react';
import { CurrencyCode, LanguageCode, Profile } from './types/database';
import { translations } from './lib/i18n';
import { dataService } from './lib/dataService';
import { Header } from './components/Header';
import { ClubCard } from './components/ClubCard';
import { ClubDetailView } from './components/ClubDetailView';
import { CreateClubModal } from './components/CreateClubModal';
import { JoinClubModal } from './components/JoinClubModal';
import { InviteModal } from './components/InviteModal';
import { PersonaSwitcherModal } from './components/PersonaSwitcherModal';
import { SqlSchemaViewerModal } from './components/SqlSchemaViewerModal';
import { ProfileModal } from './components/ProfileModal';
import { NotificationCenterModal } from './components/NotificationCenterModal';
import { OfflineSyncBanner } from './components/OfflineSyncBanner';
import { AboutDeveloperModal } from './components/AboutDeveloperModal';
import { 
  Plus, 
  LogIn, 
  ShieldCheck, 
  Users, 
  PiggyBank, 
  Database, 
  Shield,
  Layers,
  Download,
  AlertCircle,
  Search,
  Mail,
  Code2,
  X
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<Profile>(() => dataService.getCurrentUser());
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(currentUser.language || 'en');
  
  // Navigation & View state
  const [activeView, setActiveView] = useState<'clubs' | 'club-detail'>('clubs');
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [currencyFilter, setCurrencyFilter] = useState<'ALL' | CurrencyCode>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'trust' | 'members' | 'amount'>('default');

  // Modal Visibility states
  const [isCreateClubOpen, setIsCreateClubOpen] = useState(false);
  const [isJoinClubOpen, setIsJoinClubOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isPersonaModalOpen, setIsPersonaModalOpen] = useState(false);
  const [isSchemaModalOpen, setIsSchemaModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  // Trigger re-renders when data updates
  const [dataVersion, setDataVersion] = useState(0);

  const t = translations[currentLanguage];

  // Sync user language when persona changes
  const handleSelectPersona = (userId: string) => {
    const user = dataService.setCurrentUser(userId);
    setCurrentUser(user);
    setCurrentLanguage(user.language);
    setDataVersion(prev => prev + 1);
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    const updated = dataService.updateProfile({ id: currentUser.id, language: lang });
    setCurrentUser(updated);
  };

  // Inspect hash route for auto join links (#join=CR-XXXX)
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#join=')) {
        setIsJoinClubOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const clubs = dataService.getClubsForCurrentUser();
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredClubs = clubs
    .filter(c => currencyFilter === 'ALL' || c.currency === currencyFilter)
    .filter(
      c =>
        !normalizedQuery ||
        c.name.toLowerCase().includes(normalizedQuery) ||
        (c.description || '').toLowerCase().includes(normalizedQuery)
    )
    .sort((a, b) => {
      if (sortBy === 'trust') {
        return (
          dataService.calculateClubTrustScore(b.id).overallScore -
          dataService.calculateClubTrustScore(a.id).overallScore
        );
      }
      if (sortBy === 'members') {
        return dataService.getClubMembers(b.id).length - dataService.getClubMembers(a.id).length;
      }
      if (sortBy === 'amount') {
        return Number(b.contribution_amount) - Number(a.contribution_amount);
      }
      return 0;
    });
  const currencyOverview = dataService.getCurrencySeparatedOverview();
  const selectedClub = selectedClubId ? dataService.getClubById(selectedClubId) : null;

  const handleExportCurrencyCSV = (currency: CurrencyCode) => {
    const csvUrl = dataService.exportCurrencyContributionReportCSV(currency);
    const link = document.createElement('a');
    link.href = csvUrl;
    link.download = `ChiRound_${currency}_Ledger_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 pb-20 md:pb-10">
      {/* Header */}
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        currentUser={currentUser}
        onOpenCreateClub={() => setIsCreateClubOpen(true)}
        onOpenJoinClub={() => setIsJoinClubOpen(true)}
        onOpenPersonaModal={() => setIsPersonaModalOpen(true)}
        onOpenSchemaModal={() => setIsSchemaModalOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAboutModal={() => setIsAboutModalOpen(true)}
        unreadNotificationCount={dataService.getNotifications(currentUser.id).filter(n => !n.is_read).length}
        activeView={activeView}
        onNavigateHome={() => {
          setActiveView('clubs');
          setSelectedClubId(null);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Global Offline Sync & Connectivity Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <OfflineSyncBanner
            currentLanguage={currentLanguage}
            dataVersion={dataVersion}
            onSynced={() => setDataVersion(v => v + 1)}
          />
        </div>

        {activeView === 'club-detail' && selectedClubId ? (
          <ClubDetailView
            clubId={selectedClubId}
            currentLanguage={currentLanguage}
            currentUser={currentUser}
            onBack={() => {
              setActiveView('clubs');
              setSelectedClubId(null);
            }}
            onOpenInviteModal={() => setIsInviteModalOpen(true)}
            onDataUpdated={() => setDataVersion(v => v + 1)}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-7">
            {/* Level 4 Status & Welcome Banner */}
            <div className="bg-gradient-to-r from-[#0B192C] via-[#1E3E62] to-[#0B192C] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 relative overflow-hidden">
              <div className="max-w-3xl space-y-3 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5B842]/20 border border-[#E5B842]/40 text-[#E5B842] text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.level4.heroBadge}</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                  {t.tagline}
                </h1>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                  {t.level4.heroSummary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setIsCreateClubOpen(true)}
                    className="px-4 py-2.5 min-h-[40px] bg-[#E5B842] hover:bg-[#d4a835] text-[#0B192C] font-semibold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.clubs.createBtn}</span>
                  </button>

                  <button
                    onClick={() => setIsJoinClubOpen(true)}
                    className="px-4 py-2.5 min-h-[40px] bg-white/10 hover:bg-white/15 text-white font-medium text-xs rounded-xl border border-white/20 flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
                  >
                    <LogIn className="w-4 h-4 text-[#E5B842]" />
                    <span>{t.clubs.joinBtn}</span>
                  </button>

                  <button
                    onClick={() => setIsSchemaModalOpen(true)}
                    className="px-3.5 py-2.5 min-h-[40px] bg-slate-900/60 hover:bg-slate-900 text-amber-200 text-xs font-mono rounded-xl border border-amber-300/30 flex items-center gap-2 transition-all whitespace-nowrap"
                  >
                    <Database className="w-3.5 h-3.5 text-[#E5B842]" />
                    <span>{t.level4.inspectSqlBtn}</span>
                  </button>
                </div>
              </div>

              {/* Decorative Background Stamp */}
              <div className="absolute right-4 bottom-2 opacity-10 pointer-events-none select-none text-right font-serif text-9xl font-bold">
                CR
              </div>
            </div>

            {/* Dual-Currency / Tri-Currency Segregated Portfolio Overview */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif font-bold text-lg sm:text-xl text-slate-900">
                    {t.level4.currencyLedgersTitle}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {t.level4.currencyIsolationNotice}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currencyOverview.map((summary) => {
                  const symbol = summary.currency === 'USD' ? '$' : summary.currency === 'ZiG' ? 'ZiG ' : 'R ';
                  const ledgerTitle =
                    summary.currency === 'USD'
                      ? t.level4.usdLedgerName
                      : summary.currency === 'ZiG'
                      ? t.level4.zigLedgerName
                      : t.level4.zarLedgerName;

                  return (
                    <div
                      key={summary.currency}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B192C] block">
                            {ledgerTitle}
                          </span>
                          <span className="text-[11px] text-slate-500 font-num">
                            {summary.club_count} {t.level4.clubsCountLabel}
                          </span>
                        </div>

                        <span className="px-2 py-0.5 rounded font-mono text-[11px] font-bold bg-[#0B192C] text-[#E5B842] shrink-0">
                          {summary.currency === 'ZiG' ? 'ZiG / ZWG' : summary.currency}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                          {t.finance.confirmedTotal}
                        </span>
                        <span className="text-2xl font-num font-bold text-[#0B192C]">
                          {symbol}{summary.total_verified_pot.toFixed(2)}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                        <div>
                          <span className="text-slate-400 block text-[10px]">{t.finance.pendingTotal}</span>
                          <span className="font-num font-semibold text-amber-700">
                            {symbol}{summary.total_pending_claims.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">{t.finance.payoutApproved}</span>
                          <span className="font-num font-semibold text-emerald-700">
                            {symbol}{summary.total_approved_payouts.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">{t.level4.overdueMembers}</span>
                          <span className={`font-num font-bold flex items-center gap-1 ${
                            summary.overdue_members_count > 0 ? 'text-rose-700' : 'text-emerald-700'
                          }`}>
                            {summary.overdue_members_count > 0 && <AlertCircle className="w-3 h-3 shrink-0" />}
                            <span>{summary.overdue_members_count}</span>
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleExportCurrencyCSV(summary.currency)}
                        disabled={summary.club_count === 0}
                        className="w-full py-2 min-h-[38px] rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0B192C] flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{t.level4.exportCurrencyCsv} ({summary.currency === 'ZiG' ? 'ZiG/ZWG' : summary.currency})</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clubs Grid Section */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                    {t.clubs.myClubs}
                  </h2>
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-800">{currentUser.full_name}</strong> · {filteredClubs.length} {t.level4.clubsCountLabel}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Explicit Currency Filter Tabs */}
                  <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 gap-1">
                    {(['ALL', 'USD', 'ZiG', 'ZAR'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrencyFilter(code)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                          currencyFilter === code
                            ? 'bg-[#0B192C] text-[#E5B842]'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {code === 'ALL' ? t.level4.allCurrencies : code === 'ZiG' ? 'ZiG / ZWG' : code}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setIsPersonaModalOpen(true)}
                    className="text-xs font-medium text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 px-3 py-1.5 min-h-[36px] rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Users className="w-3.5 h-3.5 text-amber-700" />
                    <span>{t.nav.switchPersona}</span>
                  </button>
                </div>
              </div>

              {/* Search & Sort Controls */}
              {clubs.length > 0 && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search clubs by name or description..."
                      aria-label="Search clubs"
                      className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'default' | 'trust' | 'members' | 'amount')}
                    aria-label="Sort clubs"
                    className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                  >
                    <option value="default">Sort: Default Order</option>
                    <option value="trust">Sort: Highest Trust Score</option>
                    <option value="members">Sort: Most Members</option>
                    <option value="amount">Sort: Contribution Amount</option>
                  </select>
                </div>
              )}

              {filteredClubs.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-300 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#E5B842] flex items-center justify-center mx-auto">
                    <PiggyBank className="w-6 h-6" />
                  </div>
                  <div className="max-w-sm mx-auto">
                    <h3 className="font-serif font-bold text-lg text-slate-900">{t.clubs.emptyClubs}</h3>
                    <p className="text-xs text-slate-500 mt-1">{t.clubs.emptyClubsDesc}</p>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setIsCreateClubOpen(true)}
                      className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3E62] transition-colors"
                    >
                      {t.clubs.createBtn}
                    </button>
                    <button
                      onClick={() => setIsJoinClubOpen(true)}
                      className="px-4 py-2 bg-slate-100 text-slate-800 text-xs font-medium rounded-xl hover:bg-slate-200 transition-colors"
                    >
                      {t.clubs.joinBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredClubs.map((club) => (
                    <ClubCard
                      key={club.id}
                      club={club}
                      currentLanguage={currentLanguage}
                      onSelect={() => {
                        setSelectedClubId(club.id);
                        setActiveView('club-detail');
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Architecture Invariants & Educational Strip */}
            <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#0B192C]" />
                <h3 className="font-serif font-bold text-sm text-slate-900 uppercase tracking-wide">
                  ChiRound Non-Custodial Trust Architecture
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-900 block mb-1">Non-Custodial Escrow</span>
                  ChiRound never touches money. It runs mathematical records and requires 2-officer signatures for payout approvals.
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-900 block mb-1">Dual-Currency Isolation</span>
                  USD, ZiG / ZWG, and ZAR exist on strictly separated ledgers. No silent currency conversion is ever permitted.
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-900 block mb-1">Tamper-Evident SHA-256</span>
                  Every club creation, role promotion, and membership event is hashed into an immutable append-only history chain.
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Branded Footer with Developer Attribution */}
      <footer className="mt-8 bg-[#0B192C] text-slate-300 border-t border-[#1E3E62]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-white text-sm">ChiRound</span>
              <span className="text-[10px] font-mono bg-[#E5B842]/20 text-[#E5B842] px-1.5 py-0.5 rounded border border-[#E5B842]/30">
                v2.4
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Non-custodial Zimbabwean savings group platform (Mukando / ROSCA &amp; ASCA). USD, ZiG / ZWG &amp; ZAR ledgers strictly isolated.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex items-center gap-1.5 text-[11px] text-amber-200">
              <Code2 className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
              <span>Lead Developer:</span>
              <a
                href="mailto:chimwandakayz@gmail.com?subject=ChiRound%20Inquiry"
                className="font-mono text-[#E5B842] hover:underline inline-flex items-center gap-1"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span>chimwandakayz@gmail.com</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <button
                type="button"
                onClick={() => setIsAboutModalOpen(true)}
                className="text-slate-300 hover:text-[#E5B842] transition-colors font-medium"
              >
                About &amp; Backup / Restore
              </button>
              <span className="text-slate-600">·</span>
              <button
                type="button"
                onClick={() => setIsSchemaModalOpen(true)}
                className="text-slate-300 hover:text-[#E5B842] transition-colors font-medium"
              >
                PostgreSQL / RLS Schema
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (Thumb Ergonomics) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B192C]/95 backdrop-blur-md border-t border-[#1E3E62] text-white py-1.5 px-4 flex items-center justify-between">
        <button
          onClick={() => {
            setActiveView('clubs');
            setSelectedClubId(null);
          }}
          className={`flex flex-col items-center justify-center min-h-[44px] px-2 gap-1 ${activeView === 'clubs' ? 'text-[#E5B842]' : 'text-slate-400'}`}
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">{t.level4.mobileClubs}</span>
        </button>

        <button
          onClick={() => setIsCreateClubOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] px-2 gap-1 text-slate-400 hover:text-white"
        >
          <Plus className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">{t.level4.mobileNew}</span>
        </button>

        <button
          onClick={() => setIsJoinClubOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] px-2 gap-1 text-slate-400 hover:text-white"
        >
          <LogIn className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">{t.level4.mobileJoin}</span>
        </button>

        <button
          onClick={() => setIsPersonaModalOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] px-2 gap-1 text-[#E5B842]"
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">{t.level4.mobilePersona}</span>
        </button>

        <button
          onClick={() => setIsSchemaModalOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] px-2 gap-1 text-slate-400 hover:text-white"
        >
          <Database className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">{t.level4.mobileSql}</span>
        </button>
      </nav>

      {/* Modals */}
      <CreateClubModal
        isOpen={isCreateClubOpen}
        onClose={() => setIsCreateClubOpen(false)}
        onClubCreated={(newClubId) => {
          setDataVersion(v => v + 1);
          setSelectedClubId(newClubId);
          setActiveView('club-detail');
        }}
        currentLanguage={currentLanguage}
      />

      <JoinClubModal
        isOpen={isJoinClubOpen}
        onClose={() => setIsJoinClubOpen(false)}
        onClubJoined={(clubId) => {
          setDataVersion(v => v + 1);
          setSelectedClubId(clubId);
          setActiveView('club-detail');
        }}
        currentLanguage={currentLanguage}
      />

      {selectedClub && (
        <InviteModal
          isOpen={isInviteModalOpen}
          onClose={() => setIsInviteModalOpen(false)}
          club={selectedClub}
          currentLanguage={currentLanguage}
          onInviteCreated={() => setDataVersion(v => v + 1)}
        />
      )}

      <PersonaSwitcherModal
        isOpen={isPersonaModalOpen}
        onClose={() => setIsPersonaModalOpen(false)}
        currentUserId={currentUser.id}
        onSelectPersona={handleSelectPersona}
        currentLanguage={currentLanguage}
      />

      <SqlSchemaViewerModal
        isOpen={isSchemaModalOpen}
        onClose={() => setIsSchemaModalOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentUser={currentUser}
        onProfileUpdated={(updated) => {
          setCurrentUser(updated);
          setCurrentLanguage(updated.language);
          setDataVersion(v => v + 1);
        }}
        currentLanguage={currentLanguage}
      />

      <NotificationCenterModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        currentUser={currentUser}
        currentLanguage={currentLanguage}
        onDataUpdated={() => setDataVersion(v => v + 1)}
      />

      <AboutDeveloperModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        currentLanguage={currentLanguage}
        onDataUpdated={() => {
          const refreshedUser = dataService.getCurrentUser();
          setCurrentUser(refreshedUser);
          setCurrentLanguage(refreshedUser.language || 'en');
          setSelectedClubId(null);
          setActiveView('clubs');
          setDataVersion(v => v + 1);
        }}
      />
    </div>
  );
}
