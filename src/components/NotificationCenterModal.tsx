import React, { useEffect } from 'react';
import { LanguageCode, NotificationType, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { 
  Bell, 
  X, 
  Check, 
  CheckCheck, 
  Vote, 
  Scale, 
  Coins, 
  ShieldAlert, 
  Info,
  Clock,
  CalendarClock
} from 'lucide-react';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: Profile;
  currentLanguage: LanguageCode;
  onDataUpdated: () => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  currentLanguage,
  onDataUpdated,
}) => {
  const t = translations[currentLanguage];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const notifications = dataService.getNotifications(currentUser.id);
  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleMarkAsRead = (id: string) => {
    dataService.markNotificationRead(id);
    onDataUpdated();
  };

  const handleMarkAllRead = () => {
    dataService.markAllNotificationsRead(currentUser.id);
    onDataUpdated();
  };

  const getIconForType = (type: NotificationType) => {
    switch (type) {
      case 'voting_deadline':
        return <Vote className="w-4 h-4 text-purple-600" />;
      case 'dispute_update':
        return <Scale className="w-4 h-4 text-amber-600" />;
      case 'payout_update':
        return <Coins className="w-4 h-4 text-emerald-600" />;
      case 'fraud_alert':
        return <ShieldAlert className="w-4 h-4 text-rose-600" />;
      case 'contribution_reminder':
        return <CalendarClock className="w-4 h-4 text-[#D4AF37]" />;
      default:
        return <Info className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 flex items-center justify-between border-b border-[#1E3E62]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842]">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-white">Member Notification Center</h3>
              <p className="text-xs text-slate-300">
                {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? 's' : ''}` : 'All caught up'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Bar */}
        <div className="bg-slate-50 px-5 py-2.5 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Recipient: <span className="text-slate-800 font-bold">{currentUser.full_name}</span>
          </span>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-xs text-[#0B192C] hover:text-[#1E3E62] font-semibold flex items-center gap-1 transition-colors"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all as read</span>
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="p-4 max-h-[440px] overflow-y-auto space-y-2.5">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-700">No notifications</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Updates on voting deadlines, payouts, and dispute resolutions will appear here.
              </p>
            </div>
          ) : (
            notifications.map(notif => {
              const isUnread = !notif.is_read;
              return (
                <div
                  key={notif.id}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    isUnread
                      ? 'bg-amber-50/50 border-amber-200/80 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-100 shrink-0 mt-0.5">
                        {getIconForType(notif.type)}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className={`text-xs font-bold ${isUnread ? 'text-slate-900' : 'text-slate-700'}`}>
                            {notif.title}
                          </h4>
                          {isUnread && (
                            <span className="w-2 h-2 rounded-full bg-[#E5B842] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {notif.message}
                        </p>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 pt-1 font-mono">
                          <Clock className="w-3 h-3" />
                          {new Date(notif.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {isUnread && (
                      <button
                        onClick={() => handleMarkAsRead(notif.id)}
                        className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg shrink-0 transition-colors"
                        title="Mark as read"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>ChiRound In-App Low-Data Dispatch</span>
          <button onClick={onClose} className="text-slate-700 font-semibold hover:underline">
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
