import { buildDemoScanEvaluation, DEMO_SCAN_HISTORY } from '../data/demoData';
import type {
  DashboardSummary,
  ScanCheckInput,
  ScanResult,
  ServiceResult,
} from '../types';
import { apiRequest, isBackendConfigured } from './apiClient';

const SESSION_SCANS_KEY = 'thinktwice_demo_scans_v1';

function readLocalDemoScans(): ScanResult[] {
  try {
    const raw = localStorage.getItem(SESSION_SCANS_KEY);
    if (!raw) {
      return [...DEMO_SCAN_HISTORY];
    }
    const parsed = JSON.parse(raw) as ScanResult[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEMO_SCAN_HISTORY];
  } catch {
    return [...DEMO_SCAN_HISTORY];
  }
}

function writeLocalDemoScans(scans: ScanResult[]) {
  try {
    localStorage.setItem(SESSION_SCANS_KEY, JSON.stringify(scans));
  } catch {
    // Ignore storage quota errors
  }
}

export const scanService = {
  async analyzeOpportunity(input: ScanCheckInput): Promise<ServiceResult<ScanResult>> {
    if (isBackendConfigured()) {
      try {
        if (input.attachmentFile) {
          const formData = new FormData();
          formData.append('file', input.attachmentFile);
          formData.append('category', input.category);
          formData.append('input_mode', input.inputMode || 'file');
          formData.append('subject', input.subject);
          formData.append('content', input.content);
          if (input.suspiciousUrl) formData.append('suspicious_url', input.suspiciousUrl);

          const result = await apiRequest<ScanResult>('/scans/analyze-upload', {
            method: 'POST',
            body: formData,
          });
          return { data: result, dataSource: 'api' };
        }

        const { attachmentFile: _unused, ...jsonPayload } = input;
        const result = await apiRequest<ScanResult>('/scans/analyze', {
          method: 'POST',
          body: JSON.stringify(jsonPayload),
        });
        return { data: result, dataSource: 'api' };
      } catch {
        // Gracefully fall back to clearly labelled demo evaluation
      }
    }

    // Brief realistic transition delay for UI feedback
    await new Promise((resolve) => window.setTimeout(resolve, 650));

    const demoResult = buildDemoScanEvaluation(input);
    const existing = readLocalDemoScans();
    writeLocalDemoScans([demoResult, ...existing]);

    return {
      data: demoResult,
      dataSource: 'demo',
      notice: 'Generated using client-side Demo Pattern Preview because no FastAPI backend is connected.',
    };
  },

  async getScanHistory(): Promise<ServiceResult<ScanResult[]>> {
    if (isBackendConfigured()) {
      try {
        const scans = await apiRequest<ScanResult[]>('/scans/history');
        return { data: scans, dataSource: 'api' };
      } catch {
        // Fall back to clearly labelled demo history
      }
    }

    await new Promise((resolve) => window.setTimeout(resolve, 260));
    return {
      data: readLocalDemoScans(),
      dataSource: 'demo',
      notice: 'Showing sample scan history (Demo Data) ready to connect to GET /api/v1/scans/history.',
    };
  },

  async getScanById(id: string): Promise<ServiceResult<ScanResult | null>> {
    if (isBackendConfigured() && !id.startsWith('demo-')) {
      try {
        const scan = await apiRequest<ScanResult>(`/scans/${encodeURIComponent(id)}`);
        return { data: scan, dataSource: 'api' };
      } catch {
        // Fall back to local cache
      }
    }

    const scans = readLocalDemoScans();
    const match = scans.find((item) => item.id === id) || null;
    return {
      data: match,
      dataSource: 'demo',
    };
  },

  async deleteScan(id: string): Promise<ServiceResult<ScanResult[]>> {
    if (isBackendConfigured() && !id.startsWith('demo-')) {
      try {
        await apiRequest(`/scans/${encodeURIComponent(id)}`, { method: 'DELETE' });
        const refreshed = await apiRequest<ScanResult[]>('/scans/history');
        return { data: refreshed, dataSource: 'api' };
      } catch {
        // Continue with demo store if backend unreachable
      }
    }

    const remaining = readLocalDemoScans().filter((item) => item.id !== id);
    writeLocalDemoScans(remaining);
    return {
      data: remaining,
      dataSource: 'demo',
    };
  },

  resetDemoHistory(): ScanResult[] {
    const fresh = [...DEMO_SCAN_HISTORY];
    writeLocalDemoScans(fresh);
    return fresh;
  },

  async getDashboardSummary(): Promise<ServiceResult<DashboardSummary>> {
    if (isBackendConfigured()) {
      try {
        const summary = await apiRequest<DashboardSummary>('/dashboard/summary');
        return { data: summary, dataSource: 'api' };
      } catch {
        // Fall back to computed demo stats
      }
    }

    const scans = readLocalDemoScans();
    const highRiskFlagged = scans.filter((s) => s.riskLevel === 'high').length;
    const cautionFlagged = scans.filter((s) => s.riskLevel === 'caution').length;

    return {
      data: {
        totalScans: scans.length,
        highRiskFlagged,
        cautionFlagged,
        reportsSubmitted: 2,
        dataSource: 'demo',
      },
      dataSource: 'demo',
    };
  },
};
