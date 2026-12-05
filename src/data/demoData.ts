import type {
  CommunityAlert,
  RedFlagItem,
  ScanCategory,
  ScanCheckInput,
  ScanResult,
  User,
} from '../types';

export const DEMO_USER: User = {
  id: 'demo-user-01',
  fullName: 'Guest',
  email: 'guest@example.com',
  accountRole: 'student',
  isDemoSession: true,
};

export interface SamplePreset {
  id: string;
  label: string;
  description: string;
  input: ScanCheckInput;
}

export const SAMPLE_SCAN_PRESETS: SamplePreset[] = [
  {
    id: 'preset-job-fee',
    label: 'Sample Job Offer (Demo)',
    description: 'Remote Data Entry Clerk role requesting a $250 laptop deposit on Telegram.',
    input: {
      category: 'job_offer',
      subject: 'Remote Data Entry Clerk — Apex Careers Portal',
      contactOrDomain: 'Telegram @ApexHireDesk',
      offeredTerms: '$45/hr · No interview needed',
      suspiciousUrl: 'https://apex-careers-portal.example/onboarding',
      content:
        'Congratulations! You have been selected for our Remote Data Entry Clerk role paying $45/hr. No interview needed. Please message our hiring manager on Telegram and send a $250 refundable deposit for your company laptop setup.',
    },
  },
  {
    id: 'preset-crypto-return',
    label: 'Sample Investment Offer (Demo)',
    description: 'Campus Crypto Yield Group promising guaranteed weekly returns.',
    input: {
      category: 'investment',
      subject: 'Campus Crypto Yield Group',
      contactOrDomain: 'support@campus-yield-vault.example',
      offeredTerms: 'Guaranteed weekly returns · USDT deposit',
      suspiciousUrl: 'https://campus-yield-vault.example/vip',
      content:
        'Join our private Campus Crypto Yield Group and earn guaranteed 18% weekly returns with zero risk. Minimum deposit is $500 USDT. Withdrawals require a 15% clearance fee paid upfront.',
    },
  },
];

