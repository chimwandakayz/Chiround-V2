import React, { useState } from 'react';
import { LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { X, LogIn, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';

interface JoinClubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClubJoined: (clubId: string) => void;
  currentLanguage: LanguageCode;
}

export const JoinClubModal: React.FC<JoinClubModalProps> = ({
  isOpen,
  onClose,
  onClubJoined,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try {
      if (!code.trim()) {
        throw new Error('Please enter a valid invite code (e.g., CR-8921).');
      }

      const result = await dataService.joinClubByCode(code);
      setIsSubmitting(false);
      setSuccessMessage(`${t.invites.joinSuccess} Club: "${result.club.name}" as ${result.role}.`);
      setTimeout(() => {
        onClubJoined(result.club.id);
        onClose();
      }, 1200);
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg = err instanceof Error ? err.message : t.invites.invalidCode;
      setErrorMessage(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogIn className="w-5 h-5 text-[#E5B842]" />
            <h3 className="font-serif font-bold text-lg text-white">{t.invites.joinTitle}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleJoin} className="p-6 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.invites.joinDesc}
          </p>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">
              {t.invites.enterCode}
            </label>
            <input
              type="text"
              required
              maxLength={10}
              placeholder={t.invites.codePlaceholder}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 text-center text-lg font-mono font-bold tracking-widest bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#E5B842] focus:bg-white focus:outline-none uppercase"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 space-y-1">
            <div className="font-semibold text-slate-700">Quick Test Codes:</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCode('CR-8921')}
                className="text-amber-800 hover:underline font-mono font-semibold"
              >
                CR-8921 (Harare Traders USD)
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => setCode('CR-4419')}
                className="text-amber-800 hover:underline font-mono font-semibold"
              >
                CR-4419 (Mbare Agri ZiG)
              </button>
            </div>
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all disabled:opacity-50"
          >
            <span>{isSubmitting ? t.common.loading : t.invites.acceptAndJoinBtn}</span>
            <ArrowRight className="w-4 h-4 text-[#E5B842]" />
          </button>
        </form>
      </div>
    </div>
  );
};
