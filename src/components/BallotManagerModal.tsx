import React, { useState } from 'react';
import { Ballot, BallotType, LanguageCode, MemberRole, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  Vote, 
  X, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ChevronRight, 
  ShieldCheck, 
  Users,
  Calendar,
  Sparkles
} from 'lucide-react';

interface BallotManagerModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
}

export const BallotManagerModal: React.FC<BallotManagerModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentUser,
  userRole,
  currentLanguage,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');
  const [selectedBallotId, setSelectedBallotId] = useState<string | null>(null);

  // Form State for creating a ballot
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ballotType, setBallotType] = useState<BallotType>('yes_no');
  const [customOptions, setCustomOptions] = useState<string[]>(['Option A', 'Option B']);
  const [deadlineDays, setDeadlineDays] = useState(7);

  // Voting state
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const ballots = dataService.getClubBallots(clubId);
  const isOfficer = userRole === 'organizer' || userRole === 'officer' || userRole === 'treasurer';

  const selectedBallot = ballots.find(b => b.id === selectedBallotId) || ballots[0];

  const handleCreateBallot = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim() || !description.trim()) {
      setErrorMsg('Please fill in both referendum title and description.');
      return;
    }

    const options = ballotType === 'yes_no' ? ['Yes', 'No'] : customOptions.filter(o => o.trim().length > 0);
    if (ballotType === 'multiple_choice' && options.length < 2) {
      setErrorMsg('Please provide at least 2 distinct options for multiple choice.');
      return;
    }

    setSubmitting(true);
    try {
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + deadlineDays);

      const newBallot = await dataService.createBallot({
        clubId,
        title,
        description,
        ballotType,
        options,
        deadline: deadlineDate.toISOString(),
      });

      setSuccessMsg(`Referendum "${newBallot.title}" established successfully and broadcast to members.`);
      setTitle('');
      setDescription('');
      setCustomOptions(['Option A', 'Option B']);
      setActiveTab('list');
      setSelectedBallotId(newBallot.id);
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to create ballot';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCastVote = async () => {
    if (!selectedBallot || !selectedOption) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      await dataService.castBallotVote(selectedBallot.id, selectedOption);
      setSuccessMsg('Your democratic vote has been securely recorded and sealed into the history log.');
      setSelectedOption('');
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to cast vote';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const addOptionField = () => {
    if (customOptions.length < 5) {
      setCustomOptions([...customOptions, `Option ${String.fromCharCode(65 + customOptions.length)}`]);
    }
  };

  const updateOptionText = (index: number, val: string) => {
    const updated = [...customOptions];
    updated[index] = val;
    setCustomOptions(updated);
  };

  const removeOptionField = (index: number) => {
    if (customOptions.length > 2) {
      setCustomOptions(customOptions.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <Vote className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Democratic Ballots & Referendums</h3>
              <p className="text-xs text-slate-300">1 Member = 1 Vote · Democratic Governance & Constitutional Decisions</p>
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
              Active Referendums ({ballots.length})
            </button>
            {isOfficer && (
              <button
                onClick={() => { setActiveTab('create'); setErrorMsg(null); setSuccessMsg(null); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors ${
                  activeTab === 'create' ? 'bg-[#0B192C] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Referendum</span>
              </button>
            )}
          </div>

          <div className="text-[11px] font-mono text-slate-500 hidden sm:block">
            Voting Role: <span className="font-bold text-[#0B192C] uppercase">{userRole === 'organizer' ? 'CHAIRMAN' : userRole === 'officer' ? 'LOSS CONTROL OFFICER' : userRole.toUpperCase()}</span>
          </div>
        </div>

        {/* Feedback Alerts */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* TAB 1: BALLOT LIST & VOTING VIEW */}
        {activeTab === 'list' && (
          <div className="p-6">
            {ballots.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <Vote className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-serif font-bold text-slate-700">No active ballots</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Club officials have not opened any referendums yet. When constitutional changes or financial thresholds are put to a vote, they appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Ballot Selector List (Left Column) */}
                <div className="md:col-span-5 space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
                  {ballots.map(ballot => {
                    const isSelected = selectedBallot?.id === ballot.id;
                    const isClosed = ballot.status === 'closed' || new Date(ballot.deadline) < new Date();
                    return (
                      <div
                        key={ballot.id}
                        onClick={() => { setSelectedBallotId(ballot.id); setSelectedOption(''); setErrorMsg(null); }}
                        className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-md'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                            isClosed
                              ? 'bg-slate-200 text-slate-700'
                              : isSelected ? 'bg-amber-400/20 text-[#E5B842]' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {isClosed ? 'Closed' : 'Active'}
                          </span>
                          <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                            {ballot.votes?.length || 0} votes
                          </span>
                        </div>

                        <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                          {ballot.title}
                        </h4>
                        <p className={`text-[11px] line-clamp-1 mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {ballot.description}
                        </p>

                        <div className={`mt-2 flex items-center justify-between text-[10px] ${isSelected ? 'text-amber-300' : 'text-slate-400'}`}>
                          <span>Deadline: {new Date(ballot.deadline).toLocaleDateString()}</span>
                          {ballot.userHasVoted && (
                            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                              <CheckCircle2 className="w-3 h-3" /> Voted
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selected Ballot Details & Voting Panel (Right Column) */}
                {selectedBallot && (
                  <div className="md:col-span-7 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="border-b border-slate-200 pb-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                            Type: {selectedBallot.ballot_type === 'yes_no' ? 'Yes / No Referendum' : 'Multiple Choice'}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Closes {new Date(selectedBallot.deadline).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-base text-slate-900 mt-1">
                          {selectedBallot.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {selectedBallot.description}
                        </p>
                      </div>

                      {/* Vote Breakdown & Live Results */}
                      <div className="space-y-2.5">
                        <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Live Results ({selectedBallot.votes?.length || 0} votes cast)
                        </h5>

                        {selectedBallot.options.map((opt) => {
                          const optionVoteCount = selectedBallot.votes?.filter(v => v.selected_option === opt).length || 0;
                          const total = selectedBallot.votes?.length || 0;
                          const percentage = total > 0 ? Math.round((optionVoteCount / total) * 100) : 0;
                          const isUserPick = selectedBallot.votes?.some(v => v.user_id === currentUser.id && v.selected_option === opt);

                          return (
                            <div key={opt} className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                                  {opt}
                                  {isUserPick && (
                                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-mono font-bold">
                                      Your Vote
                                    </span>
                                  )}
                                </span>
                                <span className="font-num font-bold text-slate-700">
                                  {optionVoteCount} ({percentage}%)
                                </span>
                              </div>
                              {/* Progress Bar */}
                              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-500 rounded-full ${
                                    opt.toLowerCase() === 'yes' ? 'bg-emerald-500' : opt.toLowerCase() === 'no' ? 'bg-rose-500' : 'bg-[#E5B842]'
                                  }`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Voting Input (if not voted yet and ballot is open) */}
                      {!selectedBallot.userHasVoted && new Date(selectedBallot.deadline) >= new Date() && (
                        <div className="pt-2 border-t border-slate-200">
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Cast Your Vote (Cannot be modified once submitted):
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {selectedBallot.options.map(opt => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setSelectedOption(opt)}
                                className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all ${
                                  selectedOption === opt
                                    ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={handleCastVote}
                            disabled={!selectedOption || submitting}
                            className="mt-3 w-full py-2.5 bg-[#E5B842] hover:bg-[#d4a835] disabled:opacity-50 text-[#0B192C] font-semibold text-xs rounded-xl shadow-sm transition-all"
                          >
                            {submitting ? 'Recording Vote...' : `Submit Vote for "${selectedOption || 'Select option'}"`}
                          </button>
                        </div>
                      )}

                      {selectedBallot.userHasVoted && (
                        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>You have already cast your ballot. In accordance with democratic integrity, duplicate votes are rejected.</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] text-slate-400 flex items-center justify-between">
                      <span>Ballot ID: {selectedBallot.id}</span>
                      <span>Creator: {selectedBallot.creator?.full_name || 'Club Official'}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CREATE NEW BALLOT (OFFICERS ONLY) */}
        {activeTab === 'create' && isOfficer && (
          <form onSubmit={handleCreateBallot} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Referendum Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Increase Monthly Contribution to $50"
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Description & Constitutional Background *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the background, reason, and impact for club members to make an informed decision..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B192C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ballot Format
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBallotType('yes_no')}
                    className={`py-2 text-xs font-semibold rounded-xl border ${
                      ballotType === 'yes_no' ? 'bg-[#0B192C] text-white border-[#0B192C]' : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    Yes / No
                  </button>
                  <button
                    type="button"
                    onClick={() => setBallotType('multiple_choice')}
                    className={`py-2 text-xs font-semibold rounded-xl border ${
                      ballotType === 'multiple_choice' ? 'bg-[#0B192C] text-white border-[#0B192C]' : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    Multiple Choice
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Voting Period
                </label>
                <select
                  value={deadlineDays}
                  onChange={(e) => setDeadlineDays(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                >
                  <option value={3}>3 Days (Urgent)</option>
                  <option value={7}>7 Days (Standard)</option>
                  <option value={14}>14 Days (General Referendum)</option>
                  <option value={30}>30 Days (Constitutional Amendment)</option>
                </select>
              </div>
            </div>

            {/* Custom Options if Multiple Choice */}
            {ballotType === 'multiple_choice' && (
              <div className="space-y-2 border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Custom Options (Max 5)</label>
                  {customOptions.length < 5 && (
                    <button
                      type="button"
                      onClick={addOptionField}
                      className="text-xs text-[#0B192C] font-semibold hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Choice
                    </button>
                  )}
                </div>

                {customOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => updateOptionText(idx, e.target.value)}
                      placeholder={`Choice ${idx + 1}`}
                      className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                    />
                    {customOptions.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeOptionField(idx)}
                        className="text-slate-400 hover:text-rose-500 p-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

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
                {submitting ? 'Creating Referendum...' : 'Publish Referendum to Club'}
              </button>
            </div>
          </form>
        )}

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>ChiRound Trust & Governance Engine</span>
          <button
            onClick={onClose}
            className="text-slate-700 font-semibold hover:underline"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
