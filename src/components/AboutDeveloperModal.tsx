import React, { useEffect, useRef, useState } from 'react';
import { LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import {
  X,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Lock,
  Layers,
  Award,
} from 'lucide-react';

interface AboutDeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
}

const DEVELOPER_EMAIL = 'chimwandakayz@gmail.com';
const APP_VERSION = 'v2.4';

export const AboutDeveloperModal: React.FC<AboutDeveloperModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [emailCopied, setEmailCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusSuccess, setStatusSuccess] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmReset(false);
      setStatusSuccess(null);
      setStatusError(null);
      setEmailCopied(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setStatusError('Could not copy automatically. Email: ' + DEVELOPER_EMAIL);
    }
  };

  const handleExportBackup = () => {
    setStatusError(null);
    setStatusSuccess(null);
    try {
      const jsonString = dataService.exportAllDataJSON();
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ChiRound_Backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setStatusSuccess('Full encrypted-schema JSON backup downloaded.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to export backup.';
      setStatusError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatusError(null);
    setStatusSuccess(null);

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const content = typeof reader.result === 'string' ? reader.result : '';
        const result = dataService.importAllDataJSON(content);
        setStatusSuccess(`Backup restored successfully (${result.keysRestored} data stores recovered).`);
        onDataUpdated();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Invalid backup file.';
        setStatusError(dataService.getLocalizedError(msg, currentLanguage));
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.onerror = () => {
      setStatusError('Could not read the selected backup file.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleResetDemoData = () => {
    setStatusError(null);
    setStatusSuccess(null);
    try {
      dataService.resetDemoData();
      setConfirmReset(false);
      setStatusSuccess('Demo workspace restored to clean seed state.');
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reset workspace.';
      setStatusError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E5B842] to-[#B8860B] flex items-center justify-center text-[#0B192C] font-serif font-bold text-lg shadow-inner shrink-0">
              CR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-white">About ChiRound</h3>
                <span className="text-[10px] font-mono uppercase bg-[#E5B842]/20 text-[#E5B842] px-1.5 py-0.5 rounded border border-[#E5B842]/30">
                  {APP_VERSION}
                </span>
              </div>
              <p className="text-xs text-slate-300">{t.tagline}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Developer Attribution Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62] text-white border border-[#E5B842]/30 space-y-3">
            <div className="flex items-center gap-2 text-[#E5B842] text-[11px] font-bold uppercase tracking-wider">
              <Code2 className="w-4 h-4" />
              <span>Lead Developer &amp; Creator</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-serif font-bold text-base text-white">ChiRound Platform Engineering</p>
                <a
                  href={`mailto:${DEVELOPER_EMAIL}?subject=ChiRound%20Inquiry`}
                  className="text-xs font-mono text-amber-200 hover:text-[#E5B842] underline underline-offset-2 inline-flex items-center gap-1.5 mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{DEVELOPER_EMAIL}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#E5B842]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Core Architectural Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#0B192C]">
                <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Non-Custodial</span>
              </div>
              <p className="text-slate-600 leading-snug">
                Never holds, custodies, or moves member funds.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#0B192C]">
                <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Isolated Ledgers</span>
              </div>
              <p className="text-slate-600 leading-snug">
                USD, ZiG / ZWG, and ZAR stay strictly separated.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#0B192C]">
                <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Fair Trust Score</span>
              </div>
              <p className="text-slate-600 leading-snug">
                Computed transparently; not a credit rating.
              </p>
            </div>
          </div>

          {/* Status Feedback */}
          {statusSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{statusSuccess}</span>
            </div>
          )}
          {statusError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{statusError}</span>
            </div>
          )}

          {/* Backup & Recovery Panel */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0B192C]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                Data Backup &amp; Recovery
              </h4>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Export your complete club ledgers, audit logs, ballots, disputes, and reminders as a portable JSON file for offline safekeeping or device migration.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExportBackup}
                className="py-2.5 px-3 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#E5B842]" />
                <span>Export JSON Backup</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-2.5 px-3 bg-white hover:bg-slate-100 text-[#0B192C] border border-slate-300 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Restore JSON Backup</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 border border-rose-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo Data</span>
                </button>
              ) : (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                  <p className="text-[11px] text-amber-900 font-medium">
                    This replaces all local browser records with clean ChiRound seed data. Consider exporting a backup first.
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1 text-xs text-slate-600 hover:text-slate-800"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDemoData}
                      className="px-3 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors"
                    >
                      Confirm Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>ChiRound {APP_VERSION} · Zimbabwe Intelligence Engine</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
