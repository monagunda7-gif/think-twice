import { Search, SearchX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { RiskBadge } from '../components/ui/RiskBadge';
import { formatCategoryLabel, formatInputModeLabel } from '../data/demoData';
import { scanService } from '../services/scanService';
import type { RiskLevel, ScanCategory, ScanResult } from '../types';

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

type CategoryFilter = 'all' | ScanCategory;
type RiskFilter = 'all' | RiskLevel;

export function ScanHistoryPage() {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [isDemoSource, setIsDemoSource] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('all');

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

  const filteredScans = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scans.filter((scan) => {
      if (categoryFilter !== 'all' && scan.category !== categoryFilter) return false;
      if (riskFilter !== 'all' && scan.riskLevel !== riskFilter) return false;
      if (!query) return true;
      return (
        scan.subject.toLowerCase().includes(query) ||
        scan.submittedExcerpt.toLowerCase().includes(query) ||
        scan.contactOrDomain.toLowerCase().includes(query) ||
        formatCategoryLabel(scan.category).toLowerCase().includes(query)
      );
    });
  }, [scans, searchQuery, categoryFilter, riskFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setRiskFilter('all');
  };

  return (
    <AppShell title="Scan History" showDemoBadge={isDemoSource}>
      <div className="max-w-6xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
            Previous Opportunity Scans
          </h1>
          <p className="text-sm leading-[22px] text-[#475569]">
            Search and filter your past {isDemoSource ? 'demo ' : ''}checks by category or risk level.
          </p>
        </header>

        {/* Search and Filter Controls */}
        <section
          aria-label="Search and filter scans"
          className="bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
        >
          <div className="md:col-span-6 relative flex items-center">
            <span aria-hidden="true" className="absolute left-3.5 text-[#475569] pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search scan history"
              placeholder="Search by job title, company, or summary..."
              className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-10 pr-3.5 py-2 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
              aria-label="Filter by category"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#101D32] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
            >
              <option value="all">All Scan Types</option>
              <option value="job_offer">Job Offer</option>
              <option value="investment">Investment Offer</option>
              <option value="message_url">Message &amp; Website URL</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as RiskFilter)}
              aria-label="Filter by risk level"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#101D32] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Safe</option>
              <option value="caution">Suspicious</option>
              <option value="high">High Risk</option>
            </select>
          </div>
        </section>

        {/* Scan History Table or Empty State */}
        {isLoading ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-12 rounded-lg bg-[#F1F5F9] animate-pulse" />
            ))}
          </div>
        ) : filteredScans.length > 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 text-[#475569] text-xs font-semibold">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-[#475569] text-xs font-semibold">
                      Scan Type
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-[#475569] text-xs font-semibold">
                      Risk Level
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-[#475569] text-xs font-semibold">
                      Result
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-right text-[#475569] text-xs font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredScans.map((scan) => (
                    <tr key={scan.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-[#475569] tabular-nums">
                        {formatShortDate(scan.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#101D32]">
                        <div className="flex flex-col">
                          <span className="font-medium">{formatCategoryLabel(scan.category)}</span>
                          <span className="text-xs text-[#475569]">
                            {formatInputModeLabel(scan.inputMode)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <RiskBadge level={scan.riskLevel} />
                      </td>
                      <td className="px-6 py-4 text-sm text-[#101D32]">
                        {scan.submittedExcerpt}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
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
              <SearchX className="w-6 h-6" />
            </span>
            <div className="max-w-md flex flex-col gap-1">
              <h2 className="text-base font-semibold text-[#101D32]">No matching scans found</h2>
              <p className="text-sm text-[#475569]">
                Try clearing your search or selecting a different category or risk filter.
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#101D32] hover:bg-[#F1F5F9] text-sm font-semibold cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
