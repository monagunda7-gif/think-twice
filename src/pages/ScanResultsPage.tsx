import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Flag,
  Info,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { EmergencyHelplineSection } from '../components/ui/EmergencyHelplineSection';
import { RiskBadge } from '../components/ui/RiskBadge';
import { formatCategoryLabel, formatInputModeLabel } from '../data/demoData';
import { scanService } from '../services/scanService';
import type { RiskLevel, ScanResult } from '../types';

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const scoreColorByLevel: Record<RiskLevel, string> = {
  low: 'text-[#005236]',
  caution: 'text-[#855300]',
  high: 'text-[#B91A24]',
};

const barColorByLevel: Record<RiskLevel, string> = {
  low: 'bg-[#10B981]',
  caution: 'bg-[#F59E0B]',
  high: 'bg-[#EF4444]',
};

export function ScanResultsPage() {
  const { id } = useParams<{ id?: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const stateScan = (location.state as { scan?: ScanResult } | null)?.scan ?? null;
  const [scan, setScan] = useState<ScanResult | null>(stateScan);
  const [isLoading, setIsLoading] = useState(!stateScan);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (stateScan && (!id || stateScan.id === id)) {
      setScan(stateScan);
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);

    const loader = id
      ? scanService.getScanById(id)
      : scanService.getScanHistory().then((res) => ({
          data: res.data[0] ?? null,
          dataSource: res.dataSource,
        }));

    loader
      .then((res) => {
        if (!active) return;
        setScan(res.data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, stateScan]);

  return (
    <AppShell
      title="Scan Result"
      backLink={{ to: '/history', label: 'Back to History' }}
    >
      <div className="max-w-5xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
        {isLoading ? (
          <div className="space-y-4">
            <div className="h-44 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
              <div className="h-64 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
            </div>
          </div>
        ) : !scan ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4">
            <h1 className="font-display text-2xl text-[#101D32]">Scan result not found</h1>
            <p className="text-sm text-[#475569]">
              This scan may have been cleared from your browser session.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/checker"
                className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold"
              >
                Run a New Scan
              </Link>
              <Link
                to="/history"
                className="px-5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#101D32] hover:bg-[#F1F5F9] text-sm font-semibold"
              >
                Back to History
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Sample Demo Notice */}
            {scan.isDemoData && (
              <div
                role="alert"
                className="flex items-start gap-4 p-4 rounded-xl bg-[#FFFBEB] text-[#855300] border border-[#E2E8F0]"
              >
                <Info className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-sm leading-[22px]">
                  Sample Scan Result (Demo Data): This report illustrates how THINKTWICE presents risk scores, red flags, and safety steps.
                </span>
              </div>
            )}

            {/* Risk Summary Header Card */}
            <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <RiskBadge level={scan.riskLevel} size="md" />
                  <span className="text-xs font-semibold text-[#475569]">
                    Category: {formatCategoryLabel(scan.category)}
                    {scan.inputMode ? ` • ${formatInputModeLabel(scan.inputMode)}` : ''}
                    {scan.attachmentName ? ` (${scan.attachmentName})` : ''} • Scanned{' '}
                    {formatShortDate(scan.createdAt)}
                  </span>
                </div>

                <h1 className="font-display text-2xl leading-[32px] tracking-[-0.15px] text-[#101D32]">
                  {scan.subject}
                </h1>
                <div className="flex flex-col gap-1 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    Explanation
                  </span>
                  <p className="text-sm leading-[22px] text-[#475569] max-w-prose">
                    {scan.summary}
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-6 flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#475569]">Scam Probability</span>
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-mono text-[28px] leading-[34px] font-semibold tabular-nums ${scoreColorByLevel[scan.riskLevel]}`}
                  >
                    {scan.riskScore}%
                  </span>
                  <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                    ({scan.riskScore} / 100)
                  </span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={scan.riskScore}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Scam probability ${scan.riskScore} percent`}
                >
                  <div
                    className={`h-full rounded-full ${barColorByLevel[scan.riskLevel]}`}
                    style={{ width: `${scan.riskScore}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-[#475569]">
                  Scale: Safe (0–29%) • Suspicious (30–69%) • High Risk (70–100%)
                </span>
              </div>
            </article>

            {/* Two-Column Breakdown: Suspicious Indicators + Recommended Safety Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Suspicious Indicators */}
              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4 h-full">
                <header className="flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-[#B91A24] inline-flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <h2 className="text-xl font-semibold text-[#101D32]">
                    Warning Indicators
                  </h2>
                </header>

                <ul className="flex flex-col gap-4">
                  {scan.redFlags.map((flag) => (
                    <li key={flag.id} className="flex items-start gap-2.5">
                      {flag.severity === 'high' ? (
                        <XCircle className="w-4 h-4 text-[#B91A24] shrink-0 mt-1" />
                      ) : flag.severity === 'caution' ? (
                        <AlertCircle className="w-4 h-4 text-[#855300] shrink-0 mt-1" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-[#005236] shrink-0 mt-1" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[#101D32]">{flag.title}</p>
                        <p className="text-sm leading-[22px] text-[#475569]">
                          {flag.explanation}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Recommended Safety Actions */}
              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4 h-full">
                <header className="flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#005236] inline-flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <h2 className="text-xl font-semibold text-[#101D32]">
                    Recommended Safety Actions
                  </h2>
                </header>

                <ul className="flex flex-col gap-4">
                  {scan.recommendations.map((rec, idx) => {
                    const [heading, detail] = rec.includes(' — ')
                      ? rec.split(' — ', 2)
                      : [rec, ''];
                    const isLastReportItem = idx === scan.recommendations.length - 1 && rec.toLowerCase().includes('report');

                    return (
                      <li key={idx} className="flex items-start gap-2.5">
                        {isLastReportItem ? (
                          <Flag className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-[#005236] shrink-0 mt-1" />
                        )}
                        <div>
                          <p className="text-sm font-semibold text-[#101D32]">{heading}</p>
                          {detail && (
                            <p className="text-sm leading-[22px] text-[#475569]">{detail}</p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/history'))}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#475569] border border-[#CBD5E1] hover:text-[#101D32] hover:bg-[#F1F5F9] transition-colors text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsSaved((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#101D32] border border-[#CBD5E1] hover:bg-[#F1F5F9] transition-colors text-sm font-semibold cursor-pointer"
                >
                  <Bookmark className="w-4 h-4" />
                  <span>{isSaved ? 'Saved to History' : 'Save Result'}</span>
                </button>

                <Link
                  to="/checker"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Scan Again</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate('/report', {
                    state: {
                      prefill: {
                        entityName: scan.suspiciousUrl || scan.subject,
                      },
                    },
                  })
                }
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                <span>Report This Offer</span>
              </button>
            </div>

            {scan.riskLevel !== 'low' && (
              <EmergencyHelplineSection compact />
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
