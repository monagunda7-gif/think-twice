import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ClipboardPaste,
  FileText,
  Globe,
  Lock,
  Radar,
  ScanSearch,
  Shield,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicHeader } from '../components/layout/PublicHeader';
import { EmergencyHelplineSection } from '../components/ui/EmergencyHelplineSection';
import { RiskBadge } from '../components/ui/RiskBadge';
import { useAuth } from '../context/AuthContext';

export function LandingPage() {
  const { isAuthenticated, startDemoSession } = useAuth();
  const navigate = useNavigate();

  const handleOpenChecker = () => {
    if (!isAuthenticated) startDemoSession();
    navigate('/checker');
  };

  const handleOpenDashboard = () => {
    if (!isAuthenticated) startDemoSession();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#101D32]">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-[#EEF0FF] text-[#002A78]">
                <Shield className="w-4 h-4" />
                <span className="text-xs font-semibold tracking-[0.2px]">
                  AI-Powered Scam Detection
                </span>
              </div>

              <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[44px] md:leading-[52px] md:tracking-[-0.5px] text-[#101D32] text-balance">
                Spot the Scam. Protect Your Future.
              </h1>

              <p className="text-base leading-[24px] text-[#475569] max-w-prose">
                THINKTWICE helps students, job seekers, and everyday users verify suspicious job offers and investment opportunities before sharing personal information, bank details, or money.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleOpenChecker}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors whitespace-nowrap text-sm font-semibold cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Get Started</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenDashboard}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#101D32] border border-[#CBD5E1] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors whitespace-nowrap text-sm font-semibold cursor-pointer"
                >
                  <span>Open Demo Dashboard</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-[#475569]">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-sm">Private by default</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span className="text-sm">Plain-language risk reports</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-sm">Built for non-technical users</span>
                </div>
              </div>
            </div>

            {/* Sample Scan Preview Card */}
            <div className="lg:col-span-5">
              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <header className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-8 h-8 rounded bg-[#FEF2F2] text-[#B91A24] inline-flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-[#101D32]">
                        Sample Scan Preview
                      </h2>
                      <p className="text-xs font-semibold text-[#475569]">
                        Demo Data — Job Offer
                      </p>
                    </div>
                  </div>
                  <RiskBadge level="high" />
                </header>

                <div className="flex items-baseline justify-between bg-[#F1F5F9] rounded-xl p-4">
                  <div>
                    <span className="text-xs font-semibold text-[#475569] block">
                      Risk Score
                    </span>
                    <span className="font-mono text-[28px] leading-[34px] font-semibold text-[#B91A24] tabular-nums">
                      86 / 100
                    </span>
                  </div>
                  <span className="text-sm text-[#475569]">3 red flags found</span>
                </div>

                <ul className="flex flex-col gap-2">
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#B91A24] shrink-0 mt-1" />
                    <span className="text-sm text-[#101D32]">
                      Asks for a $250 upfront deposit for home-office equipment.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#B91A24] shrink-0 mt-1" />
                    <span className="text-sm text-[#101D32]">
                      Recruiter moved conversation to an unverified messaging app.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#855300] shrink-0 mt-1" />
                    <span className="text-sm text-[#101D32]">
                      Domain registered 4 days ago, mimicking a known employer.
                    </span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#475569]">
                    Recommended: Do not send payment
                  </span>
                  <Link
                    to="/results/demo-scan-101"
                    className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    View Sample
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-12">
          <div className="max-w-2xl mb-8 flex flex-col gap-2">
            <h2 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
              Protection built for real-world decisions
            </h2>
            <p className="text-base leading-[24px] text-[#475569]">
              Clear, jargon-free checks designed to catch common job and financial scams before you commit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
              <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </span>
              <h3 className="text-base font-semibold text-[#101D32]">Fake Job Screening</h3>
              <p className="text-sm leading-[22px] text-[#475569]">
                Spots advance-fee equipment scams, fake check schemes, and suspicious recruiter outreach.
              </p>
            </article>

            <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
              <span className="w-10 h-10 rounded-xl bg-[#FFFBEB] text-[#855300] inline-flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </span>
              <h3 className="text-base font-semibold text-[#101D32]">Investment Fraud Checks</h3>
              <p className="text-sm leading-[22px] text-[#475569]">
                Flags guaranteed-return promises, pressure tactics, and unregistered trading platforms.
              </p>
            </article>

            <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
              <span className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#005236] inline-flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </span>
              <h3 className="text-base font-semibold text-[#101D32]">Link &amp; Domain Verification</h3>
              <p className="text-sm leading-[22px] text-[#475569]">
                Highlights lookalike URLs and mismatched company domains before you click or sign in.
              </p>
            </article>

            <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-2 h-full">
              <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </span>
              <h3 className="text-base font-semibold text-[#101D32]">Actionable Next Steps</h3>
              <p className="text-sm leading-[22px] text-[#475569]">
                Every scan ends with plain-English safety guidance and a clear risk level indicator.
              </p>
            </article>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="bg-[#F1F5F9] border-y border-[#E2E8F0]">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="max-w-2xl mb-8 flex flex-col gap-2">
              <h2 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
                How it works
              </h2>
              <p className="text-base leading-[24px] text-[#475569]">
                Check an offer in under a minute—no technical background required.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-2 h-full">
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <ClipboardPaste className="w-5 h-5" />
                  <span className="text-xs font-semibold">Step 1</span>
                </div>
                <h3 className="text-xl font-semibold text-[#101D32]">Paste the message or link</h3>
                <p className="text-sm leading-[22px] text-[#475569]">
                  Choose Job Offer or Investment Offer, paste the email or chat text, and add the website URL if you have one.
                </p>
              </article>

              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-2 h-full">
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <Radar className="w-5 h-5" />
                  <span className="text-xs font-semibold">Step 2</span>
                </div>
                <h3 className="text-xl font-semibold text-[#101D32]">Review risk indicators</h3>
                <p className="text-sm leading-[22px] text-[#475569]">
                  See a clear Safe, Suspicious, or High Risk rating alongside the exact phrases or URLs that triggered concern.
                </p>
              </article>

              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-2 h-full">
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-semibold">Step 3</span>
                </div>
                <h3 className="text-xl font-semibold text-[#101D32]">Act safely &amp; report</h3>
                <p className="text-sm leading-[22px] text-[#475569]">
                  Follow tailored safety steps, save the scan to your history, or report confirmed scams to help protect others.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Trust & Safety Section */}
        <section id="trust-safety" className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#ECFDF5] text-[#005236]">
                <Lock className="w-4 h-4" />
                <span className="text-xs font-semibold">Trust &amp; Safety Commitment</span>
              </div>
              <h2 className="font-display text-2xl leading-[32px] tracking-[-0.15px] text-[#101D32]">
                Your privacy comes first—always.
              </h2>
              <p className="text-sm leading-[22px] text-[#475569] max-w-prose">
                THINKTWICE never sells your personal data, never contacts employers on your behalf, and never publishes private offer text. You stay in full control of what you scan and what you choose to report.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
              <button
                type="button"
                onClick={handleOpenChecker}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold transition-colors cursor-pointer"
              >
                <ScanSearch className="w-4 h-4" />
                <span>Check an Opportunity Now</span>
              </button>
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-[#101D32] border border-[#CBD5E1] hover:bg-[#F1F5F9] text-sm font-semibold transition-colors"
              >
                <span>Create a Free Account</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Emergency Government Helplines Section */}
        <section className="max-w-6xl mx-auto px-6 pb-12">
          <EmergencyHelplineSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
            <span className="text-sm text-[#475569]">
              THINKTWICE — Spot the Scam. Protect Your Future.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/login" className="text-sm text-[#475569] hover:text-[#101D32]">
              Login
            </Link>
            <Link to="/register" className="text-sm text-[#475569] hover:text-[#101D32]">
              Register
            </Link>
            <Link to="/checker" className="text-sm text-[#475569] hover:text-[#101D32]">
              Scam Checker
            </Link>
            <Link to="/report" className="text-sm text-[#475569] hover:text-[#101D32]">
              Report a Scam
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
