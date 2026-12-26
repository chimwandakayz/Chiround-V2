import React, { useState } from 'react';
import { FraudAlert, FraudSeverity, LanguageCode, MemberRole, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  ShieldAlert, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileWarning, 
  Info,
  UserX,
  Layers,
  Sparkles
} from 'lucide-react';

interface FraudAlertsModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  userRole: MemberRole;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
}

export const FraudAlertsModal: React.FC<FraudAlertsModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentUser,
  userRole,
  currentLanguage,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const alerts = dataService.getClubFraudAlerts(clubId);
  const isOfficial = userRole === 'treasurer' || userRole === 'organizer' || userRole === 'officer';

  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || alerts[0];

  const handleClearAlert = async (alertId: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setClearing(true);

    try {
      await dataService.clearFraudAlert(alertId);
      setSuccessMsg('Advisory alert has been investigated and marked as cleared in the audit history.');
      onDataUpdated();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to clear alert';
      setErrorMsg(msg);
    } finally {
      setClearing(false);
    }
  };

  const getSeverityBadge = (severity: FraudSeverity) => {
    switch (severity) {
      case 'critical':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200">Critical</span>;
      case 'warning':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">Warning</span>;
      case 'info':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">Info</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Smart Fraud & Integrity Alerts</h3>
              <p className="text-xs text-slate-300">Heuristic Anomaly Detection · Advisory Flags for Treasurers & Loss Control Officers</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mandatory Advisory-Only Governance Banner */}
        <div className="bg-amber-50 px-6 py-3 border-b border-amber-200 flex items-center gap-3 text-xs text-amber-900">
          <Info className="w-4 h-4 text-amber-700 shrink-0" />
          <p className="leading-snug">
            <span className="font-bold">Constitutional Rule:</span> Automated alerts are strictly <i>advisory</i> to assist treasurers with verification. ChiRound will <b>never</b> automatically penalize, accuse, or freeze a member based on an automated flag.
          </p>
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

        {/* Content */}
        <div className="p-6">
          {alerts.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <p className="font-serif font-bold text-slate-700">No security alerts detected</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                All transaction references, payment submission tempos, and role actions conform to expected thresholds.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: List of Alerts */}
              <div className="md:col-span-5 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {alerts.map(alert => {
                  const isSelected = selectedAlert?.id === alert.id;
                  const isCleared = alert.status === 'cleared';
                  return (
                    <div
                      key={alert.id}
                      onClick={() => { setSelectedAlertId(alert.id); setErrorMsg(null); setSuccessMsg(null); }}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-md'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        {getSeverityBadge(alert.severity)}
                        <span className={`text-[10px] font-mono ${isCleared ? 'text-emerald-400 font-bold' : isSelected ? 'text-amber-300' : 'text-slate-500'}`}>
                          {isCleared ? 'CLEARED' : alert.alert_type.replace(/_/g, ' ').toUpperCase()}
                        </span>
                      </div>

                      <h4 className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        {alert.description}
                      </h4>

                      <div className={`mt-2 flex items-center justify-between text-[10px] ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                        <span>{new Date(alert.created_at).toLocaleDateString()}</span>
                        <span>{alert.suspect_user?.full_name ? `Member: ${alert.suspect_user.full_name}` : 'General Alert'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Selected Alert Detailed Analysis */}
              {selectedAlert && (
                <div className="md:col-span-7 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                      <div className="flex items-center justify-between">
                        {getSeverityBadge(selectedAlert.severity)}
                        <span className="text-xs text-slate-500 font-mono">
                          {selectedAlert.alert_type}
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-base text-slate-900 mt-2">
                        {selectedAlert.description}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Detected: {new Date(selectedAlert.created_at).toLocaleString()}
                      </p>
                    </div>

                    {/* Metadata & Technical Evidence */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                        <FileWarning className="w-3.5 h-3.5 text-amber-600" /> Heuristic Metadata Details
                      </h5>

                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs font-mono space-y-1 text-slate-700">
                        {Object.entries(selectedAlert.metadata).map(([key, val]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-slate-500">{key}:</span>
                            <span className="font-bold text-slate-900">{String(val)}</span>
                          </div>
                        ))}
                      </div>

                      {selectedAlert.suspect_user && (
                        <div className="text-xs text-slate-700 border-t border-slate-100 pt-2 flex items-center justify-between">
                          <span>Target Member:</span>
                          <span className="font-bold text-slate-900">{selectedAlert.suspect_user.full_name} ({selectedAlert.suspect_user.phone})</span>
                        </div>
                      )}
                    </div>

                    {/* Resolution Status */}
                    {selectedAlert.status === 'cleared' ? (
                      <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <p className="font-bold">Investigated & Cleared</p>
                          <p className="text-[11px] text-emerald-700">This anomaly was verified as benign or reconciled by the presiding official.</p>
                        </div>
                      </div>
                    ) : (
                      isOfficial && (
                        <div className="pt-2 border-t border-slate-200 space-y-2">
                          <p className="text-xs text-slate-600">
                            As a verified club official, you may reconcile this flag once proof is verified:
                          </p>
                          <button
                            onClick={() => handleClearAlert(selectedAlert.id)}
                            disabled={clearing}
                            className="w-full py-2.5 bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                          >
                            <ShieldCheck className="w-4 h-4 text-[#E5B842]" />
                            <span>{clearing ? 'Clearing Alert...' : 'Mark Investigated & Cleared in Audit Log'}</span>
                          </button>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] text-slate-400 flex items-center justify-between font-mono">
                    <span>Alert ID: {selectedAlert.id}</span>
                    <span>Status: {selectedAlert.status.toUpperCase()}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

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
