import React, { useState, useEffect } from 'react';
import { Club, LanguageCode, PaymentMethod } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { X, ShieldCheck, AlertTriangle, CheckCircle2, ArrowRight, WifiOff } from 'lucide-react';

interface RecordPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  club: Club;
  currentLanguage: LanguageCode;
  onPaymentRecorded: () => void;
}

export const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({
  isOpen,
  onClose,
  club,
  currentLanguage,
  onPaymentRecorded,
}) => {
  const t = translations[currentLanguage];
  const [amount, setAmount] = useState<string>(String(club.contribution_amount));
  const [method, setMethod] = useState<PaymentMethod>('ecocash');
  const [reference, setReference] = useState<string>('');
  const [paidOn, setPaidOn] = useState<string>(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAmount(String(club.contribution_amount));
      setReference('');
      setNotes('');
      setPaidOn(new Date().toISOString().split('T')[0]);
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  }, [isOpen, club.id, club.contribution_amount]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isOffline = dataService.isEffectivelyOffline();
  const currencyLabel = club.currency === 'ZiG' ? 'ZiG / ZWG' : club.currency;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        throw new Error('Please enter a valid payment amount greater than zero.');
      }

      if (!reference.trim()) {
        throw new Error('A transaction reference code is required.');
      }

      const result = await dataService.submitPaymentSafe({
        clubId: club.id,
        amount: parsedAmount,
        method,
        reference: reference.trim(),
        paidOn,
        notes: notes.trim(),
      });

      setIsSubmitting(false);
      setSuccessMessage(
        result.mode === 'queued_offline' ? t.level4.queuedOfflineSaved : t.paymentModal.success
      );
      setTimeout(() => {
        onPaymentRecorded();
        onClose();
      }, 1200);
    } catch (err: unknown) {
      setIsSubmitting(false);
      const rawMsg = err instanceof Error ? err.message : t.common.error;
      setErrorMessage(dataService.getLocalizedError(rawMsg, currentLanguage));
    }
  };

  const currencySymbol = club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R ';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5B842] text-[#0B192C] flex items-center justify-center font-bold">
              CR
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white leading-tight">
                {t.paymentModal.title}
              </h3>
              <p className="text-xs text-amber-200/80">
                {club.name} · <span className="font-mono">{currencyLabel}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label={t.common.close}
            className="text-slate-400 hover:text-white p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {isOffline && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 text-[11px] text-amber-950 flex items-start gap-2">
              <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>{t.level4.offlineLabel}:</strong> {t.level4.queuedOfflineSaved}
              </span>
            </div>
          )}

          {/* Non-custodial reminder */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/70 text-[11px] text-amber-900 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              {t.finance.pendingVerificationNotice}
            </span>
          </div>

          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Amount Input (Flexible) */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
              {t.paymentModal.amountLabel} ({currencyLabel}) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs font-mono font-bold text-slate-400">
                {currencySymbol}
              </span>
              <input
                type="number"
                step="any"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-12 pr-3.5 py-2.5 text-sm font-num font-bold bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">{t.paymentModal.amountHelp}</p>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
              {t.paymentModal.methodLabel} *
            </label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as PaymentMethod)}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
            >
              <option value="ecocash">{t.paymentMethods.ecocash}</option>
              <option value="onemoney">{t.paymentMethods.onemoney}</option>
              <option value="innbucks">{t.paymentMethods.innbucks}</option>
              <option value="bank_transfer">{t.paymentMethods.bank_transfer}</option>
              <option value="cash">{t.paymentMethods.cash}</option>
              <option value="mukuru_diaspora">{t.paymentMethods.mukuru_diaspora}</option>
              <option value="other">{t.paymentMethods.other}</option>
            </select>
          </div>

          {/* Reference Code with Duplicate Prevention Notice */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
              {t.paymentModal.referenceLabel} *
            </label>
            <input
              type="text"
              required
              placeholder={t.paymentModal.referencePlaceholder}
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
            />
            <p className="text-[11px] text-slate-500 mt-1">{t.paymentModal.referenceHelp}</p>
          </div>

          {/* Date & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
                {t.paymentModal.dateLabel} *
              </label>
              <input
                type="date"
                required
                value={paidOn}
                onChange={(e) => setPaidOn(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
                {t.paymentModal.notesLabel}
              </label>
              <input
                type="text"
                placeholder={t.paymentModal.notesPlaceholder}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all disabled:opacity-50"
            >
              <span>{isSubmitting ? t.paymentModal.submitting : t.paymentModal.submitClaimBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B842]" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
