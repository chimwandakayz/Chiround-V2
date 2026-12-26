import React, { useState } from 'react';
import { LanguageCode, TrustScoreBreakdown } from '../types/database';
import { translations } from '../lib/i18n';
import { dataService } from '../lib/dataService';
import {
  Award,
  CheckCircle2,
  Copy,
  HeartHandshake,
  Lock,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';

interface TrustScoreModalProps {
  clubId: string;
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageCode;
}

export const TrustScoreModal: React.FC<TrustScoreModalProps> = ({
  clubId,
  isOpen,
  onClose,
  currentLanguage,
}) => {
  const t = translations[currentLanguage];
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const breakdown: TrustScoreBreakdown = dataService.calculateClubTrustScore(clubId);

  const pillars = [
    {
      key: 'consistency',
      label: t.trustScore.pillarConsistency,
      data: breakdown.pillars.contributionConsistency,
    },
    {
      key: 'disputes',
      label: t.trustScore.pillarDisputes,
      data: breakdown.pillars.disputeResolution,
    },
    {
      key: 'records',
      label: t.trustScore.pillarRecords,
      data: breakdown.pillars.recordCompleteness,
    },
    {
      key: 'reporting',
      label: t.trustScore.pillarReporting,
      data: breakdown.pillars.timelyReporting,
    },
    {
      key: 'governance',
      label: t.trustScore.pillarGovernance,
      data: breakdown.pillars.governanceCompliance,
    },
  ];

  const handleCopySummary = () => {
    const lines = [
      `${t.trustScore.title}: ${breakdown.club_name}`,
      `${t.trustScore.overallRating}: ${breakdown.overallScore}/100 (${breakdown.tierLabel})`,
      ...pillars.map((p) => `- ${p.label}: ${p.data.score}/${p.data.maxScore} (${p.data.summary})`),
      '',
      breakdown.irregularIncomeProtectionNotice,
      breakdown.nonCreditRatingDisclaimer,
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (breakdown.overallScore / 100) * circumference;

  const statusTextClass = (status: string) => {
    if (status === 'excellent') return 'text-emerald-700';
    if (status === 'good') return 'text-[#0B192C]';
    if (status === 'fair') return 'text-amber-700';
    return 'text-rose-700';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-[#1E3E62]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center text-[#E5B842] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white leading-tight">
                {t.trustScore.title}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">{t.trustScore.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.common.close}
            className="min-h-[40px] min-w-[40px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Score Overview */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-num font-bold text-2xl text-[#0B192C]">
                    {breakdown.overallScore}
                  </span>
                  <span className="font-num text-[10px] text-slate-500">/ 100</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 block">
                  {breakdown.club_name} · {t.trustScore.overallRating}
                </span>
                <div className="font-serif font-bold text-lg text-[#0B192C]">
                  {breakdown.tierLabel}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                  <Lock className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                  <span>{t.trustScore.deterministicBadge}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-xl bg-white hover:bg-slate-100 text-[#0B192C] border border-slate-300 flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              {copied ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-[#B8860B]" />
              )}
              <span>{copied ? t.trustScore.copiedLabel : t.trustScore.shareScoreBtn}</span>
            </button>
          </div>

          {/* 5 Transparent Pillars */}
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white">
            {pillars.map((pillar) => {
              const pct = Math.round((pillar.data.score / pillar.data.maxScore) * 100);
              return (
                <div key={pillar.key} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {pillar.label}
                      </h4>
                      <p className="text-[11px] text-slate-500">{pillar.data.summary}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`font-num font-bold text-sm ${statusTextClass(pillar.data.status)}`}>
                        {pillar.data.score} / {pillar.data.maxScore}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0B192C] rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {pillar.data.details}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Irregular Income Protection Guarantee */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
            <HeartHandshake className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-emerald-950">
                {t.trustScore.irregularIncomeGuaranteeTitle}
              </h4>
              <p className="text-xs text-emerald-900 leading-relaxed">
                {t.trustScore.irregularIncomeGuaranteeDesc}
              </p>
            </div>
          </div>

          {/* Non-Credit-Rating Disclaimer & Non-Manipulation Audit Note */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-amber-950">
                {t.trustScore.nonCreditRatingTitle}
              </h4>
              <p className="text-xs text-amber-900 leading-relaxed">
                {t.trustScore.nonCreditRatingDesc}
              </p>
              <p className="text-[11px] text-amber-800 pt-0.5">
                {breakdown.deterministicAuditNote}
              </p>
            </div>
          </div>

          {/* Actionable Transparency Recommendations */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {t.trustScore.recommendationsTitle}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {breakdown.actionableRecommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0B192C] shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>
            {t.common.date}: {new Date(breakdown.generated_at).toLocaleDateString()}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] bg-[#0B192C] hover:bg-[#1E3E62] text-white font-semibold rounded-xl transition-colors"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
