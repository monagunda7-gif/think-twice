import { BarChart3, PieChart } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ScanResult } from '../../types';

interface ScanAnalyticsChartsProps {
  scans: ScanResult[];
  totalCount: number;
  safeCount: number;
  suspiciousCount: number;
  highRiskCount: number;
  isDemoSource: boolean;
  isLoading: boolean;
  isEmptyPreview: boolean;
}

interface DayBucket {
  key: string;
  label: string;
  fullLabel: string;
  safe: number;
  caution: number;
  high: number;
  total: number;
}

const DEMO_7_DAY_SERIES: DayBucket[] = [
  { key: 'd1', label: 'Nov 28', fullLabel: 'Nov 28, 2026', safe: 2, caution: 1, high: 0, total: 3 },
  { key: 'd2', label: 'Nov 29', fullLabel: 'Nov 29, 2026', safe: 3, caution: 0, high: 1, total: 4 },
  { key: 'd3', label: 'Nov 30', fullLabel: 'Nov 30, 2026', safe: 1, caution: 1, high: 0, total: 2 },
  { key: 'd4', label: 'Dec 1', fullLabel: 'Dec 1, 2026', safe: 2, caution: 1, high: 1, total: 4 },
  { key: 'd5', label: 'Dec 2', fullLabel: 'Dec 2, 2026', safe: 2, caution: 2, high: 0, total: 4 },
  { key: 'd6', label: 'Dec 3', fullLabel: 'Dec 3, 2026', safe: 3, caution: 0, high: 1, total: 4 },
  { key: 'd7', label: 'Dec 4', fullLabel: 'Dec 4, 2026', safe: 1, caution: 1, high: 1, total: 3 },
];

const DEMO_30_DAY_SERIES: DayBucket[] = [
  { key: 'w1', label: 'Nov 5–10', fullLabel: 'Nov 5 – Nov 10', safe: 2, caution: 1, high: 0, total: 3 },
  { key: 'w2', label: 'Nov 11–16', fullLabel: 'Nov 11 – Nov 16', safe: 3, caution: 1, high: 1, total: 5 },
  { key: 'w3', label: 'Nov 17–22', fullLabel: 'Nov 17 – Nov 22', safe: 2, caution: 2, high: 0, total: 4 },
  { key: 'w4', label: 'Nov 23–28', fullLabel: 'Nov 23 – Nov 28', safe: 4, caution: 1, high: 1, total: 6 },
  { key: 'w5', label: 'Nov 29–Dec 4', fullLabel: 'Nov 29 – Dec 4', safe: 3, caution: 1, high: 2, total: 6 },
];

function buildLiveBuckets(scans: ScanResult[], range: '7d' | '30d'): DayBucket[] {
  if (scans.length === 0) return [];
  const sorted = [...scans].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  const map = new Map<string, DayBucket>();
  for (const scan of sorted) {
    const d = new Date(scan.createdAt);
    const valid = !Number.isNaN(d.getTime());
    const key = valid ? d.toISOString().slice(0, 10) : scan.createdAt;
    const label = valid
      ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : scan.createdAt;
    const fullLabel = valid
      ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : scan.createdAt;

    const existing = map.get(key) ?? {
      key,
      label,
      fullLabel,
      safe: 0,
      caution: 0,
      high: 0,
      total: 0,
    };

    if (scan.riskLevel === 'low') existing.safe += 1;
    else if (scan.riskLevel === 'caution') existing.caution += 1;
    else existing.high += 1;
    existing.total += 1;

    map.set(key, existing);
  }

  const all = Array.from(map.values());
  return range === '7d' ? all.slice(-7) : all.slice(-12);
}

