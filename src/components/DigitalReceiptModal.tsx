import React, { useState, useEffect } from 'react';
import { Club, LanguageCode, Payment } from '../types/database';
import { translations } from '../lib/i18n';
import { computeSha256 } from '../lib/hashChain';
import { X, ShieldCheck, CheckCircle2, MessageSquare, Printer, Copy, Check } from 'lucide-react';

interface DigitalReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  payment: Payment;
  club: Club;
  currentLanguage: LanguageCode;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({
  isOpen,
  onClose,
  payment,
  club,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [sealHash, setSealHash] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const receiptNo = `REC-${payment.paid_on.replace(/-/g, '')}-${payment.id.slice(-4).toUpperCase()}`;

  useEffect(() => {
    async function makeSeal() {
      const raw = `${receiptNo}|${payment.club_id}|${payment.member_id}|${payment.amount}|${payment.reference}|${payment.confirmed_at || payment.created_at}`;
      const hash = await computeSha256(raw);
      setSealHash(hash);
    }
    if (isOpen) {
      makeSeal();
    }
  }, [isOpen, receiptNo, payment]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currencySymbol = payment.currency === 'USD' ? '$' : payment.currency === 'ZiG' ? 'ZiG ' : 'R ';

  const receiptText = `*ChiRound Official Digital Receipt*\n\nReceipt No: ${receiptNo}\nClub: ${club.name}\nMember: ${payment.member?.full_name || 'Member'}\nAmount Paid: ${currencySymbol}${Number(payment.amount).toFixed(2)}\nChannel: ${payment.method.toUpperCase()}\nReference: ${payment.reference}\nVerified: ${payment.confirmed_at ? new Date(payment.confirmed_at).toLocaleDateString() : 'Confirmed'}\n\nSHA-256 Audit Seal: ${sealHash.slice(0, 16)}...\n\n_ChiRound: Smart Savings. Simple Trust._`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(receiptText)}`;

  const handleCopyReceipt = async () => {
    try {
      await navigator.clipboard.writeText(receiptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Top Gold & Navy Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#E5B842] text-[#0B192C] flex items-center justify-center font-bold">
              CR
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-white">
                {t.receiptModal.title}
              </h3>
              <p className="text-[11px] font-mono text-[#E5B842]">
                {receiptNo}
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

        {/* Receipt Content */}
        <div className="p-6 space-y-4">
          {/* Confirmed Banner */}
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <div>
                <span className="text-xs font-bold text-emerald-900 block leading-tight">Payment Verified & Reconciled</span>
                <span className="text-[10px] text-emerald-700">Signed into immutable ledger</span>
              </div>
            </div>
            <span className="font-mono text-[11px] text-emerald-800 font-semibold bg-emerald-100/80 px-2 py-0.5 rounded">
              CONFIRMED
            </span>
          </div>

          {/* Amount Large Display */}
          <div className="text-center py-2 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
              {t.receiptModal.amount}
            </span>
            <div className="text-3xl font-num font-bold text-[#0B192C]">
              {currencySymbol}{Number(payment.amount).toFixed(2)}
            </div>
            <span className="text-xs font-mono text-slate-500 uppercase">
              {payment.currency} Currency Ledger
            </span>
          </div>

          {/* Key Value Metadata Table */}
          <div className="text-xs space-y-2 border-y border-slate-100 py-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.receiptModal.paidBy}:</span>
              <span className="font-semibold text-slate-900">{payment.member?.full_name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.receiptModal.club}:</span>
              <span className="font-medium text-slate-800">{club.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.receiptModal.method}:</span>
              <span className="font-mono text-slate-800 uppercase">{payment.method.replace('_', ' ')}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.receiptModal.reference}:</span>
              <span className="font-mono font-bold text-slate-900">{payment.reference}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.receiptModal.date}:</span>
              <span className="font-num text-slate-800">{payment.paid_on}</span>
            </div>
            {payment.confirmer && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{t.receiptModal.verifiedBy}:</span>
                <span className="font-medium text-emerald-800">{payment.confirmer.full_name} (Treasurer)</span>
              </div>
            )}
          </div>

          {/* SHA-256 Audit Seal */}
          <div className="p-3 bg-slate-900 text-white rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] text-[#E5B842] font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.receiptModal.sha256Seal}</span>
            </div>
            <p className="font-mono text-[10px] text-slate-300 break-all leading-tight select-all">
              {sealHash || 'Calculating verification hash...'}
            </p>
          </div>

          <p className="text-[10px] text-slate-400 italic text-center">
            {t.receiptModal.nonCustodialDisclaimer}
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyReceipt}
              className="py-2.5 px-2.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-300"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="py-2.5 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-300"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Print</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-800"
          >
            {t.receiptModal.close}
          </button>
        </div>
      </div>
    </div>
  );
};
