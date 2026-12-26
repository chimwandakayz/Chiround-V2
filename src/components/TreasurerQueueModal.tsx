import React, { useState, useEffect } from 'react';
import { Club, LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { X, CheckCircle2, XCircle, AlertTriangle, Check } from 'lucide-react';

interface TreasurerQueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  club: Club;
  currentLanguage: LanguageCode;
  onQueueUpdated: () => void;
}

export const TreasurerQueueModal: React.FC<TreasurerQueueModalProps> = ({
  isOpen,
  onClose,
  club,
  currentLanguage,
  onQueueUpdated,
}) => {
  const t = translations[currentLanguage];
  const [rejectingPaymentId, setRejectingPaymentId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setRejectingPaymentId(null);
      setRejectReason('');
      setActionSuccess(null);
      setActionError(null);
    }
  }, [isOpen, club.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const payments = dataService.getClubPayments(club.id);
  const pendingPayments = payments.filter(p => p.status === 'pending');

  const handleConfirm = async (paymentId: string) => {
    setActionError(null);
    setActionSuccess(null);
    try {
      await dataService.confirmPayment(paymentId);
      setActionSuccess(t.treasurerModal.confirmSuccess);
      onQueueUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to confirm payment';
      setActionError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingPaymentId) return;

    setActionError(null);
    setActionSuccess(null);
    try {
      await dataService.rejectPayment(rejectingPaymentId, rejectReason);
      setRejectingPaymentId(null);
      setRejectReason('');
      setActionSuccess('Payment was rejected with audit reason.');
      onQueueUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reject payment';
      setActionError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const currencySymbol = club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R ';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5B842] text-[#0B192C] flex items-center justify-center font-bold">
              TQ
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                {t.treasurerModal.title}
              </h3>
              <p className="text-xs text-amber-200/80">
                {club.name} · {pendingPayments.length} pending review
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

        {/* Status Alerts */}
        {actionSuccess && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}
        {actionError && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <p className="text-xs text-slate-500">
            {t.treasurerModal.subtitle}
          </p>

          {pendingPayments.length === 0 ? (
            <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <Check className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <h4 className="font-semibold text-sm text-slate-800">{t.treasurerModal.emptyQueue}</h4>
              <p className="text-xs text-slate-500 mt-1">All member contributions have been reconciled.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingPayments.map((p) => (
                <div
                  key={p.id}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 hover:border-[#E5B842] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {p.member?.full_name || 'Member'}
                        </span>
                        <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-semibold">
                          {p.method.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 font-mono">
                        Ref: <strong className="text-slate-800">{p.reference}</strong> · Paid: {p.paid_on}
                      </div>
                      {p.notes && (
                        <p className="text-xs text-slate-600 mt-1 italic">
                          "{p.notes}"
                        </p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-base font-num font-bold text-slate-900 block">
                        {currencySymbol}{Number(p.amount).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        Pending Verification
                      </span>
                    </div>
                  </div>

                  {/* Reject Prompt Drawer */}
                  {rejectingPaymentId === p.id ? (
                    <form onSubmit={handleRejectSubmit} className="pt-2 border-t border-slate-200 space-y-2">
                      <label className="block text-[11px] font-bold text-slate-700 uppercase">
                        {t.treasurerModal.rejectReasonPrompt}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t.treasurerModal.rejectionReasonPlaceholder}
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setRejectingPaymentId(null);
                            setRejectReason('');
                          }}
                          className="px-3 py-1 text-xs text-slate-600 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3.5 py-1 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors"
                        >
                          {t.treasurerModal.rejectSubmitBtn}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => {
                          setRejectingPaymentId(p.id);
                          setRejectReason('');
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 rounded-lg transition-colors border border-rose-200 flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{t.treasurerModal.rejectBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleConfirm(p.id)}
                        className="px-4 py-1.5 text-xs font-semibold bg-[#0B192C] hover:bg-[#1E3E62] text-white rounded-lg transition-colors flex items-center gap-1.5 shadow-sm active:scale-95"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B842]" />
                        <span>{t.treasurerModal.confirmBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Non-custodial verification: funds must already exist in club bank/wallet.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 font-medium text-slate-800 rounded-lg transition-colors"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
