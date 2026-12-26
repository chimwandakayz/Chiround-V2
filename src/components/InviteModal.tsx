import React, { useState, useEffect } from 'react';
import { Club, ClubInvite, LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { X, Share2, Copy, Check, MessageSquare, Clock, AlertCircle } from 'lucide-react';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  club: Club;
  currentLanguage: LanguageCode;
  onInviteCreated?: () => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({
  isOpen,
  onClose,
  club,
  currentLanguage,
  onInviteCreated,
}) => {
  const t = translations[currentLanguage];
  const [copied, setCopied] = useState(false);
  const [roleToAssign, setRoleToAssign] = useState<'member' | 'treasurer' | 'officer'>('member');
  const [currentInvite, setCurrentInvite] = useState<ClubInvite | null>(() => {
    const existing = dataService.getClubInvites(club.id);
    return existing.length > 0 ? existing[0] : null;
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const existing = dataService.getClubInvites(club.id);
      setCurrentInvite(existing.length > 0 ? existing[0] : null);
      setError(null);
      setCopied(false);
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

  const handleGenerateNew = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const newInv = await dataService.createInvite(club.id, roleToAssign);
      setCurrentInvite(newInv);
      setIsGenerating(false);
      if (onInviteCreated) onInviteCreated();
    } catch (err: unknown) {
      setIsGenerating(false);
      const msg = err instanceof Error ? err.message : 'Failed to generate invitation';
      setError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const inviteCode = currentInvite ? currentInvite.code : 'CR-XXXX';
  const joinUrl = `${window.location.origin}/#join=${inviteCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(joinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateWhatsAppLink = () => {
    const msgTemplate = t.invites.whatsappMessageTemplate
      .replace('{clubName}', club.name)
      .replace('{code}', inviteCode)
      .replace('{link}', joinUrl);

    return `https://wa.me/?text=${encodeURIComponent(msgTemplate)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#E5B842]" />
            <h3 className="font-serif font-bold text-lg text-white">{t.invites.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.invites.desc}
          </p>

          {/* Current Code Box */}
          <div className="p-4 bg-slate-50 border-2 border-dashed border-[#E5B842]/60 rounded-2xl text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
              {t.invites.codeLabel}
            </span>
            <div className="text-3xl font-mono font-bold tracking-widest text-[#0B192C]">
              {inviteCode}
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 mt-2">
              <Clock className="w-3.5 h-3.5" />
              <span>{t.invites.expiresIn} · Max {currentInvite?.max_uses || 20} uses</span>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2.5">
            {/* WhatsApp Share Button */}
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.invites.whatsappShare}</span>
            </a>

            {/* Copy Link Button */}
            <button
              onClick={copyToClipboard}
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-300 active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? t.invites.copied : t.invites.copyLink}</span>
            </button>
          </div>

          {/* Generate Custom Role Invite */}
          <div className="pt-3 border-t border-slate-200">
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Assign Specific Role for New Code
            </label>
            <div className="flex items-center gap-2">
              <select
                value={roleToAssign}
                onChange={(e) => setRoleToAssign(e.target.value as 'member' | 'treasurer' | 'officer')}
                className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
              >
                <option value="member">Regular Member</option>
                <option value="treasurer">Treasurer</option>
                <option value="officer">Loss Control Officer (Governance approvals & risk)</option>
              </select>
              <button
                type="button"
                onClick={handleGenerateNew}
                disabled={isGenerating}
                className="px-3.5 py-2 text-xs font-semibold bg-[#0B192C] text-white rounded-xl hover:bg-[#1E3E62] transition-colors shrink-0 disabled:opacity-50"
              >
                {isGenerating ? 'Generating...' : 'New Code'}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-end">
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
