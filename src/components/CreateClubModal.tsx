import React, { useState } from 'react';
import { ClubMode, ContributionFrequency, CurrencyCode, LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  X, 
  Layers, 
  RotateCw, 
  PiggyBank, 
  Coins, 
  Calendar, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

interface CreateClubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClubCreated: (clubId: string) => void;
  currentLanguage: LanguageCode;
}

export const CreateClubModal: React.FC<CreateClubModalProps> = ({
  isOpen,
  onClose,
  onClubCreated,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [mode, setMode] = useState<ClubMode>('rotating');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [contributionAmount, setContributionAmount] = useState('50.00');
  const [frequency, setFrequency] = useState<ContributionFrequency>('monthly');
  const [earlyExitPenaltyPct, setEarlyExitPenaltyPct] = useState('0');
  const [shareOutDate, setShareOutDate] = useState('2027-12-15');

  if (!isOpen) return null;

  const handleNext = () => {
    setErrorMessage(null);
    if (step === 1) {
      if (!name.trim()) {
        setErrorMessage('Please enter a club name.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const amount = parseFloat(contributionAmount);
      if (isNaN(amount) || amount <= 0) {
        setErrorMessage('Please enter a valid contribution amount greater than 0.');
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      if (mode === 'partner_held' && !shareOutDate) {
        throw new Error('A share-out date is required for partner-held clubs.');
      }

      const newClub = await dataService.createClub({
        name,
        description,
        mode,
        currency,
        contribution_amount: parseFloat(contributionAmount),
        frequency,
        early_exit_penalty_pct: parseFloat(earlyExitPenaltyPct) || 0,
        share_out_date: mode === 'partner_held' ? shareOutDate : undefined,
      });

      setIsSubmitting(false);
      onClubCreated(newClub.id);
      onClose();
    } catch (err: unknown) {
      setIsSubmitting(false);
      const message = err instanceof Error ? err.message : t.common.error;
      setErrorMessage(dataService.getLocalizedError(message, currentLanguage));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5B842] text-[#0B192C] flex items-center justify-center font-bold">
              CR
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white leading-tight">
                {t.createModal.title}
              </h3>
              <p className="text-xs text-amber-200/80">
                Step {step} of 3: {step === 1 ? t.createModal.step1Title : step === 2 ? t.createModal.step2Title : t.createModal.step3Title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="w-full bg-slate-100 h-1.5 flex">
          <div className={`h-full transition-all duration-300 bg-[#E5B842] ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`} />
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mx-5 mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {/* STEP 1: Name, Description & Mode */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                  {t.createModal.clubName} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.createModal.clubNamePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                  {t.createModal.description}
                </label>
                <textarea
                  rows={2}
                  placeholder={t.createModal.descriptionPlaceholder}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">
                  {t.createModal.selectMode} *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Mode A */}
                  <div
                    onClick={() => setMode('rotating')}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      mode === 'rotating'
                        ? 'border-[#0B192C] bg-amber-50/40 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-2 rounded-lg ${mode === 'rotating' ? 'bg-[#0B192C] text-[#E5B842]' : 'bg-slate-100 text-slate-600'}`}>
                        <RotateCw className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-xs text-slate-900 leading-tight">
                        {t.modes.rotating}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {t.modes.rotatingDesc}
                    </p>
                  </div>

                  {/* Mode B */}
                  <div
                    onClick={() => setMode('partner_held')}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      mode === 'partner_held'
                        ? 'border-[#0B192C] bg-amber-50/40 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-2 rounded-lg ${mode === 'partner_held' ? 'bg-[#0B192C] text-[#E5B842]' : 'bg-slate-100 text-slate-600'}`}>
                        <PiggyBank className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-xs text-slate-900 leading-tight">
                        {t.modes.partner_held}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {t.modes.partner_heldDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Currency & Contribution */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Currency Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                  {t.createModal.selectCurrency} *
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      currency === 'USD'
                        ? 'border-[#0B192C] bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800 bg-white'
                    }`}
                  >
                    <span className="block font-bold text-xs sm:text-sm">USD ($)</span>
                    <span className="text-[10px] opacity-80 block mt-0.5">US Dollar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrency('ZiG')}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      currency === 'ZiG'
                        ? 'border-[#0B192C] bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800 bg-white'
                    }`}
                  >
                    <span className="block font-bold text-xs sm:text-sm">ZiG / ZWG</span>
                    <span className="text-[10px] opacity-80 block mt-0.5">Zim Gold</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrency('ZAR')}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      currency === 'ZAR'
                        ? 'border-[#0B192C] bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800 bg-white'
                    }`}
                  >
                    <span className="block font-bold text-xs sm:text-sm">ZAR (R)</span>
                    <span className="text-[10px] opacity-80 block mt-0.5">SA Rand</span>
                  </button>
                </div>
                <div className="mt-2 p-2.5 bg-amber-50 rounded-xl border border-amber-200/70 text-[11px] text-amber-900 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{t.createModal.currencyWarning}</span>
                </div>
              </div>

              {/* Amount & Frequency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                    {t.createModal.contributionAmount} ({currency}) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-mono font-bold text-slate-400">
                      {currency === 'USD' ? '$' : currency === 'ZiG' ? 'ZiG' : 'R'}
                    </span>
                    <input
                      type="number"
                      step="any"
                      min="1"
                      required
                      placeholder={t.createModal.contributionPlaceholder}
                      value={contributionAmount}
                      onChange={(e) => setContributionAmount(e.target.value)}
                      className="w-full pl-12 pr-3.5 py-2.5 text-sm font-num bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                    {t.createModal.frequency} *
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as ContributionFrequency)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
                  >
                    <option value="weekly">{t.frequencies.weekly}</option>
                    <option value="fortnightly">{t.frequencies.fortnightly}</option>
                    <option value="monthly">{t.frequencies.monthly}</option>
                    <option value="daily">{t.frequencies.daily}</option>
                    <option value="custom">{t.frequencies.custom}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Rules & Constitution */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-1">
                  Summary Constitution
                </h4>
                <div className="text-xs text-slate-600 space-y-1">
                  <p><span className="font-semibold text-slate-800">Mode:</span> {mode === 'rotating' ? 'Rotating ROSCA' : 'Partner-Held ASCA'}</p>
                  <p><span className="font-semibold text-slate-800">Contribution:</span> <span className="font-num font-semibold text-slate-900">{currency === 'USD' ? '$' : currency === 'ZiG' ? 'ZiG ' : 'R '}{contributionAmount}</span> ({frequency})</p>
                  <p><span className="font-semibold text-slate-800">Governance:</span> 2 distinct officer approvals (Chairman / Loss Control Officer) required for financial releases.</p>
                </div>
              </div>

              {/* Mode B Share-Out Date */}
              {mode === 'partner_held' && (
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                    {t.createModal.shareOutDate} *
                  </label>
                  <input
                    type="date"
                    required
                    value={shareOutDate}
                    onChange={(e) => setShareOutDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">{t.createModal.shareOutDateHelp}</p>
                </div>
              )}

              {/* Early Exit Penalty */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
                  {t.createModal.earlyExitPenaltyPct}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={earlyExitPenaltyPct}
                    onChange={(e) => setEarlyExitPenaltyPct(e.target.value)}
                    className="w-24 px-3 py-2 text-xs font-num bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{t.createModal.earlyExitPenaltyHelp}</p>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>
                  As creator, you will be designated the <strong>Chairman</strong> and will cryptographically sign the Genesis record in the tamper-evident history log.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Controls */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((step - 1) as 1 | 2)}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.createModal.backBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800"
            >
              {t.createModal.cancelBtn}
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 text-xs font-semibold bg-[#0B192C] text-white rounded-xl hover:bg-[#1E3E62] transition-colors flex items-center gap-1.5 shadow-sm active:scale-95"
            >
              <span>{t.createModal.nextBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="px-5 py-2.5 text-xs font-semibold bg-[#E5B842] text-[#0B192C] rounded-xl hover:bg-[#d4a835] transition-colors flex items-center gap-1.5 shadow-sm active:scale-95 disabled:opacity-50"
            >
              <span>{isSubmitting ? t.createModal.creating : t.createModal.submitBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
