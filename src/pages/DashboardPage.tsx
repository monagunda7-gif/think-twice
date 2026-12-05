import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Eye,
  FileText,
  Image as ImageIcon,
  Info,
  Link2,
  Mail,
  MessageSquare,
  ScanSearch,
  Shield,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { EmergencyHelplineSection } from '../components/ui/EmergencyHelplineSection';
import { RiskBadge } from '../components/ui/RiskBadge';
import { ScanAnalyticsCharts } from '../components/ui/ScanAnalyticsCharts';
import { useAuth } from '../context/AuthContext';
import { formatCategoryLabel } from '../data/demoData';
import { scanService } from '../services/scanService';
import type { ScanResult } from '../types';

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function DashboardPage() {
  const { user } = useAuth();
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [isDemoSource, setIsDemoSource] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isEmptyPreview, setIsEmptyPreview] = useState(false);

  useEffect(() => {
    let active = true;
    scanService
      .getScanHistory()
      .then((res) => {
        if (!active) return;
        setScans(res.data);
        setIsDemoSource(res.dataSource === 'demo');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const firstName = user?.fullName ? user.fullName.split(' ')[0] : 'Guest';

  // Stitch demo counts (24 / 14 / 6 / 4) when showing baseline demo data, or live computed counts if scans changed
  const totalCount = isEmptyPreview ? 0 : isDemoSource && scans.length === 5 ? 24 : scans.length;
  const safeCount = isEmptyPreview
    ? 0
    : isDemoSource && scans.length === 5
    ? 14
    : scans.filter((s) => s.riskLevel === 'low').length;
  const suspiciousCount = isEmptyPreview
    ? 0
    : isDemoSource && scans.length === 5
    ? 6
    : scans.filter((s) => s.riskLevel === 'caution').length;
  const highRiskCount = isEmptyPreview
    ? 0
    : isDemoSource && scans.length === 5
    ? 4
    : scans.filter((s) => s.riskLevel === 'high').length;

  const recentScans = isEmptyPreview ? [] : scans.slice(0, 3);

  return (
    <AppShell title="Dashboard" showDemoBadge={isDemoSource}>
      <div className="max-w-6xl w-full mx-auto px-6 py-8 flex flex-col gap-8">
        {/* Welcome & Demo Notice */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
                Welcome back, {firstName}
              </h1>
              <p className="text-sm leading-[22px] text-[#475569]">
                Review your recent opportunity checks or start a new scan before replying to an offer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsEmptyPreview((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#101D32] text-xs font-semibold cursor-pointer transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isEmptyPreview ? 'Show Demo Data' : 'Preview Empty State'}</span>
            </button>
          </div>

          {isDemoSource && (
            <div
              role="alert"
              className="flex items-start gap-4 p-4 rounded-xl bg-[#FFFBEB] text-[#855300] border border-[#E2E8F0]"
            >
              <Info className="w-5 h-5 shrink-0 mt-0.5" />
              <span className="text-sm leading-[22px]">
                Demo Mode: The scan counts and recent activity below are sample demonstration data, not live AI results.
              </span>
            </div>
          )}
        </section>

        {/* 4 Summary Metric Cards */}
        <section
          aria-label="Scan summary metrics"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#475569]">Total Scans</h2>
              <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center">
                <ScanSearch className="w-4 h-4" />
              </span>
            </header>
            <p className="font-mono text-[28px] leading-[34px] font-semibold text-[#101D32] tabular-nums">
              {isLoading ? '—' : totalCount}
            </p>
            <span className="text-xs font-semibold text-[#475569]">Sample total checked</span>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#475569]">Safe Offers</h2>
              <span className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#005236] inline-flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </header>
            <p className="font-mono text-[28px] leading-[34px] font-semibold text-[#005236] tabular-nums">
              {isLoading ? '—' : safeCount}
            </p>
            <span className="text-xs font-semibold text-[#475569]">Verified low-risk</span>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#475569]">Suspicious Offers</h2>
              <span className="w-9 h-9 rounded-xl bg-[#FFFBEB] text-[#855300] inline-flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </span>
            </header>
            <p className="font-mono text-[28px] leading-[34px] font-semibold text-[#855300] tabular-nums">
              {isLoading ? '—' : suspiciousCount}
            </p>
            <span className="text-xs font-semibold text-[#475569]">Needs extra verification</span>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#475569]">High-Risk Offers</h2>
              <span className="w-9 h-9 rounded-xl bg-[#FEF2F2] text-[#B91A24] inline-flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </span>
            </header>
            <p className="font-mono text-[28px] leading-[34px] font-semibold text-[#B91A24] tabular-nums">
              {isLoading ? '—' : highRiskCount}
            </p>
            <span className="text-xs font-semibold text-[#475569]">Likely scam indicators</span>
          </article>
        </section>

        {/* Analytics Graphs: Trend & Risk Distribution */}
        <ScanAnalyticsCharts
          scans={scans}
          totalCount={totalCount}
          safeCount={safeCount}
          suspiciousCount={suspiciousCount}
          highRiskCount={highRiskCount}
          isDemoSource={isDemoSource}
          isLoading={isLoading}
          isEmptyPreview={isEmptyPreview}
        />

        {/* Quick Actions */}
        <section aria-label="Quick actions" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold text-[#101D32]">Check a Job Offer</h2>
                <p className="text-sm leading-[22px] text-[#475569]">
                  Paste a recruiter email, interview invite, or job link to screen for advance-fee or phishing red flags.
                </p>
              </div>
            </div>
            <footer>
              <Link
                to="/checker?category=job_offer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold transition-colors"
              >
                <span>Scan Job Offer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </footer>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#FFFBEB] text-[#855300] inline-flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold text-[#101D32]">
                  Check an Investment Offer
                </h2>
                <p className="text-sm leading-[22px] text-[#475569]">
                  Verify crypto pitches, trading groups, or high-yield promises before transferring funds.
                </p>
              </div>
            </div>
            <footer>
              <Link
                to="/checker?category=investment"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#101D32] border border-[#CBD5E1] hover:bg-[#F1F5F9] text-sm font-semibold transition-colors"
              >
                <span>Scan Investment Offer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </footer>
          </article>
        </section>

        {/* Check Using Image, File, Email, Link, or SMS / Messages */}
        <section aria-label="Check by input format" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-[#101D32]">Check by Input Source</h2>
              <p className="text-sm text-[#475569]">
                Pick how you received the suspicious offer to open the matching checker.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              {
                mode: 'image',
                title: 'Image Scanner',
                desc: 'JPG, PNG, WEBP screenshot',
                Icon: ImageIcon,
              },
              {
                mode: 'file',
                title: 'File Scanner',
                desc: 'Check PDF, DOCX, TXT',
                Icon: FileText,
              },
              {
                mode: 'email',
                title: 'Email Scanner',
                desc: 'Phishing sender & body',
                Icon: Mail,
              },
              {
                mode: 'sms',
                title: 'SMS / WhatsApp',
                desc: 'Payment traps & chat links',
                Icon: MessageSquare,
              },
              {
                mode: 'link',
                title: 'Website URL',
                desc: 'Inspect portal or short link',
                Icon: Link2,
              },
            ].map(({ mode, title, desc, Icon }) => (
              <Link
                key={mode}
                to={`/checker?mode=${mode}`}
                className="bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-2xl p-4 shadow-sm flex flex-col gap-2 transition-colors group"
              >
                <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#2563EB] inline-flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-[#101D32] group-hover:text-[#2563EB] transition-colors">
                  {title}
                </span>
                <span className="text-xs text-[#475569] leading-snug">{desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Scan History */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#101D32]">
              Recent Scan History {isDemoSource ? '(Demo)' : ''}
            </h2>
            <Link
              to="/history"
              className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View All History
            </Link>
          </div>

          {isLoading ? (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="h-12 rounded-lg bg-[#F1F5F9] animate-pulse" />
              ))}
            </div>
          ) : recentScans.length > 0 ? (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-[#475569] text-xs font-semibold">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-[#475569] text-xs font-semibold">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-3 text-[#475569] text-xs font-semibold">
                        Risk Level
                      </th>
                      <th scope="col" className="px-6 py-3 text-[#475569] text-xs font-semibold">
                        Summary
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-[#475569] text-xs font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {recentScans.map((scan) => (
                      <tr key={scan.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="px-6 py-3.5 whitespace-nowrap font-mono text-sm text-[#475569] tabular-nums">
                          {formatShortDate(scan.createdAt)}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap text-sm text-[#101D32]">
                          {formatCategoryLabel(scan.category)}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap">
                          <RiskBadge level={scan.riskLevel} />
                        </td>
                        <td className="px-6 py-3.5 text-sm text-[#101D32]">
                          {scan.submittedExcerpt}
                        </td>
                        <td className="px-6 py-3.5 text-right whitespace-nowrap">
                          <Link
                            to={`/results/${scan.id}`}
                            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center flex flex-col items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </span>
              <div className="max-w-md flex flex-col gap-1">
                <h3 className="text-base font-semibold text-[#101D32]">No scans yet</h3>
                <p className="text-sm text-[#475569]">
                  When you check a job offer or investment pitch, your saved risk summaries will appear here.
                </p>
              </div>
              <Link
                to="/checker"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold"
              >
                <ScanSearch className="w-4 h-4" />
                <span>Check Your First Opportunity</span>
              </Link>
            </div>
          )}
        </section>

        {/* Emergency Government Helpline Section */}
        <EmergencyHelplineSection />
      </div>
    </AppShell>
  );
}
