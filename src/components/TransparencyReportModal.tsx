import React, { useState } from 'react';
import { CurrencyCode, LanguageCode, MemberRole, Profile, TransparencyReport } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  BarChart3, 
  X, 
  Download, 
  Share2, 
  Printer, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Users, 
  FileSpreadsheet, 
  Copy,
  Receipt
} from 'lucide-react';

interface TransparencyReportModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
}

export const TransparencyReportModal: React.FC<TransparencyReportModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentUser,
  userRole,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  if (!isOpen) return null;

  const report: TransparencyReport = dataService.getClubTransparencyReport(clubId);
  const payments = dataService.getClubPayments(clubId);
  const club = dataService.getClubById(clubId);

  const currencySymbol = report.currency === 'USD' ? '$' : report.currency === 'ZiG' ? 'ZiG ' : 'R ';
  const currencyLabel = report.currency === 'ZiG' ? 'ZiG / ZWG' : report.currency;

  const handleDownloadCSV = () => {
    const csvUrl = dataService.exportReportCSV(clubId);
    const link = document.createElement('a');
    link.href = csvUrl;
    link.download = `ChiRound_${report.club_name.replace(/\s+/g, '_')}_Financial_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCurrencyCSV = () => {
    const csvUrl = dataService.exportCurrencyContributionReportCSV(report.currency);
    const link = document.createElement('a');
    link.href = csvUrl;
    link.download = `ChiRound_${report.currency}_All_Clubs_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyWhatsApp = () => {
    const text = dataService.generateWhatsAppSummary(clubId);
    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">{t.governance.transparencyTitle}</h3>
              <p className="text-xs text-slate-300">{t.governance.transparencySubtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="bg-slate-50 px-5 sm:px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-800 font-serif">{report.club_name}</span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#0B192C] text-[#E5B842]">
              {currencyLabel} LEDGER
            </span>
            <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              {report.mode}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyWhatsApp}
              className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
              title="Copy formatted summary to share on WhatsApp club group"
            >
              {copiedSuccess ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedSuccess ? t.invites.copied : t.governance.whatsappSummaryBtn}</span>
            </button>

            <button
              onClick={handleDownloadCSV}
              className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
              title="Download single-club CSV spreadsheet"
            >
              <Download className="w-3.5 h-3.5 text-[#E5B842]" />
              <span>{t.governance.exportCsvBtn}</span>
            </button>

            <button
              onClick={handleDownloadCurrencyCSV}
              className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 flex items-center gap-1.5 transition-colors whitespace-nowrap"
              title="Download consolidated report across all clubs in this currency"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-700" />
              <span>{t.level4.exportCurrencyCsv} ({currencyLabel})</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-2.5 py-1.5 min-h-[36px] text-xs font-medium rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 flex items-center gap-1 transition-colors whitespace-nowrap"
              title={t.governance.printReportBtn}
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden sm:inline">{t.governance.printReportBtn}</span>
            </button>
          </div>
        </div>

        {/* Financial Metrics Cards */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                Total Verified Pot
              </span>
              <span className="text-xl sm:text-2xl font-bold font-num text-emerald-950 mt-1 block">
                {currencySymbol}{report.total_verified_contributions.toFixed(2)}
              </span>
              <span className="text-[11px] text-emerald-700 mt-1 block">
                Confirmed via digital receipts
              </span>
            </div>

            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800 block">
                Approved Payouts
              </span>
              <span className="text-xl sm:text-2xl font-bold font-num text-blue-950 mt-1 block">
                {currencySymbol}{report.total_approved_payouts.toFixed(2)}
              </span>
              <span className="text-[11px] text-blue-700 mt-1 block">
                Multi-sig Loss Control approved
              </span>
            </div>

            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
                Pending Verification
              </span>
              <span className="text-xl sm:text-2xl font-bold font-num text-amber-950 mt-1 block">
                {currencySymbol}{report.total_pending_verifications.toFixed(2)}
              </span>
              <span className="text-[11px] text-amber-700 mt-1 block">
                Claims awaiting treasurer review
              </span>
            </div>

            <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800 block">
                Outstanding Arrears
              </span>
              <span className="text-xl sm:text-2xl font-bold font-num text-rose-950 mt-1 block">
                {currencySymbol}{report.total_outstanding_arrears.toFixed(2)}
              </span>
              <span className="text-[11px] text-rose-700 mt-1 block">
                Total cycle deficit
              </span>
            </div>
          </div>

          {/* Governance & Health Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-600 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-500" /> Active Members
              </span>
              <span className="text-xs font-bold font-num text-slate-900">{report.member_count}</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-600 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Active Disputes
              </span>
              <span className="text-xs font-bold font-num text-slate-900">{report.active_disputes_count}</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-600 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Open Referendums
              </span>
              <span className="text-xs font-bold font-num text-slate-900">{report.open_ballots_count}</span>
            </div>
          </div>

          {/* Complete Verified Receipts & Ledger Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Receipt className="w-4 h-4 text-[#E5B842]" /> Transaction Ledger Entries ({payments.length})
              </h4>
              <span className="text-[11px] text-slate-500">
                Generated: {new Date(report.generated_at).toLocaleTimeString()}
              </span>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="max-h-72 overflow-auto">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 sticky top-0 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Receipt / Date</th>
                      <th className="py-2.5 px-3">Member</th>
                      <th className="py-2.5 px-3">Channel / Ref</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                      <th className="py-2.5 px-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map(p => {
                      const isConfirmed = p.status === 'confirmed';
                      return (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3">
                            <span className="font-mono text-[11px] font-bold text-slate-800 block">
                              REC-{p.paid_on.replace(/-/g, '')}-{p.id.slice(-4).toUpperCase()}
                            </span>
                            <span className="text-[10px] text-slate-500">{p.paid_on}</span>
                          </td>
                          <td className="py-2.5 px-3 font-medium text-slate-900">
                            {p.member?.full_name || 'Member'}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">
                            <span className="uppercase font-semibold text-[11px] block">{p.method}</span>
                            <span className="font-mono text-[10px] text-slate-500 truncate block max-w-[140px]">
                              {p.reference}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-num font-bold text-slate-900">
                            {currencySymbol}{Number(p.amount).toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                              isConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1 text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            ChiRound Non-Custodial Trust Architecture
          </span>
          <button onClick={onClose} className="text-slate-700 font-semibold hover:underline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
