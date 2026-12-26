import React, { useEffect, useState } from 'react';
import { LanguageCode } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import {
  AlertTriangle,
  CheckCircle2,
  CloudOff,
  RefreshCw,
  Wifi,
  WifiOff,
} from 'lucide-react';

interface OfflineSyncBannerProps {
  currentLanguage: LanguageCode;
  dataVersion: number;
  onSynced: () => void;
}

export const OfflineSyncBanner: React.FC<OfflineSyncBannerProps> = ({
  currentLanguage,
  dataVersion,
  onSynced,
}) => {
  const t = translations[currentLanguage];
  const [browserOnline, setBrowserOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [simOffline, setSimOffline] = useState(() => dataService.getOfflineSimulationMode());
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    const onOnline = () => setBrowserOnline(true);
    const onOffline = () => setBrowserOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const isOffline = !browserOnline || simOffline;
  const queue = dataService.getOfflineQueue();
  const pendingItems = queue.filter((i) => i.status === 'queued');
  const conflictItems = queue.filter((i) => i.status === 'conflict');

  const handleToggleOfflineMode = () => {
    const next = !simOffline;
    dataService.setOfflineSimulationMode(next);
    setSimOffline(next);
    setSyncError(null);
    setSyncNotice(null);
    onSynced();
  };

  const handleSafeSync = async () => {
    setIsSyncing(true);
    setSyncError(null);
    setSyncNotice(null);
    try {
      const result = await dataService.syncOfflineQueue();
      setIsSyncing(false);
      setSyncNotice(
        `${t.level4.syncResultNotice} (${result.synced} synced, ${result.skippedDuplicates} skipped, ${result.conflicts} conflicts)`
      );
      onSynced();
    } catch (err: unknown) {
      setIsSyncing(false);
      const msg = err instanceof Error ? err.message : t.common.error;
      setSyncError(dataService.getLocalizedError(msg, currentLanguage));
    }
  };

  // Re-evaluate queue display cleanly when dataVersion updates
  void dataVersion;

  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-xs transition-colors ${
        isOffline
          ? 'bg-amber-50 border-amber-300 text-amber-950'
          : pendingItems.length > 0 || conflictItems.length > 0
          ? 'bg-blue-50 border-blue-200 text-blue-950'
          : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {isOffline ? (
            <WifiOff className="w-4 h-4 text-amber-700 shrink-0" />
          ) : (
            <Wifi className="w-4 h-4 text-emerald-600 shrink-0" />
          )}
          <div>
            <span className="font-semibold">
              {isOffline ? t.level4.offlineLabel : t.level4.onlineLabel}
            </span>
            {pendingItems.length > 0 && (
              <span className="ml-2 font-num font-bold text-[#0B192C]">
                · {pendingItems.length} {t.level4.queuedLabel}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pendingItems.length > 0 && !isOffline && (
            <button
              type="button"
              disabled={isSyncing}
              onClick={handleSafeSync}
              className="px-3.5 py-2 min-h-[40px] rounded-xl bg-[#0B192C] hover:bg-[#1E3E62] text-white font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#E5B842] ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? t.level4.syncingLabel : t.level4.syncNowBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleOfflineMode}
            className="px-3 py-2 min-h-[40px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <CloudOff className="w-3.5 h-3.5 text-slate-600" />
            <span>{simOffline ? t.level4.goOnlineBtn : t.level4.simulateOfflineBtn}</span>
          </button>
        </div>
      </div>

      {pendingItems.length > 0 && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 space-y-1">
          {pendingItems.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center justify-between text-[11px] font-mono">
              <span className="truncate">
                {item.club_name} · {item.summary}
              </span>
              <span className="text-amber-800 font-semibold shrink-0 ml-2">QUEUED</span>
            </div>
          ))}
        </div>
      )}

      {syncNotice && (
        <div className="mt-2.5 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 text-[11px]">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{syncNotice}</span>
        </div>
      )}

      {syncError && (
        <div className="mt-2.5 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-center gap-2 text-[11px]">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{syncError}</span>
        </div>
      )}
    </div>
  );
};
