import React from 'react';
import { LanguageCode, Profile } from '../types/database';
import { translations } from '../lib/i18n';
import { PWAInstallButton } from './PWAInstallButton';
import { 
  ShieldCheck, 
  PlusCircle, 
  LogIn, 
  Globe, 
  Database, 
  UserCircle2, 
  ChevronDown,
  Bell,
  Info
} from 'lucide-react';

interface HeaderProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentUser: Profile;
  onOpenCreateClub: () => void;
  onOpenJoinClub: () => void;
  onOpenPersonaModal: () => void;
  onOpenSchemaModal: () => void;
  onOpenProfileModal: () => void;
  onOpenNotifications: () => void;
  onOpenAboutModal: () => void;
  unreadNotificationCount?: number;
  activeView: 'clubs' | 'club-detail';
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  currentUser,
  onOpenCreateClub,
  onOpenJoinClub,
  onOpenPersonaModal,
  onOpenSchemaModal,
  onOpenProfileModal,
  onOpenNotifications,
  onOpenAboutModal,
  unreadNotificationCount = 0,
  onNavigateHome,
}) => {
  const t = translations[currentLanguage];

  return (
    <header className="sticky top-0 z-30 bg-[#0B192C] text-white border-b border-[#1E3E62] shadow-md">
      {/* Top Banner Notice */}
      <div className="bg-[#1E3E62]/80 px-4 py-1.5 text-xs text-amber-200/90 text-center flex items-center justify-center gap-2 border-b border-white/5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
        <span className="truncate max-w-2xl">{t.brandNotice}</span>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Zone */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer" onClick={onNavigateHome}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E5B842] to-[#B8860B] flex items-center justify-center shadow-inner text-[#0B192C] font-serif font-bold text-lg shrink-0">
            CR
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-white">ChiRound</span>
              <span className="text-[10px] font-mono uppercase bg-[#E5B842]/20 text-[#E5B842] px-1.5 py-0.5 rounded border border-[#E5B842]/30">v2</span>
            </div>
            <p className="text-[11px] text-slate-300 hidden sm:block tracking-wide font-sans">{t.tagline}</p>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* PWA Install Button (renders when installable or on iOS) */}
          <PWAInstallButton currentLanguage={currentLanguage} />

          {/* Create Club Button */}
          <button
            onClick={onOpenCreateClub}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-[#E5B842] hover:bg-[#d4a835] text-[#0B192C] transition-all shadow-sm active:scale-95 whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t.nav.createClub}</span>
          </button>

          {/* Join Club Button */}
          <button
            onClick={onOpenJoinClub}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg bg-white/10 hover:bg-white/15 text-white transition-all border border-white/10 active:scale-95 whitespace-nowrap shrink-0"
          >
            <LogIn className="w-3.5 h-3.5 text-[#E5B842]" />
            <span>{t.nav.joinClub}</span>
          </button>

          {/* Schema Viewer */}
          <button
            onClick={onOpenSchemaModal}
            title={t.nav.schema}
            className="hidden sm:flex items-center gap-1 px-2.5 py-2 min-h-[40px] text-xs font-mono rounded-lg bg-[#1E3E62] hover:bg-[#284f7a] text-amber-200/90 border border-amber-300/20 transition-colors whitespace-nowrap shrink-0"
          >
            <Database className="w-3.5 h-3.5 text-[#E5B842]" />
            <span className="hidden lg:inline">SQL / RLS</span>
          </button>

          {/* Language Switcher */}
          <div className="relative flex items-center bg-[#1E3E62] rounded-lg p-0.5 border border-white/10 min-h-[38px] shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#E5B842] ml-1.5 sm:ml-2 mr-1 shrink-0" />
            <select
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select Language"
              className="bg-transparent text-xs font-medium text-white pr-1.5 sm:pr-2 py-1.5 cursor-pointer focus:outline-none"
            >
              <option value="en" className="bg-[#0B192C] text-white">EN</option>
              <option value="sn" className="bg-[#0B192C] text-white">SN · Shona</option>
              <option value="nd" className="bg-[#0B192C] text-white">ND · Ndebele</option>
            </select>
          </div>

          {/* Test Persona Switcher */}
          <button
            onClick={onOpenPersonaModal}
            className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 min-h-[38px] rounded-lg bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-amber-300 text-xs transition-colors whitespace-nowrap shrink-0"
            title={t.nav.switchPersona}
          >
            <div className="w-5 h-5 rounded-full bg-[#E5B842] text-[#0B192C] font-bold text-[10px] flex items-center justify-center shrink-0">
              {currentUser.full_name.charAt(0)}
            </div>
            <div className="text-left hidden md:block">
              <span className="font-medium text-white block leading-tight">{currentUser.full_name}</span>
              <span className="text-[10px] text-amber-300/80 leading-tight block">{t.nav.switchPersona}</span>
            </div>
            <ChevronDown className="w-3 h-3 text-amber-300 shrink-0" />
          </button>

          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            aria-label={t.nav.notifications}
            className="relative p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors shrink-0"
            title={t.nav.notifications}
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-[#E5B842] text-[#0B192C] font-bold text-[10px] rounded-full flex items-center justify-center px-1 font-num shadow-sm">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Profile Trigger */}
          <button
            onClick={onOpenProfileModal}
            aria-label={t.nav.profile}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors shrink-0"
            title={t.nav.profile}
          >
            <UserCircle2 className="w-5 h-5" />
          </button>

          {/* About / Developer Info Trigger */}
          <button
            onClick={onOpenAboutModal}
            aria-label="About & Developer Info"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-amber-200/90 hover:text-[#E5B842] hover:bg-white/10 rounded-lg transition-colors shrink-0"
            title="About ChiRound & Developer Info"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
