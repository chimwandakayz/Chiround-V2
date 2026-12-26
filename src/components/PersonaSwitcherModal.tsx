import React, { useState } from 'react';
import { LanguageCode, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { TEST_PERSONAS, dataService } from '../lib/dataService';
import { Users, CheckCircle, Plus, X, Shield, Phone, Sparkles } from 'lucide-react';

interface PersonaSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserId: string;
  onSelectPersona: (userId: string) => void;
  currentLanguage: LanguageCode;
}

export const PersonaSwitcherModal: React.FC<PersonaSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentUserId,
  onSelectPersona,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newPhone, setNewPhone] = useState('+263 77 ');
  const [newLanguage, setNewLanguage] = useState<LanguageCode>('sn');

  if (!isOpen) return null;

  const allProfiles = dataService.getProfiles();

  const handleCreateNewPersona = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim()) return;
    const created = dataService.createUser(newFullName.trim(), newPhone.trim(), newLanguage);
    onSelectPersona(created.id);
    setShowCreateForm(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Modal Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-[#E5B842]" />
              <h3 className="font-serif font-bold text-lg text-white">Fictional Test Personas</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Switch between simulated club roles to test server-side RLS policies, multi-signature approvals, and permission gates.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 max-h-[70vh] overflow-y-auto">
          <div className="space-y-3">
            {allProfiles.map((persona) => {
              const isSelected = persona.id === currentUserId;
              return (
                <div
                  key={persona.id}
                  onClick={() => {
                    onSelectPersona(persona.id);
                    onClose();
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-[#E5B842] bg-amber-50/50 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0B192C] text-[#E5B842] font-serif font-bold flex items-center justify-center shrink-0 border border-[#E5B842]/40">
                      {persona.full_name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{persona.full_name}</span>
                        {persona.id === 'user-farai-01' && (
                          <span className="text-[10px] font-medium text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                            Harare Chairman
                          </span>
                        )}
                        {persona.id === 'user-chipo-02' && (
                          <span className="text-[10px] font-medium text-blue-800 bg-blue-100 px-2 py-0.5 rounded">
                            Mbare Treasurer
                          </span>
                        )}
                        {persona.id === 'user-tariro-03' && (
                          <span className="text-[10px] font-medium text-purple-800 bg-purple-100 px-2 py-0.5 rounded">
                            Bulawayo Loss Control Officer
                          </span>
                        )}
                        {persona.id === 'user-tendai-04' && (
                          <span className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                            Regular Member
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="font-num">{persona.phone}</span>
                        <span>·</span>
                        <span className="uppercase text-[10px]">{persona.language}</span>
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-100/80 px-2 py-1 rounded-md">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-700" />
                      <span>Active</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Create Custom Persona Form */}
          {!showCreateForm ? (
            <button
              onClick={() => setShowCreateForm(true)}
              className="mt-4 w-full py-2.5 px-3 border border-dashed border-slate-300 hover:border-slate-400 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Test Member</span>
            </button>
          ) : (
            <form onSubmit={handleCreateNewPersona} className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">New Test Persona</h4>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Rutendo Ndlovu"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E5B842] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs font-num bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E5B842] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Language</label>
                  <select
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value as LanguageCode)}
                    className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E5B842] focus:outline-none"
                  >
                    <option value="en">English (en)</option>
                    <option value="sn">ChiShona (sn)</option>
                    <option value="nd">isiNdebele (nd)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-semibold bg-[#0B192C] text-white rounded-lg hover:bg-[#1E3E62] transition-colors"
                >
                  Save & Switch
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Rule 6 Compliance: Fictional Test Users Only</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 font-medium text-slate-800 rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
