import { ArrowLeft, Building2, CheckCircle2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { Button } from '../components/ui/Button';
import { EmergencyHelplineSection } from '../components/ui/EmergencyHelplineSection';
import { isBackendConfigured } from '../services/apiClient';
import { reportService } from '../services/reportService';
import type { ScanCategory, ScamReportResponse } from '../types';

interface PrefillState {
  prefill?: {
    entityName?: string;
  };
}

interface ReportErrors {
  entityName?: string;
  description?: string;
}

export function ReportScamPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefill = (location.state as PrefillState | null)?.prefill;

  const [category, setCategory] = useState<ScanCategory>('job_offer');
  const [entityName, setEntityName] = useState(prefill?.entityName ?? '');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<ReportErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ScamReportResponse | null>(null);

  const validate = (): boolean => {
    const nextErrors: ReportErrors = {};
    if (!entityName.trim() || entityName.trim().length < 3) {
      nextErrors.entityName = 'Please enter the website URL or company name (at least 3 characters).';
    }
    if (!description.trim() || description.trim().length < 20) {
      nextErrors.description = 'Please describe what happened (at least 20 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await reportService.submitScamReport({
        category,
        entityName: entityName.trim(),
        contactChannel: entityName.trim(),
        suspiciousUrl: entityName.trim().includes('.') ? entityName.trim() : undefined,
        impact: 'none',
        description: description.trim(),
        consentToShare: true,
      });
      setSubmitted(response.data);
      setEntityName('');
      setDescription('');
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  const backendReady = isBackendConfigured();

  return (
    <AppShell title="Report a Scam">
      <div className="max-w-3xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
            Report a Suspicious Offer or Website
          </h1>
          <p className="text-sm leading-[22px] text-[#475569] max-w-prose">
            Help protect other students and job seekers by sharing details about a fake job listing, phishing domain, or fraudulent investment scheme.
          </p>
        </header>

        <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            {/* Report Type Selector */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-sm font-semibold text-[#101D32]">
                What are you reporting?
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ScanCategory)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
              >
                <option value="job_offer">Suspicious Job Offer / Fake Recruiter</option>
                <option value="message_url">Suspicious Website, URL, Email, or SMS Message</option>
                <option value="investment">Fraudulent Investment / Crypto Pitch</option>
              </select>
            </label>

            {/* Website or Company Name Field */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-sm font-semibold text-[#101D32]">
                Website URL or Company Name
              </span>
              <div className="relative flex items-center">
                <span aria-hidden="true" className="absolute left-3.5 text-[#475569] pointer-events-none">
                  <Building2 className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={entityName}
                  onChange={(e) => {
                    setEntityName(e.target.value);
                    if (errors.entityName) setErrors((prev) => ({ ...prev, entityName: undefined }));
                  }}
                  placeholder="e.g. apex-careers-portal.example or Apex Global"
                  aria-invalid={Boolean(errors.entityName)}
                  className={`w-full rounded-lg border bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                    errors.entityName
                      ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                      : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                  }`}
                />
              </div>
              {errors.entityName ? (
                <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                  {errors.entityName}
                </span>
              ) : (
                <span className="text-xs font-semibold text-[#475569]">
                  Include the exact domain or organization name used by the sender.
                </span>
              )}
            </label>

            {/* Report Description Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="report-description" className="text-sm font-semibold text-[#101D32]">
                Report Description
              </label>
              <textarea
                id="report-description"
                rows={6}
                required
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                }}
                placeholder="Describe what happened: how they contacted you, what they asked for (money, gift cards, bank details), and any red flags you noticed..."
                aria-invalid={Boolean(errors.description)}
                className={`w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                  errors.description
                    ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                    : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                }`}
              />
              {errors.description ? (
                <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                  {errors.description}
                </span>
              ) : (
                <span className="text-xs font-semibold text-[#475569]">
                  Please omit your own personal banking or government ID numbers.
                </span>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/dashboard'))}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#101D32] hover:bg-[#F1F5F9] transition-colors text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  leftIcon={<Send className="w-4 h-4" />}
                >
                  Submit Report
                </Button>
              </div>
              <span className="text-xs font-semibold text-[#475569]">
                {backendReady
                  ? 'Connected to FastAPI reporting endpoint'
                  : 'Demo preview — submissions are not sent to a live server'}
              </span>
            </div>
          </form>

          {/* Confirmation State */}
          {submitted && (
            <div
              role="status"
              className="p-4 rounded-xl bg-[#ECFDF5] text-[#005236] border border-[#E2E8F0] flex items-start gap-4"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="text-base font-semibold">
                  Report recorded ({submitted.dataSource === 'demo' ? 'Demo Preview' : 'Submitted'})
                </span>
                <span className="text-sm leading-[22px]">
                  Thank you for helping keep students and job seekers safe. Reference ID:{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {submitted.referenceId}
                  </span>
                </span>
              </div>
            </div>
          )}
        </article>

        {/* Official Emergency Government Helplines */}
        <EmergencyHelplineSection />
      </div>
    </AppShell>
  );
}
