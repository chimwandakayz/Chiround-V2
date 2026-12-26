import React, { useState } from 'react';
import { Dispute, DisputeStatus, LanguageCode, MemberRole, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  Scale, 
  X, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface DisputeResolutionModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
  defaultPaymentId?: string;
}

export const DisputeResolutionModal: React.FC<DisputeResolutionModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentUser,
  userRole,
  currentLanguage,
  onDataUpdated,
  defaultPaymentId,
}) => {
  const t = translations[currentLanguage];
  const [activeTab, setActiveTab] = useState<'list' | 'file'>('list');
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null);

  // File Dispute Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [evidenceNote, setEvidenceNote] = useState('');
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>(defaultPaymentId || '');

  // Resolution Form State (Officers/Treasurers)
  const [resolutionStatus, setResolutionStatus] = useState<DisputeStatus>('resolved');
  const [resolutionNotes, setResolutionNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const disputes = dataService.getClubDisputes(clubId);
  const payments = dataService.getClubPayments(clubId);
  const isOfficial = userRole === 'treasurer' || userRole === 'organizer' || userRole === 'officer';

  const selectedDispute = disputes.find(d => d.id === selectedDisputeId) || disputes[0];

  const handleFileDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim() || !description.trim()) {
      setErrorMsg('Please specify both dispute title and explanation.');
      return;
    }

    setSubmitting(true);
    try {
      const newDispute = await dataService.fileDispute({
        clubId,
        paymentId: selectedPaymentId || undefined,
        title,
        description,
        evidenceNote: evidenceNote.trim() || undefined,
      });

      setSuccessMsg(`Dispute "${newDispute.title}" filed successfully and assigned to club officials.`);
      setTitle('');
      setDescription('');
      setEvidenceNote('');
      setSelectedPaymentId('');
      setActiveTab('list');
      setSelectedDisputeId(newDispute.id);
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to file dispute';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResolveDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDispute) return;

    if (!resolutionNotes.trim()) {
      setErrorMsg('Please write an official resolution note justifying this outcome.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await dataService.resolveDispute(selectedDispute.id, resolutionStatus, resolutionNotes);
      setSuccessMsg(`Dispute status updated to "${resolutionStatus.toUpperCase()}" with audit log sign-off.`);
      setResolutionNotes('');
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to resolve dispute';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status: DisputeStatus) => {
    switch (status) {
      case 'open':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">Open</span>;
      case 'under_review':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">Under Review</span>;
      case 'resolved':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">Resolved</span>;
      case 'dismissed':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">Dismissed</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Dispute Resolution Chamber</h3>
              <p className="text-xs text-slate-300">Fair Arbitration · Evidence-Backed Verification · Tamper-Evident Rulings</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => { setActiveTab('list'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'list' ? 'bg-[#0B192C] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Club Disputes ({disputes.length})
            </button>
            <button
              onClick={() => { setActiveTab('file'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                activeTab === 'file' ? 'bg-[#0B192C] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Report Grievance / Discrepancy</span>
            </button>
          </div>

          <div className="text-[11px] font-mono text-slate-500 hidden sm:block">
            Role: <span className="font-bold text-[#0B192C] uppercase">{userRole === 'organizer' ? 'CHAIRMAN' : userRole === 'officer' ? 'LOSS CONTROL OFFICER' : userRole.toUpperCase()}</span>
          </div>
        </div>

        {/* Messages */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* TAB 1: DISPUTES LIST */}
        {activeTab === 'list' && (
          <div className="p-6">
            {disputes.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <Scale className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-serif font-bold text-slate-700">No active disputes</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  All transactions and records are currently in mutual agreement. If you notice an unverified transfer or tally error, click &quot;Report Grievance&quot;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left List */}
                <div className="md:col-span-5 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                  {disputes.map(dispute => {
                    const isSelected = selectedDispute?.id === dispute.id;
                    return (
                      <div
                        key={dispute.id}
                        onClick={() => { setSelectedDisputeId(dispute.id); setErrorMsg(null); setSuccessMsg(null); }}
                        className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-md'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          {getStatusBadge(dispute.status)}
                          <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                            {new Date(dispute.created_at).toLocaleDateString()}
                          </span>
                        </div>

                        <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                          {dispute.title}
                        </h4>
                        <p className={`text-[11px] line-clamp-1 mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {dispute.description}
                        </p>

                        <div className={`mt-2 flex items-center justify-between text-[10px] ${isSelected ? 'text-amber-300' : 'text-slate-400'}`}>
                          <span>By: {dispute.raiser?.full_name || 'Member'}</span>
                          <span>Assigned: {dispute.assignee?.full_name || 'Treasurer'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Details Panel */}
                {selectedDispute && (
                  <div className="md:col-span-7 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="border-b border-slate-200 pb-3">
                        <div className="flex items-center justify-between">
                          {getStatusBadge(selectedDispute.status)}
                          <span className="text-xs text-slate-500">
                            Raised on {new Date(selectedDispute.created_at).toLocaleString()}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-base text-slate-900 mt-2">
                          {selectedDispute.title}
                        </h4>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                          {selectedDispute.description}
                        </p>
                      </div>

                      {/* Evidence & Transaction References */}
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                        <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-amber-600" /> Evidence & Notes
                        </h5>
                        <p className="text-xs text-slate-700 font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                          {selectedDispute.evidence_note || 'No specific reference notes provided with report.'}
                        </p>

                        {selectedDispute.payment && (
                          <div className="text-[11px] text-slate-600 border-t border-slate-100 pt-2 flex items-center justify-between">
                            <span>Associated Payment: Ref <b>{selectedDispute.payment.reference}</b></span>
                            <span className="font-num font-bold text-slate-900">${Number(selectedDispute.payment.amount).toFixed(2)}</span>
                          </div>
                        )}
                      </div>

                      {/* Official Ruling Section if already resolved */}
                      {selectedDispute.resolved_at && (
                        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5" /> Official Ruling Signed
                            </span>
                            <span className="text-[10px] text-emerald-700 font-mono">
                              {new Date(selectedDispute.resolved_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-xs text-emerald-950 font-medium">
                            {selectedDispute.resolution_notes}
                          </p>
                          <div className="text-[10px] text-emerald-700">
                            Arbitrated by: <b>{selectedDispute.resolver?.full_name || 'Appointed Official'}</b>
                          </div>
                        </div>
                      )}

                      {/* Officer Resolution Form (if open or under review and user is official) */}
                      {selectedDispute.status !== 'resolved' && selectedDispute.status !== 'dismissed' && isOfficial && (
                        <form onSubmit={handleResolveDispute} className="pt-2 border-t border-slate-200 space-y-3">
                          <h5 className="text-xs font-bold text-slate-800">
                            Official Arbitrator Ruling:
                          </h5>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setResolutionStatus('resolved')}
                              className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                                resolutionStatus === 'resolved'
                                  ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              Rule in Favor (Resolved)
                            </button>
                            <button
                              type="button"
                              onClick={() => setResolutionStatus('dismissed')}
                              className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                                resolutionStatus === 'dismissed'
                                  ? 'bg-slate-800 text-white border-slate-900 shadow-sm'
                                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              Dismiss Grievance
                            </button>
                          </div>

                          <textarea
                            rows={2}
                            required
                            value={resolutionNotes}
                            onChange={(e) => setResolutionNotes(e.target.value)}
                            placeholder="State formal findings, proof verification check, and remedy instructions..."
                            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
                          />

                          <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-2 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl transition-all shadow-sm"
                          >
                            {submitting ? 'Signing Ruling...' : 'Sign & Enact Official Ruling'}
                          </button>
                        </form>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] text-slate-400 flex items-center justify-between">
                      <span>Dispute ID: {selectedDispute.id}</span>
                      <span>Raiser: {selectedDispute.raiser?.full_name || 'Member'}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: FILE DISPUTE */}
        {activeTab === 'file' && (
          <form onSubmit={handleFileDispute} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Dispute Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. EcoCash Reference MP240114 not verified in ledger"
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Detailed Explanation *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what occurred, dates, amount involved, and where the discrepancy lies..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Link Associated Payment (Optional)
                </label>
                <select
                  value={selectedPaymentId}
                  onChange={(e) => setSelectedPaymentId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                >
                  <option value="">-- No Specific Payment --</option>
                  {payments.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.paid_on} · ${Number(p.amount).toFixed(2)} ({p.reference}) - {p.member?.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Evidence / SMS Confirmation Trace
                </label>
                <input
                  type="text"
                  value={evidenceNote}
                  onChange={(e) => setEvidenceNote(e.target.value)}
                  placeholder="e.g. EcoCash SMS Ref MP260114.1030.B00012, sender 0772..."
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center gap-2">
              <Scale className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                Filing a dispute creates a permanent, tamper-evident audit record and immediately assigns this grievance to the presiding Treasurer, Chairman, and Loss Control Officers.
              </span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl transition-all shadow-md"
              >
                {submitting ? 'Submitting Dispute...' : 'File Dispute with Club Officials'}
              </button>
            </div>
          </form>
        )}

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>ChiRound Trust & Governance Engine</span>
          <button onClick={onClose} className="text-slate-700 font-semibold hover:underline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
