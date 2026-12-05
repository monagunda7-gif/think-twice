import { DEMO_COMMUNITY_ALERTS } from '../data/demoData';
import type {
  CommunityAlert,
  ScamReportInput,
  ScamReportResponse,
  ServiceResult,
} from '../types';
import { apiRequest, isBackendConfigured } from './apiClient';

const DEMO_REPORTS_KEY = 'thinktwice_demo_reports_v1';

export const reportService = {
  async submitScamReport(input: ScamReportInput): Promise<ServiceResult<ScamReportResponse>> {
    if (isBackendConfigured()) {
      try {
        const response = await apiRequest<ScamReportResponse>('/reports', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        return { data: response, dataSource: 'api' };
      } catch {
        // Fall back to demo confirmation state
      }
    }

    await new Promise((resolve) => window.setTimeout(resolve, 450));

    const demoResponse: ScamReportResponse = {
      referenceId: `TT-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toISOString(),
      status: 'queued_demo',
      dataSource: 'demo',
      report: input,
    };

    try {
      const existingRaw = localStorage.getItem(DEMO_REPORTS_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as ScamReportResponse[]) : [];
      localStorage.setItem(DEMO_REPORTS_KEY, JSON.stringify([demoResponse, ...existing]));
    } catch {
      // Ignore storage failures
    }

    return {
      data: demoResponse,
      dataSource: 'demo',
      notice: 'Saved locally in Demo Mode. Connect FastAPI POST /api/v1/reports to persist reports.',
    };
  },

  async getCommunityAlerts(): Promise<ServiceResult<CommunityAlert[]>> {
    if (isBackendConfigured()) {
      try {
        const alerts = await apiRequest<CommunityAlert[]>('/alerts');
        return { data: alerts, dataSource: 'api' };
      } catch {
        // Fall back to demo community alerts
      }
    }

    return {
      data: DEMO_COMMUNITY_ALERTS,
      dataSource: 'demo',
    };
  },
};
