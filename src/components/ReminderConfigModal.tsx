import React, { useState, useEffect } from 'react';
import {
  Club,
  ContributionFrequency,
  LanguageCode,
  MemberRole,
} from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import {
  AlertTriangle,
  Bell,
  CalendarClock,
  CheckCircle2,
  Send,
  Settings2,
  ShieldCheck,
  X,
} from 'lucide-react';

interface ReminderConfigModalProps {
  club: Club;
  isOpen: boolean;
  onClose: () => void;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
  onUpdated: () => void;
}

export const ReminderConfigModal: React.FC<ReminderConfigModalProps> = ({
  club,
  isOpen,
  onClose,
  userRole,
  currentLanguage,
  onUpdated,
}) => {
  const t = translations[currentLanguage];
  const initialConfig = dataService.getClubReminderConfig(club.id);

  const [enabled, setEnabled] = useState(initialConfig.enabled);
  const [daysBeforeDue, setDaysBeforeDue] = useState(String(initialConfig.days_before_due));
  const [notifyOnOverdue, setNotifyOnOverdue] = useState(initialConfig.notify_on_overdue);
  const [cadence, setCadence] = useState<'daily' | 'weekly' | 'per_cycle'>(initialConfig.cadence);
  const [customMessage, setCustomMessage] = useState(initialConfig.custom_message || '');

  // Flexible Contribution Settings
  const [targetAmount, setTargetAmount] = useState(String(club.contribution_amount));
  const [frequency, setFrequency] = useState<ContributionFrequency>(club.frequency);

  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const cfg = dataService.getClubReminderConfig(club.id);
      setEnabled(cfg.enabled);
      setDaysBeforeDue(String(cfg.days_before_due));
      setNotifyOnOverdue(cfg.notify_on_overdue);
      setCadence(cfg.cadence);
      setCustomMessage(cfg.custom_message || '');
      setTargetAmount(String(club.contribution_amount));
      setFrequency(club.frequency);
      setSuccessMsg(null);
      setErrorMsg(null);
    }
  }, [isOpen, club.id, club.contribution_amount, club.frequency]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isOfficial = userRole === 'organizer' || userRole === 'treasurer' || userRole === 'officer';
  const isChairmanOrLossControl = userRole === 'organizer' || userRole === 'officer';
  const healthList = dataService.evaluateClubContributionHealth(club.id);
  const currencySymbol = club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R ';

  const handleSaveReminders = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await dataService.updateClubReminderConfig({
        clubId: club.id,
        enabled,
        daysBeforeDue: parseInt(daysBeforeDue, 10) || 0,
        notifyOnOverdue,
        cadence,
        includeWhatsappTemplate: true,
        customMessage,
      });
      setSuccessMsg(`${t.common.success}: ${t.level4.saveRemindersBtn}`);
      onUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setErrorMsg(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const handleUpdateSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await dataService.updateClubContributionSettings({
        clubId: club.id,
        contributionAmount: parseFloat(targetAmount),
        frequency,
      });
      setSuccessMsg(`${t.common.success}: ${t.level4.updateScheduleBtn}`);
      onUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setErrorMsg(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const handleDispatchNow = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await dataService.dispatchDueAndOverdueReminders(club.id);
      setSuccessMsg(`${t.common.success}: ${res.sentCount} ${t.nav.notifications.toLowerCase()}.`);
      onUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.common.error;
      setErrorMsg(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'on_track':
        return { label: t.level4.statusOnTrack, cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
      case 'partial_progress':
        return { label: t.level4.statusPartialProgress, cls: 'text-blue-700 bg-blue-50 border-blue-200' };
      case 'due_soon':
        return { label: t.level4.statusDueSoon, cls: 'text-amber-800 bg-amber-50 border-amber-200' };
      default:
        return { label: t.level4.statusOverdue, cls: 'text-rose-800 bg-rose-50 border-rose-200' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                {t.level4.remindersTitle}
              </h3>
              <p className="text-xs text-slate-300">{t.level4.remindersSubtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.common.close}
            className="min-h-[40px] min-w-[40px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Overdue & Contribution Schedule Health */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {club.name} · {t.frequencies[club.frequency]} ({currencySymbol}
                {Number(club.contribution_amount).toFixed(2)})
              </h4>

              {isOfficial && (
                <button
                  type="button"
                  onClick={handleDispatchNow}
                  className="px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-xl bg-[#0B192C] hover:bg-[#1E3E62] text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#E5B842]" />
                  <span>{t.level4.sendRemindersNowBtn}</span>
                </button>
              )}
            </div>

            <div className="border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
              {healthList.map((memberHealth) => {
                const badge = getStatusLabel(memberHealth.status);
                return (
                  <div
                    key={memberHealth.member_id}
                    className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-xs sm:text-sm text-slate-900">
                          {memberHealth.full_name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          · {t.roles[memberHealth.role]}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                        <span>
                          {t.level4.nextDueDate}:{' '}
                          <strong className="font-num text-slate-700">{memberHealth.next_due_date}</strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.finance.arrears}:{' '}
                          <strong className="font-num text-slate-800">
                            {currencySymbol}
                            {memberHealth.arrears_amount.toFixed(2)}
                          </strong>
                        </span>
                        {memberHealth.irregular_income_protected && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-blue-700 font-medium">
                              {t.level4.irregularIncomeProtectedTag}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border self-start sm:self-center whitespace-nowrap ${badge.cls}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reminder Rules Form */}
          <form onSubmit={handleSaveReminders} className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#0B192C]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                {t.level4.remindersBtn}
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!isOfficial}
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0B192C]"
                />
                <span className="font-medium text-slate-800">{t.level4.remindersEnabled}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!isOfficial}
                  checked={notifyOnOverdue}
                  onChange={(e) => setNotifyOnOverdue(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0B192C]"
                />
                <span className="font-medium text-slate-800">{t.level4.notifyOverdue}</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.level4.daysBeforeDue}
                </label>
                <input
                  type="number"
                  min={0}
                  max={14}
                  disabled={!isOfficial}
                  value={daysBeforeDue}
                  onChange={(e) => setDaysBeforeDue(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-num bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842] disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.level4.reminderCadence}
                </label>
                <select
                  disabled={!isOfficial}
                  value={cadence}
                  onChange={(e) => setCadence(e.target.value as 'daily' | 'weekly' | 'per_cycle')}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842] disabled:opacity-60"
                >
                  <option value="per_cycle">{t.frequencies.monthly}</option>
                  <option value="weekly">{t.frequencies.weekly}</option>
                  <option value="daily">{t.frequencies.daily}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.level4.customMessage}
              </label>
              <input
                type="text"
                disabled={!isOfficial}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842] disabled:opacity-60"
              />
            </div>

            {isOfficial && (
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 min-h-[40px] bg-[#E5B842] hover:bg-[#d4a835] text-[#0B192C] font-semibold text-xs rounded-xl transition-colors"
                >
                  {t.level4.saveRemindersBtn}
                </button>
              </div>
            )}
          </form>

          {/* Configurable Savings Amount & Schedule (Chairman / Loss Control Officer) */}
          {isChairmanOrLossControl && (
            <form onSubmit={handleUpdateSchedule} className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-[#0B192C]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  {t.level4.scheduleConfigTitle} ({club.currency})
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.createModal.contributionAmount} ({club.currency})
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0.01"
                    required
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-num font-bold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.createModal.frequency}
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as ContributionFrequency)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5B842]"
                  >
                    <option value="daily">{t.frequencies.daily}</option>
                    <option value="weekly">{t.frequencies.weekly}</option>
                    <option value="fortnightly">{t.frequencies.fortnightly}</option>
                    <option value="monthly">{t.frequencies.monthly}</option>
                    <option value="custom">{t.frequencies.custom}</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  {t.audit.tamperProofNotice}
                </span>
                <button
                  type="submit"
                  className="px-4 py-2 min-h-[40px] bg-[#0B192C] hover:bg-[#1E3E62] text-white font-semibold text-xs rounded-xl whitespace-nowrap shrink-0 transition-colors"
                >
                  {t.level4.updateScheduleBtn}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs rounded-xl transition-colors"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
