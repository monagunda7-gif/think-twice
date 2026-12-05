import {
  AlertOctagon,
  ExternalLink,
  Globe,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';

type RegionKey = 'india' | 'us' | 'global';

interface HelplineEntry {
  id: string;
  agency: string;
  scope: string;
  phoneDisplay?: string;
  phoneHref?: string;
  portalLabel: string;
  portalUrl: string;
  hours: string;
}

const REGION_LABELS: Record<RegionKey, string> = {
  india: 'India (1930 / CyberCrime)',
  us: 'United States (FTC / IC3)',
  global: 'UK, Canada & Australia',
};

const HELPLINES_BY_REGION: Record<RegionKey, HelplineEntry[]> = {
  india: [
    {
      id: 'in-1930',
      agency: 'National Cyber Crime Helpline',
      scope: 'Immediate freeze for UPI, bank transfer, job fee & investment fraud',
      phoneDisplay: '1930',
      phoneHref: 'tel:1930',
      portalLabel: 'cybercrime.gov.in',
      portalUrl: 'https://cybercrime.gov.in',
      hours: '24/7 Toll-Free',
    },
    {
      id: 'in-chakshu',
      agency: 'Sanchar Saathi — Chakshu (DoT)',
      scope: 'Report fraud SMS, WhatsApp messages, fake job links & impersonation calls',
      portalLabel: 'sancharsaathi.gov.in',
      portalUrl: 'https://sancharsaathi.gov.in',
      hours: 'Online 24/7',
    },
    {
      id: 'in-sebi',
      agency: 'SEBI SCORES Investor Helpline',
      scope: 'Report unregistered trading apps, Telegram tip groups & investment scams',
      phoneDisplay: '1800 266 7575',
      phoneHref: 'tel:18002667575',
      portalLabel: 'scores.sebi.gov.in',
      portalUrl: 'https://scores.sebi.gov.in',
      hours: 'Mon–Fri Helpline / 24/7 Portal',
    },
    {
      id: 'in-112',
      agency: 'Emergency Police Assistance',
      scope: 'Urgent threats, extortion, or in-person safety emergencies',
      phoneDisplay: '112',
      phoneHref: 'tel:112',
      portalLabel: '112.gov.in',
      portalUrl: 'https://112.gov.in',
      hours: '24/7 Emergency',
    },
  ],
  us: [
    {
      id: 'us-ftc',
      agency: 'FTC ReportFraud & Helpline',
      scope: 'Federal reporting for fake job offers, advance-fee & impersonation scams',
      phoneDisplay: '1-877-382-4357',
      phoneHref: 'tel:18773824357',
      portalLabel: 'reportfraud.ftc.gov',
      portalUrl: 'https://reportfraud.ftc.gov',
      hours: 'Federal Portal 24/7',
    },
    {
      id: 'us-ic3',
      agency: 'FBI Internet Crime Complaint Center (IC3)',
      scope: 'Report wire transfers, cryptocurrency fraud, and phishing websites',
      portalLabel: 'ic3.gov',
      portalUrl: 'https://www.ic3.gov',
      hours: 'Online 24/7',
    },
    {
      id: 'us-idtheft',
      agency: 'FTC IdentityTheft.gov',
      scope: 'Step-by-step recovery plan if you shared your SSN, ID, or bank details',
      portalLabel: 'identitytheft.gov',
      portalUrl: 'https://www.identitytheft.gov',
      hours: 'Online 24/7',
    },
    {
      id: 'us-sec',
      agency: 'SEC Investor Complaint Portal',
      scope: 'Report guaranteed-return crypto pitches and unregistered brokers',
      phoneDisplay: '1-800-732-0330',
      phoneHref: 'tel:18007320330',
      portalLabel: 'sec.gov/tcr',
      portalUrl: 'https://www.sec.gov/tcr',
      hours: 'Federal Portal 24/7',
    },
  ],
  global: [
    {
      id: 'uk-actionfraud',
      agency: 'Action Fraud (UK Police)',
      scope: 'Official UK national reporting centre for fraud and cyber crime',
      phoneDisplay: '0300 123 2040',
      phoneHref: 'tel:03001232040',
      portalLabel: 'actionfraud.police.uk',
      portalUrl: 'https://www.actionfraud.police.uk',
      hours: '24/7 Portal',
    },
    {
      id: 'ca-cafc',
      agency: 'Canadian Anti-Fraud Centre (CAFC)',
      scope: 'Report job, phishing, and investment scams across Canada',
      phoneDisplay: '1-888-495-8501',
      phoneHref: 'tel:18884958501',
      portalLabel: 'antifraudcentre.ca',
      portalUrl: 'https://antifraudcentre-centreantifraude.ca',
      hours: 'Mon–Fri / 24/7 Portal',
    },
    {
      id: 'au-scamwatch',
      agency: 'Scamwatch (Australian Government ACCC)',
      scope: 'Report employment, investment, and SMS scams in Australia',
      portalLabel: 'scamwatch.gov.au',
      portalUrl: 'https://www.scamwatch.gov.au',
      hours: 'Online 24/7',
    },
  ],
};

interface EmergencyHelplineSectionProps {
  compact?: boolean;
  id?: string;
}

export function EmergencyHelplineSection({
  compact = false,
  id = 'emergency-helpline',
}: EmergencyHelplineSectionProps) {
  const [region, setRegion] = useState<RegionKey>('india');
  const entries = HELPLINES_BY_REGION[region];

  return (
    <section
      id={id}
      aria-label="Emergency Government Helplines"
      className="bg-white border border-[#FECACA] rounded-2xl p-6 shadow-sm flex flex-col gap-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#FEF2F2] text-[#B91A24] inline-flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </span>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-[#101D32]">
                Emergency Government Helplines
              </h2>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#FEF2F2] text-[#B91A24]">
                Official Resources
              </span>
            </div>
            <p className="text-sm text-[#475569]">
              Already sent money, shared bank/UPI credentials, or submitted ID documents? Contact your bank and an official government cyber helpline immediately.
            </p>
          </div>
        </div>

        {/* Region Tabs */}
        <div
          role="tablist"
          aria-label="Select country or region for official government helplines"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1 self-start"
        >
          {(Object.keys(REGION_LABELS) as RegionKey[]).map((key) => {
            const active = region === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRegion(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101D32] text-white'
                    : 'text-[#475569] hover:text-[#101D32]'
                }`}
              >
                {REGION_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* First-15-Minutes Urgent Steps */}
      {!compact && (
        <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[#B91A24]">
            <AlertOctagon className="w-4 h-4 shrink-0" />
            <span className="text-sm font-semibold">
              Immediate steps if you already paid or shared sensitive info
            </span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed text-[#101D32] pl-4 list-decimal">
            <li>
              <strong>Freeze transfers immediately:</strong> Call your bank or card issuer’s fraud desk before contacting anyone else.
            </li>
            <li>
              <strong>Preserve evidence:</strong> Save screenshots, recruiter emails, transaction IDs, phone numbers, and exact URLs.
            </li>
            <li>
              <strong>File an official report:</strong> Call your national cyber helpline right away—reporting early improves fund recovery.
            </li>
          </ol>
        </div>
      )}

      {/* Government Helpline Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {entries.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-[#101D32]">{item.agency}</h3>
                <span className="text-[11px] font-semibold text-[#475569] whitespace-nowrap">
                  {item.hours}
                </span>
              </div>
              <p className="text-xs leading-[18px] text-[#475569]">{item.scope}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {item.phoneDisplay && item.phoneHref && (
                <a
                  href={item.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B91A24] text-white hover:bg-[#991B1B] text-xs font-mono font-semibold tabular-nums transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call {item.phoneDisplay}</span>
                </a>
              )}
              <a
                href={item.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-[#101D32] hover:border-[#2563EB] hover:text-[#2563EB] text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{item.portalLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
