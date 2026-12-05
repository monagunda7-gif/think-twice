export type AccountRole = 'student' | 'job_seeker' | 'investor';

export type ScanCategory = 'job_offer' | 'investment' | 'message_url';

export type ScanInputMode = 'image' | 'file' | 'email' | 'link' | 'sms';

export type RiskLevel = 'low' | 'caution' | 'high';

export type DataSource = 'api' | 'demo';

export interface User {
  id: string;
  fullName: string;
  email: string;
  accountRole: AccountRole;
  isDemoSession?: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  accountRole: AccountRole;
  password: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: 'bearer';
  user: User;
}

export interface RedFlagItem {
  id: string;
  title: string;
  explanation: string;
  severity: RiskLevel;
}

export interface ScanCheckInput {
  category: ScanCategory;
  inputMode?: ScanInputMode;
  subject: string;
  contactOrDomain: string;
  offeredTerms?: string;
  suspiciousUrl?: string;
  senderEmail?: string;
  emailSubject?: string;
  messageChannel?: string;
  attachmentName?: string;
  attachmentFile?: File;
  content: string;
}

export interface ScanResult {
  id: string;
  createdAt: string;
  category: ScanCategory;
  inputMode?: ScanInputMode;
  attachmentName?: string;
  subject: string;
  contactOrDomain: string;
  offeredTerms?: string;
  suspiciousUrl?: string;
  submittedExcerpt: string;
  riskScore: number;
  riskLevel: RiskLevel;
  verdictTitle: string;
  summary: string;
  redFlags: RedFlagItem[];
  recommendations: string[];
  isDemoData: boolean;
}

export interface DashboardSummary {
  totalScans: number;
  highRiskFlagged: number;
  cautionFlagged: number;
  reportsSubmitted: number;
  dataSource: DataSource;
}

export interface CommunityAlert {
  id: string;
  category: ScanCategory;
  title: string;
  pattern: string;
  reportedCount: number;
  updatedAt: string;
  riskLevel: RiskLevel;
}

export type ExposureImpact = 'none' | 'personal_info' | 'financial_loss';

export interface ScamReportInput {
  category: ScanCategory;
  entityName: string;
  contactChannel: string;
  suspiciousUrl?: string;
  impact: ExposureImpact;
  description: string;
  consentToShare: boolean;
}

export interface ScamReportResponse {
  referenceId: string;
  submittedAt: string;
  status: 'received' | 'queued_demo';
  dataSource: DataSource;
  report: ScamReportInput;
}

export interface ServiceResult<T> {
  data: T;
  dataSource: DataSource;
  notice?: string;
}
