import { Menu, ScanSearch, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, startDemoSession } = useAuth();
  const navigate = useNavigate();

  const handlePrimaryAction = () => {
    if (!isAuthenticated) {
      startDemoSession();
    }
    navigate('/checker');
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <BrandLogo to="/home" />

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-semibold text-[#475569] hover:text-[#101D32] transition-colors whitespace-nowrap"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-semibold text-[#475569] hover:text-[#101D32] transition-colors whitespace-nowrap"
          >
            How It Works
          </a>
          <a
            href="#trust-safety"
            className="text-sm font-semibold text-[#475569] hover:text-[#101D32] transition-colors whitespace-nowrap"
          >
            Trust &amp; Safety
          </a>
          <a
            href="#emergency-helpline"
            className="text-sm font-semibold text-[#B91A24] hover:text-[#991B1B] transition-colors whitespace-nowrap"
          >
            Emergency Helpline
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            to="/login"
            className="text-sm font-semibold text-[#101D32] hover:text-[#2563EB] px-3 py-2 rounded transition-colors whitespace-nowrap"
          >
            Sign In
          </Link>
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <ScanSearch className="h-4 w-4 shrink-0" />
            <span>Check an Opportunity</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white text-[#475569] border border-[#E2E8F0] hover:bg-[#F1F5F9]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-6 py-4">
          <div className="flex flex-col gap-4">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-[#475569] hover:text-[#101D32] py-1"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-[#475569] hover:text-[#101D32] py-1"
            >
              How It Works
            </a>
            <a
              href="#trust-safety"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-[#475569] hover:text-[#101D32] py-1"
            >
              Trust &amp; Safety
            </a>
            <a
              href="#emergency-helpline"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-[#B91A24] hover:text-[#991B1B] py-1"
            >
              Emergency Helpline
            </a>
            <div className="pt-2 border-t border-[#E2E8F0] flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#101D32] text-sm font-semibold"
              >
                Sign In
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handlePrimaryAction();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold cursor-pointer"
              >
                <ScanSearch className="w-4 h-4" />
                <span>Check an Opportunity</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
