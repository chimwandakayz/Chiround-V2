import React, { useState } from 'react';
import { LanguageCode, Member, MemberRole, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  Users, 
  X, 
  Award, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Info
} from 'lucide-react';

interface LeadershipHandoverModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
}

export const LeadershipHandoverModal: React.FC<LeadershipHandoverModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentUser,
  userRole,
  currentLanguage,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];
  const members: Member[] = dataService.getClubMembers(clubId);
  const eligibleMembers = members.filter(m => m.user_id !== currentUser.id && m.status === 'active');

  const [targetUserId, setTargetUserId] = useState<string>(eligibleMembers[0]?.user_id || '');
  const [newRole, setNewRole] = useState<MemberRole>('organizer');
  const [reason, setReason] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const isOrganizer = userRole === 'organizer';

  const handleHandover = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isOrganizer) {
      setErrorMsg('Unauthorized: Only the presiding Chairman may enact a leadership handover.');
      return;
    }

    if (!targetUserId) {
      setErrorMsg('Please select an active club member to receive the role assignment.');
      return;
    }

    if (!reason.trim()) {
      setErrorMsg('Please record the constitutional resolution or AGM minute explaining this handover.');
      return;
    }

    setSubmitting(true);
    try {
      await dataService.performLeadershipHandover({
        clubId,
        targetUserId,
        newRole,
        reason: reason.trim(),
      });

      const targetMember = members.find(m => m.user_id === targetUserId);
      const roleDisplay = newRole === 'organizer' ? 'CHAIRMAN' : newRole === 'officer' ? 'LOSS CONTROL OFFICER' : newRole.toUpperCase();
      setSuccessMsg(`Leadership role successfully transferred: ${targetMember?.profile?.full_name || 'Member'} is now designated as ${roleDisplay}.`);
      setReason('');
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to execute leadership transition';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Leadership Transition & Elections</h3>
              <p className="text-xs text-slate-300">Constitutional Chairman Succession & Loss Control Appointments · AGM Protocols</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chairman Authority Check */}
        {!isOrganizer ? (
          <div className="p-6 text-center space-y-4">
            <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
            <h4 className="font-serif font-bold text-slate-900">Chairman Authority Required</h4>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              In accordance with Rule 4, leadership handovers can only be initiated by the presiding Chairman ({currentUser.full_name} is currently logged in as {t.roles[userRole].toUpperCase()}).
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#0B192C] text-white text-xs font-semibold rounded-xl"
            >
              Return
            </button>
          </div>
        ) : (
          <form onSubmit={handleHandover} className="p-6 space-y-4">
            {/* Explanatory Notice */}
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Constitutional Succession Protocol:</span> If you transfer the <b>Chairman</b> role to another member, you will automatically transition to a <b>Loss Control Officer</b> role. The transition is immutably logged into the audit chain and broadcast to all members.
              </div>
            </div>

            {/* Messages */}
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

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Member to Assign Role *
              </label>
              <select
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              >
                {eligibleMembers.map(m => {
                  const roleLabel = m.role === 'organizer' ? 'CHAIRMAN' : m.role === 'officer' ? 'LOSS CONTROL OFFICER' : m.role.toUpperCase();
                  return (
                    <option key={m.user_id} value={m.user_id}>
                      {m.profile?.full_name || 'Member'} ({m.profile?.phone}) — Current Role: {roleLabel}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Role Designation *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['organizer', 'treasurer', 'officer', 'member'] as MemberRole[]).map(r => {
                  const label = r === 'organizer' ? 'Chairman' : r === 'officer' ? 'Loss Control' : r === 'treasurer' ? 'Treasurer' : 'Member';
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setNewRole(r)}
                      className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                        newRole === r
                          ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                          : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Handover Resolution / AGM Minute *
              </label>
              <textarea
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="State the AGM minute, election result, or mutual agreement reason for this leadership update..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Award className="w-4 h-4 text-[#E5B842]" />
                <span>{submitting ? 'Executing Handover...' : 'Execute Leadership Handover'}</span>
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
