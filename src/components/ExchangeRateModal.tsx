import React, { useState, useEffect } from 'react';
import { CurrencyCode, LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { X, TrendingUp, Plus, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ExchangeRateModalProps {
  isOpen: boolean;
  onClose: () => void;
  clubId?: string;
  currentLanguage: LanguageCode;
  onRateAdded?: () => void;
}

export const ExchangeRateModal: React.FC<ExchangeRateModalProps> = ({
  isOpen,
  onClose,
  clubId,
  currentLanguage,
  onRateAdded,
}) => {
  const t = translations[currentLanguage];
  const [showAddForm, setShowAddForm] = useState(false);
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>('USD');
  const [quoteCurrency, setQuoteCurrency] = useState<CurrencyCode>('ZiG');
  const [rate, setRate] = useState<string>('28.50');
  const [source, setSource] = useState<string>('Club Consensus Rate');
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setShowAddForm(false);
      setSuccess(null);
      setError(null);
    }
  }, [isOpen, clubId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rates = dataService.getExchangeRates(clubId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const numRate = parseFloat(rate);
      if (isNaN(numRate) || numRate <= 0) {
        throw new Error('Please enter a valid conversion rate greater than 0.');
      }
      if (baseCurrency === quoteCurrency) {
        throw new Error('Base and Quote currencies must be different.');
      }

      await dataService.recordExchangeRate({
        clubId,
        baseCurrency,
        quoteCurrency,
        rate: numRate,
        source,
      });

      setSuccess('Exchange rate recorded in the immutable audit ledger.');
      setShowAddForm(false);
      if (onRateAdded) onRateAdded();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to record rate';
      setError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-5 h-5 text-[#E5B842]" />
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                Exchange Rates & Conversion Ledger
              </h3>
              <p className="text-xs text-amber-200/80">
                Transparent conversion rates for USD, ZiG, and ZAR settlements.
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
        {success && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{success}</span>
          </div>
        )}
        {error && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            In Zimbabwe's multi-currency market, members occasionally settle in cash or mobile money across currencies. All conversion calculations are logged transparently to prevent disputed valuations.
          </p>

          {/* Rates Table */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-3 bg-slate-100/80 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wide grid grid-cols-12 gap-2">
              <span className="col-span-4">Currency Pair</span>
              <span className="col-span-3 text-right">Rate</span>
              <span className="col-span-5 text-right">Benchmark / Date</span>
            </div>
            <div className="divide-y divide-slate-200">
              {rates.map((r) => (
                <div key={r.id} className="p-3 text-xs grid grid-cols-12 gap-2 items-center">
                  <div className="col-span-4 flex items-center gap-1.5 font-bold text-slate-900">
                    <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-300">
                      1 {r.base_currency}
                    </span>
                    <span>=</span>
                    <span className="text-[#0B192C]">
                      {r.quote_currency}
                    </span>
                  </div>
                  <div className="col-span-3 text-right font-num font-bold text-base text-slate-900">
                    {Number(r.rate).toFixed(2)}
                  </div>
                  <div className="col-span-5 text-right text-[11px] text-slate-500">
                    <span className="block truncate font-medium text-slate-700">{r.source}</span>
                    <span className="font-num text-[10px] text-slate-400">{r.effective_date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Rate Form */}
          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full py-2.5 px-3 border border-dashed border-slate-300 hover:border-slate-400 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Record New Agreed Conversion Rate</span>
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                New Exchange Rate Entry
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Base Currency</label>
                  <select
                    value={baseCurrency}
                    onChange={(e) => setBaseCurrency(e.target.value as CurrencyCode)}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="ZiG">ZiG</option>
                    <option value="ZAR">ZAR (Rand R)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Target Currency</label>
                  <select
                    value={quoteCurrency}
                    onChange={(e) => setQuoteCurrency(e.target.value as CurrencyCode)}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                  >
                    <option value="ZiG">ZiG</option>
                    <option value="USD">USD ($)</option>
                    <option value="ZAR">ZAR (Rand R)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Rate Value</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs font-num font-bold bg-white border border-slate-300 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Source / Benchmark</label>
                  <input
                    type="text"
                    required
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="e.g., Club Agreement or Interbank"
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1 text-xs text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-semibold bg-[#0B192C] text-white rounded-lg hover:bg-[#1E3E62] transition-colors"
                >
                  Save to Audit Log
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-800"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