export const DEMO_SCAN_HISTORY: ScanResult[] = [
  {
    id: 'demo-scan-101',
    createdAt: '2026-12-04T14:22:00Z',
    category: 'job_offer',
    subject: 'Remote Data Entry Clerk — Apex Careers Portal',
    contactOrDomain: 'apex-careers-portal.example',
    offeredTerms: '$45/hr · No interview needed',
    suspiciousUrl: 'https://apex-careers-portal.example/onboarding',
    submittedExcerpt: 'Remote Data Entry Clerk — upfront equipment fee (Demo)',
    riskScore: 86,
    riskLevel: 'high',
    verdictTitle: 'Remote Data Entry Clerk — Apex Careers Portal',
    summary:
      'This offer shows multiple strong indicators of an advance-fee employment scam. Legitimate employers do not require upfront payments for equipment or onboarding via messaging apps.',
    redFlags: [
      {
        id: 'rf-1',
        title: 'Upfront equipment deposit requested',
        explanation: 'Asks for a $250 refundable deposit before sending a company laptop.',
        severity: 'high',
      },
      {
        id: 'rf-2',
        title: 'Off-platform messaging',
        explanation: 'Directs candidates to Telegram instead of a verified company email.',
        severity: 'high',
      },
      {
        id: 'rf-3',
        title: 'Unusually high pay with no interview',
        explanation: 'Promises $45/hr for entry-level data entry without a live interview.',
        severity: 'caution',
      },
      {
        id: 'rf-4',
        title: 'Lookalike onboarding link',
        explanation: 'Domain does not match the official employer’s corporate website.',
        severity: 'caution',
      },
    ],
    recommendations: [
      'Do not send money or deposit checks — Never pay for training, software, or equipment upfront—even if promised reimbursement.',
      'Protect your personal & bank details — Do not share your SSN, driver’s license, or bank routing numbers with this contact.',
      'Verify directly with the company — Look up the official company careers page independently to confirm if the role exists.',
      'Report the scam to warn others — Submit the website or recruiter details on our Report a Scam page.',
    ],
    isDemoData: true,
  },
  {
    id: 'demo-scan-102',
    createdAt: '2026-12-02T19:05:00Z',
    category: 'investment',
    subject: 'Campus Crypto Yield Group',
    contactOrDomain: 'campus-yield.example',
    offeredTerms: 'Guaranteed weekly returns',
    suspiciousUrl: 'https://campus-yield.example/join',
    submittedExcerpt: 'Campus Crypto Yield Group — guaranteed weekly returns (Demo)',
    riskScore: 58,
    riskLevel: 'caution',
    verdictTitle: 'Campus Crypto Yield Group — Guaranteed Return Warning',
    summary:
      'This investment pitch promises guaranteed weekly profits and pressures members to deposit quickly. Regulated investments never guarantee fixed high returns.',
    redFlags: [
      {
        id: 'rf-5',
        title: 'Promises guaranteed weekly returns',
        explanation: 'Fixed weekly profits with zero risk are a classic indicator of investment fraud.',
        severity: 'high',
      },
      {
        id: 'rf-6',
        title: 'Unregistered group solicitation',
        explanation: 'Promoted through chat channels without verifiable regulatory disclosures.',
        severity: 'caution',
      },
    ],
    recommendations: [
      'Do not transfer funds or cryptocurrency to private wallet addresses.',
      'Check whether the firm is registered with your financial regulator before investing.',
    ],
    isDemoData: true,
  },
  {
    id: 'demo-scan-103',
    createdAt: '2026-11-29T16:15:00Z',
    category: 'job_offer',
    subject: 'Northstar Analytics Summer Intern',
    contactOrDomain: 'careers@northstaranalytics.com',
    offeredTerms: '$32/hr · Panel video interview',
    suspiciousUrl: 'https://northstaranalytics.com/careers',
    submittedExcerpt: 'Northstar Analytics Summer Intern — verified domain (Demo)',
    riskScore: 14,
    riskLevel: 'low',
    verdictTitle: 'Northstar Analytics Summer Intern — Verified Domain',
    summary:
      'No advance-fee demands or off-platform messaging indicators detected. The outreach originates from a matching corporate domain and follows a standard interview process.',
    redFlags: [
      {
        id: 'rf-7',
        title: 'Standard corporate domain check',
        explanation: 'Email domain matches the official company careers page.',
        severity: 'low',
      },
    ],
    recommendations: [
      'Proceed with scheduled interviews and confirm offer letters through the official company portal.',
    ],
    isDemoData: true,
  },
  {
    id: 'demo-scan-104',
    createdAt: '2026-11-25T11:20:00Z',
    category: 'investment',
    subject: 'VIP Forex Signals',
    contactOrDomain: 'vip@forex-unlock-desk.example',
    offeredTerms: 'Withdrawal fee demanded',
    suspiciousUrl: 'https://forex-unlock-desk.example',
    submittedExcerpt: 'VIP Forex Signals — withdrawal fee demanded (Demo)',
    riskScore: 91,
    riskLevel: 'high',
    verdictTitle: 'VIP Forex Signals — Advance-Fee Withdrawal Trap',
    summary:
      'Requests an upfront tax or unlock fee before users can withdraw profits. Legitimate trading platforms deduct applicable fees rather than asking for new deposits.',
    redFlags: [
      {
        id: 'rf-8',
        title: 'Demands upfront fee to release withdrawals',
        explanation: 'Asking for additional deposits to unlock existing balances is a common fraud pattern.',
        severity: 'high',
      },
    ],
    recommendations: [
      'Do not pay any unlock, tax, or verification fees to withdraw funds.',
      'Report the platform URL and contact handle using Report a Scam.',
    ],
    isDemoData: true,
  },
  {
    id: 'demo-scan-105',
    createdAt: '2026-11-19T09:50:00Z',
    category: 'job_offer',
    subject: 'Part-Time Package Inspector',
    contactOrDomain: 'hr-shipping-jobs@gmail.com',
    offeredTerms: 'Work from home · Reshipping packages',
    submittedExcerpt: 'Part-Time Package Inspector — unverified sender (Demo)',
    riskScore: 62,
    riskLevel: 'caution',
    verdictTitle: 'Part-Time Package Inspector — Reshipping Red Flags',
    summary:
      'Unverified Gmail recruiter offering pay to receive and forward packages from home—a common parcel-mule pattern.',
    redFlags: [
      {
        id: 'rf-9',
        title: 'Uses a free webmail address',
        explanation: 'Legitimate logistics firms recruit using official corporate domains.',
        severity: 'caution',
      },
      {
        id: 'rf-10',
        title: 'Home reshipping duties',
        explanation: 'Receiving and forwarding merchandise from a personal address carries fraud risk.',
        severity: 'high',
      },
    ],
    recommendations: [
      'Avoid accepting roles that ask you to receive and reship packages from home.',
      'Verify the company independently through official contact channels.',
    ],
    isDemoData: true,
  },
];

export const DEMO_COMMUNITY_ALERTS: CommunityAlert[] = [
  {
    id: 'alert-1',
    category: 'job_offer',
    title: 'Fake Remote Equipment Check Scams Targeting Fall Graduates',
    pattern: 'Interview via Telegram followed by a $250 deposit for home-office gear.',
    reportedCount: 42,
    updatedAt: '2026-12-04',
    riskLevel: 'high',
  },
  {
    id: 'alert-2',
    category: 'investment',
    title: 'Campus Crypto Yield Groups Promising Weekly Payouts',
    pattern: 'Requires an upfront clearance fee before withdrawals are released.',
    reportedCount: 31,
    updatedAt: '2026-12-03',
    riskLevel: 'high',
  },
];

