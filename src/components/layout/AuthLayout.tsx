import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  footerNote?: string;
  children: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  footerNote = 'Protected by THINKTWICE privacy standards. Your credentials are never shared.',
  children,
}: AuthLayoutProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between px-4 py-8">
      <header className="max-w-md w-full mx-auto flex items-center justify-between">
        <BrandLogo to="/home" />
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9] text-sm font-semibold text-[#475569] hover:text-[#101D32] transition-colors whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </header>

      <main className="max-w-md w-full mx-auto my-8">
        <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h1 className="font-display text-2xl leading-[32px] tracking-[-0.15px] text-[#101D32]">
              {title}
            </h1>
            <p className="text-sm leading-[22px] text-[#475569]">{subtitle}</p>
          </header>
          {children}
        </article>
      </main>

      <footer className="max-w-md w-full mx-auto text-center">
        <p className="text-xs font-semibold text-[#475569]">{footerNote}</p>
      </footer>
    </div>
  );
}
