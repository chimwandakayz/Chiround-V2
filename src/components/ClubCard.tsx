import React from 'react';
import { Club, LanguageCode, MemberRole } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import { RotateCw, PiggyBank, Users, ChevronRight, Award, AlertCircle } from 'lucide-react';

interface ClubCardProps {
  club: Club & { userRole: MemberRole | null; memberCount: number };
  currentLanguage: LanguageCode;
  onSelect: () => void;
}

export const ClubCard: React.FC<ClubCardProps> = ({
  club,
  currentLanguage,
  onSelect,
}) => {
  const t = translations[currentLanguage];
  const trust = dataService.calculateClubTrustScore(club.id);
  const health = dataService.evaluateClubContributionHealth(club.id);
  const overdueCount = health.filter((h) => h.status === 'overdue').length;

  return (
    <div
      onClick={onSelect}
      className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#E5B842] hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Top Row: Mode & Currency */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold text-[#0B192C] bg-slate-100 group-hover:bg-amber-50 group-hover:text-amber-900 px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors truncate">
            {club.mode === 'rotating' ? (
              <RotateCw className="w-3 h-3 text-[#E5B842] shrink-0" />
            ) : (
              <PiggyBank className="w-3 h-3 text-[#E5B842] shrink-0" />
            )}
            <span className="truncate">
              {club.mode === 'rotating' ? t.modes.rotating : t.modes.partner_held}
            </span>
          </span>

          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 whitespace-nowrap shrink-0">
            {club.currency === 'USD' ? '$ USD' : club.currency === 'ZiG' ? 'ZiG / ZWG' : 'ZAR (R)'}
          </span>
        </div>

        {/* Club Title */}
        <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-[#0B192C] transition-colors line-clamp-1">
          {club.name}
        </h3>

        {/* Description */}
        {club.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {club.description}
          </p>
        )}

        {/* Key Metrics Strip */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase tracking-wider">{t.clubs.contributionLabel}</span>
            <span className="font-num font-bold text-slate-900 text-sm">
              {club.currency === 'USD' ? '$' : club.currency === 'ZiG' ? 'ZiG ' : 'R '}{Number(club.contribution_amount).toFixed(2)}
            </span>
            <span className="text-[11px] text-slate-500 ml-1">/{t.frequencies[club.frequency]}</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase tracking-wider">{t.clubs.membersCount}</span>
            <span className="font-num font-semibold text-slate-700 flex items-center justify-end gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{club.memberCount}</span>
            </span>
          </div>
        </div>

        {/* Trust Score & Schedule Health Line */}
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
          <span className="flex items-center gap-1.5 font-semibold text-[#0B192C]">
            <Award className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span>{t.trustScore.title}:</span>
            <span className="font-num font-bold">{trust.overallScore}/100</span>
          </span>

          {overdueCount > 0 ? (
            <span className="flex items-center gap-1 font-semibold text-rose-700 font-num whitespace-nowrap">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{overdueCount} {t.level4.statusOverdue}</span>
            </span>
          ) : (
            <span className="font-semibold text-emerald-700 whitespace-nowrap">
              {t.level4.statusOnTrack}
            </span>
          )}
        </div>
      </div>

      {/* Footer Role & Link */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] font-semibold text-slate-600 bg-slate-50 px-2 py-0.5 rounded capitalize">
          {t.members.role}: <strong className="text-[#0B192C]">{club.userRole ? t.roles[club.userRole] : t.roles.organizer}</strong>
        </span>

        <span className="text-xs font-semibold text-[#0B192C] group-hover:text-amber-800 flex items-center gap-1 transition-colors whitespace-nowrap">
          <span>{t.clubs.detailsBtn}</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </div>
  );
};