export function buildDemoScanEvaluation(input: ScanCheckInput): ScanResult {
  const combined = `${input.subject} ${input.contactOrDomain} ${input.senderEmail ?? ''} ${input.emailSubject ?? ''} ${input.offeredTerms ?? ''} ${input.suspiciousUrl ?? ''} ${input.content}`.toLowerCase();
  const redFlags: RedFlagItem[] = [];
  let score = 14;

  const addFlag = (title: string, explanation: string, severity: 'high' | 'caution' | 'low', points: number) => {
    score += points;
    redFlags.push({
      id: `demo-flag-${redFlags.length + 1}`,
      title,
      explanation,
      severity,
    });
  };

  if (/(gift card|zelle|venmo|cashapp|crypto|usdt|bitcoin|wire transfer|upfront|shipping fee|training fee|deposit)/.test(combined)) {
    addFlag(
      'Upfront payment or deposit requested',
      'Asks for an advance deposit, gift card, or irreversible transfer before onboarding or withdrawing.',
      'high',
      34
    );
  }

  if (/(guaranteed|risk-free|risk free|100% profit|weekly return|daily profit|passive income)/.test(combined)) {
    addFlag(
      'Promises guaranteed financial returns',
      'Fixed high returns with zero risk are a primary indicator of investment fraud.',
      'high',
      32
    );
  }

  if (/(telegram|whatsapp|signal|no interview|without interview|text-only|text only|sms)/.test(combined)) {
    addFlag(
      'Off-platform messaging or skipped interview',
      'Moves candidates to encrypted messaging apps or skips standard live interviews.',
      'caution',
      22
    );
  }

  const emailTarget = `${input.senderEmail ?? ''} ${input.contactOrDomain}`.toLowerCase();
  if (/(@gmail\.com|@yahoo\.com|@outlook\.com|@hotmail\.com|@proton\.me)/.test(emailTarget)) {
    addFlag(
      'Unverified personal email sender',
      'Uses a generic webmail address instead of an official corporate domain.',
      'caution',
      18
    );
  }

  if (
    input.suspiciousUrl &&
    /(bit\.ly|tinyurl|t\.co|onboarding-portal|\.example|verify-login|claim-|-careers-portal)/.test(
      input.suspiciousUrl.toLowerCase()
    )
  ) {
    addFlag(
      'Shortened or lookalike URL pattern',
      'The submitted link hides its true destination or mimics an official brand portal.',
      'caution',
      24
    );
  }

  if (/(urgent|immediately|24 hours|12 hours|today only|verify now|suspended|expire)/.test(combined)) {
    addFlag(
      'Artificial urgency or account pressure',
      'Uses tight deadlines to rush decisions before you can verify the sender independently.',
      'caution',
      16
    );
  }

  if (input.inputMode === 'image' || (input.inputMode === 'file' && redFlags.length === 0)) {
    addFlag(
      'Attachment queued for backend OCR / document inspection',
      'Full text extraction from screenshots, PDFs, or DOCX files runs on the FastAPI backend once connected.',
      'low',
      0
    );
  }

  const clampedScore = Math.min(96, Math.max(12, score));
  const riskLevel = clampedScore >= 70 ? 'high' : clampedScore >= 30 ? 'caution' : 'low';

  if (redFlags.length === 0) {
    redFlags.push({
      id: 'demo-flag-clean',
      title: 'No common keyword red flags found in demo preview',
      explanation: 'Always confirm the sender domain and official company listing independently.',
      severity: 'low',
    });
  }

  return {
    id: `demo-scan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    category: input.category,
    inputMode: input.inputMode,
    attachmentName: input.attachmentName,
    subject: input.subject.trim() || 'Submitted Opportunity',
    contactOrDomain: input.contactOrDomain.trim() || input.senderEmail?.trim() || 'Submitted Input',
    offeredTerms: input.offeredTerms?.trim() || undefined,
    suspiciousUrl: input.suspiciousUrl?.trim() || undefined,
    submittedExcerpt: `${input.subject.trim() || 'Submitted Offer'} — Demo Check`,
    riskScore: clampedScore,
    riskLevel,
    verdictTitle: input.subject.trim() || 'Opportunity Check (Demo Preview)',
    summary:
      riskLevel === 'high'
        ? 'This submission triggers strong scam indicators in our demo pattern check. Do not send upfront payments or sensitive personal details.'
        : riskLevel === 'caution'
        ? 'This submission includes details that require extra verification before you reply or click any links.'
        : 'No common advance-fee or guaranteed-return phrases appeared in this demo check. Continue verifying independently.',
    redFlags,
    recommendations: [
      'Do not send money, gift cards, or cryptocurrency upfront.',
      'Protect your SSN, driver’s license, and bank account details until verified.',
      'Verify directly with the company via their official website.',
      'Report suspicious offers to help warn other students and job seekers.',
    ],
    isDemoData: true,
  };
}

export function formatCategoryLabel(category: ScanCategory): string {
  switch (category) {
    case 'job_offer':
      return 'Job Offer';
    case 'investment':
      return 'Investment Offer';
    case 'message_url':
      return 'Message & URL';
  }
}

export function formatInputModeLabel(mode?: string): string {
  switch (mode) {
    case 'image':
      return 'Image Screenshot';
    case 'file':
      return 'File Upload';
    case 'email':
      return 'Email Check';
    case 'link':
      return 'Link / URL Check';
    case 'sms':
      return 'SMS / Message Check';
    default:
      return 'Text Check';
  }
}