export function ScanAnalyticsCharts({
  scans,
  totalCount,
  safeCount,
  suspiciousCount,
  highRiskCount,
  isDemoSource,
  isLoading,
  isEmptyPreview,
}: ScanAnalyticsChartsProps) {
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [activeBarKey, setActiveBarKey] = useState<string | null>(null);

  const series = useMemo(() => {
    if (isEmptyPreview || totalCount === 0) return [];
    if (isDemoSource && scans.length === 5) {
      return range === '7d' ? DEMO_7_DAY_SERIES : DEMO_30_DAY_SERIES;
    }
    return buildLiveBuckets(scans, range);
  }, [isEmptyPreview, totalCount, isDemoSource, scans, range]);

  const activeBucket = useMemo(() => {
    if (series.length === 0) return null;
    if (activeBarKey) {
      const found = series.find((b) => b.key === activeBarKey);
      if (found) return found;
    }
    return series[series.length - 1];
  }, [series, activeBarKey]);

  const maxBucketTotal = useMemo(() => {
    if (series.length === 0) return 4;
    const rawMax = Math.max(...series.map((b) => b.total), 1);
    return Math.max(4, Math.ceil(rawMax / 2) * 2);
  }, [series]);

  const safePct = totalCount > 0 ? Math.round((safeCount / totalCount) * 100) : 0;
  const cautionPct = totalCount > 0 ? Math.round((suspiciousCount / totalCount) * 100) : 0;
  const highPct = totalCount > 0 ? Math.max(0, 100 - safePct - cautionPct) : 0;

  // SVG Donut geometry
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const safeArc = totalCount > 0 ? (safeCount / totalCount) * circumference : 0;
  const cautionArc = totalCount > 0 ? (suspiciousCount / totalCount) * circumference : 0;
  const highArc = totalCount > 0 ? (highRiskCount / totalCount) * circumference : 0;

  return (
    <section
      aria-label="Scan analytics graphs"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
    >
      {/* Left 8 cols: Stacked Scan Activity Bar Chart */}
      <article className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center shrink-0">
              <BarChart3 className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#101D32]">
                Scan Activity &amp; Risk Trend {isDemoSource ? '(Demo)' : ''}
              </h2>
              <p className="text-xs text-[#475569]">
                Breakdown of Safe, Suspicious, and High-Risk offers checked over time.
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Select chart timeframe"
            className="inline-flex self-start sm:self-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => {
                setRange('7d');
                setActiveBarKey(null);
              }}
              aria-pressed={range === '7d'}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                range === '7d'
                  ? 'bg-white text-[#101D32] shadow-xs border border-[#E2E8F0]'
                  : 'text-[#475569] hover:text-[#101D32]'
              }`}
            >
              7 Days
            </button>
            <button
              type="button"
              onClick={() => {
                setRange('30d');
                setActiveBarKey(null);
              }}
              aria-pressed={range === '30d'}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                range === '30d'
                  ? 'bg-white text-[#101D32] shadow-xs border border-[#E2E8F0]'
                  : 'text-[#475569] hover:text-[#101D32]'
              }`}
            >
              30 Days
            </button>
          </div>
        </header>

        {isLoading ? (
          <div className="h-56 rounded-xl bg-[#F1F5F9] animate-pulse" />
        ) : series.length === 0 ? (
          <div className="h-56 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] flex flex-col items-center justify-center text-center px-6 gap-1">
            <p className="text-sm font-semibold text-[#101D32]">No scan trend data yet</p>
            <p className="text-xs text-[#475569]">
              Run an opportunity check to start visualizing your risk trend over time.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Active bucket readout strip */}
            {activeBucket && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5">
                <span className="text-xs font-semibold text-[#101D32]">
                  {activeBucket.fullLabel}
                </span>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
                  <span className="text-[#101D32] font-semibold">
                    Total: {activeBucket.total}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#005236] font-semibold">
                    <span className="w-2 h-2 rounded-xs bg-[#10B981]" />
                    Safe: {activeBucket.safe}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#855300] font-semibold">
                    <span className="w-2 h-2 rounded-xs bg-[#F59E0B]" />
                    Suspicious: {activeBucket.caution}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#B91A24] font-semibold">
                    <span className="w-2 h-2 rounded-xs bg-[#EF4444]" />
                    High Risk: {activeBucket.high}
                  </span>
                </div>
              </div>
            )}

            {/* SVG Stacked Bar Chart */}
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 600 210"
                role="img"
                aria-label="Stacked bar chart of scan counts by risk level"
                className="w-full h-52 min-w-[440px]"
              >
                {/* Y-axis gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = 170 - ratio * 145;
                  const val = Math.round(ratio * maxBucketTotal);
                  return (
                    <g key={ratio}>
                      <line
                        x1="40"
                        y1={y}
                        x2="584"
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray={ratio === 0 ? undefined : '3 3'}
                        strokeWidth="1"
                      />
                      <text
                        x="30"
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#475569] text-[11px] font-mono tabular-nums"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Bars */}
                {series.map((bucket, idx) => {
                  const chartWidth = 544;
                  const slotWidth = chartWidth / series.length;
                  const barWidth = Math.min(44, Math.max(22, slotWidth * 0.48));
                  const x = 40 + idx * slotWidth + (slotWidth - barWidth) / 2;
                  const chartHeight = 145;

                  const safeH = (bucket.safe / maxBucketTotal) * chartHeight;
                  const cautionH = (bucket.caution / maxBucketTotal) * chartHeight;
                  const highH = (bucket.high / maxBucketTotal) * chartHeight;

                  const ySafe = 170 - safeH;
                  const yCaution = ySafe - cautionH;
                  const yHigh = yCaution - highH;

                  const isActive = activeBucket?.key === bucket.key;

                  return (
                    <g
                      key={bucket.key}
                      tabIndex={0}
                      role="button"
                      aria-label={`${bucket.fullLabel}: ${bucket.total} total (${bucket.safe} safe, ${bucket.caution} suspicious, ${bucket.high} high risk)`}
                      onMouseEnter={() => setActiveBarKey(bucket.key)}
                      onFocus={() => setActiveBarKey(bucket.key)}
                      onClick={() => setActiveBarKey(bucket.key)}
                      className="cursor-pointer outline-none"
                    >
                      {/* Hover/focus highlight column */}
                      <rect
                        x={x - 6}
                        y={20}
                        width={barWidth + 12}
                        height={154}
                        rx="8"
                        fill={isActive ? '#EEF0FF' : 'transparent'}
                        opacity={isActive ? 0.65 : 0}
                      />

                      {bucket.safe > 0 && (
                        <rect
                          x={x}
                          y={ySafe}
                          width={barWidth}
                          height={safeH}
                          rx={bucket.caution === 0 && bucket.high === 0 ? 4 : 0}
                          fill="#10B981"
                        />
                      )}
                      {bucket.caution > 0 && (
                        <rect
                          x={x}
                          y={yCaution}
                          width={barWidth}
                          height={cautionH}
                          rx={bucket.high === 0 ? 4 : 0}
                          fill="#F59E0B"
                        />
                      )}
                      {bucket.high > 0 && (
                        <rect
                          x={x}
                          y={yHigh}
                          width={barWidth}
                          height={highH}
                          rx="4"
                          fill="#EF4444"
                        />
                      )}

                      {/* Value above bar */}
                      <text
                        x={x + barWidth / 2}
                        y={Math.max(16, yHigh - 6)}
                        textAnchor="middle"
                        className={`text-[11px] font-mono font-semibold tabular-nums ${
                          isActive ? 'fill-[#002A78]' : 'fill-[#475569]'
                        }`}
                      >
                        {bucket.total}
                      </text>

                      {/* X-axis label */}
                      <text
                        x={x + barWidth / 2}
                        y={192}
                        textAnchor="middle"
                        className={`text-[11px] font-mono tabular-nums ${
                          isActive ? 'fill-[#101D32] font-semibold' : 'fill-[#475569]'
                        }`}
                      >
                        {bucket.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )}
      </article>

      {/* Right 4 cols: Risk Distribution Donut Chart */}
      <article className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5">
        <header className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center shrink-0">
            <PieChart className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#101D32]">Risk Share</h2>
            <p className="text-xs text-[#475569]">
              Proportion of verified vs. flagged offers.
            </p>
          </div>
        </header>

        {isLoading ? (
          <div className="h-56 rounded-xl bg-[#F1F5F9] animate-pulse" />
        ) : totalCount === 0 ? (
          <div className="h-56 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] flex flex-col items-center justify-center text-center px-4 gap-1">
            <p className="text-sm font-semibold text-[#101D32]">0 Scans</p>
            <p className="text-xs text-[#475569]">
              Risk proportions appear once an offer is checked.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-5">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={`Risk distribution: ${safePct}% safe, ${cautionPct}% suspicious, ${highPct}% high risk`}
              >
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="16"
                />
                {safeArc > 0 && (
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="16"
                    strokeDasharray={`${safeArc} ${circumference}`}
                    strokeDashoffset={0}
                  />
                )}
                {cautionArc > 0 && (
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="16"
                    strokeDasharray={`${cautionArc} ${circumference}`}
                    strokeDashoffset={-safeArc}
                  />
                )}
                {highArc > 0 && (
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="16"
                    strokeDasharray={`${highArc} ${circumference}`}
                    strokeDashoffset={-(safeArc + cautionArc)}
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-2xl font-semibold text-[#101D32] tabular-nums">
                  {totalCount}
                </span>
                <span className="text-[11px] font-semibold text-[#475569]">Total Scans</span>
              </div>
            </div>

            <ul className="w-full flex flex-col gap-2.5 text-sm">
              <li className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#101D32] font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#10B981]" />
                  Safe
                </span>
                <span className="font-mono text-xs font-semibold text-[#005236] tabular-nums">
                  {safeCount} ({safePct}%)
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#101D32] font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#F59E0B]" />
                  Suspicious
                </span>
                <span className="font-mono text-xs font-semibold text-[#855300] tabular-nums">
                  {suspiciousCount} ({cautionPct}%)
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#101D32] font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#EF4444]" />
                  High Risk
                </span>
                <span className="font-mono text-xs font-semibold text-[#B91A24] tabular-nums">
                  {highRiskCount} ({highPct}%)
                </span>
              </li>
            </ul>
          </div>
        )}
      </article>
    </section>
  );
}
