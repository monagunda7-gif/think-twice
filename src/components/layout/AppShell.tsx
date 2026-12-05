import {
  ArrowLeft,
  Flag,
  History,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  ScanSearch,
  X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';

interface AppShellProps {
  title: string;
  showDemoBadge?: boolean;
  backLink?: { to: string; label: string };
  headerAction?: ReactNode;
  children: ReactNode;
}

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/checker', label: 'Scam Checker', icon: ScanSearch },
  { to: '/history', label: 'Scan History', icon: History },
  { to: '/report', label: 'Report a Scam', icon: Flag },
  { to: '/home', label: 'Overview', icon: Home },
];

function getInitials(name?: string): string {
  if (!name || name.trim().toLowerCase() === 'guest') return 'G';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AppShell({
  title,
  showDemoBadge = false,
  backLink,
  headerAction,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, isDemoSession, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(backLink?.to ?? (title === 'Dashboard' ? '/home' : '/dashboard'));
    }
  };

  const displayName = user?.fullName || 'Guest';
  const accountLabel = isDemoSession ? 'Guest Demo Account' : user?.email || 'Verified Account';
  const initials = getInitials(displayName);

  const SidebarInner = (
    <div className="flex flex-col h-full justify-between bg-white border-r border-[#E2E8F0]">
      <div className="p-6 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <BrandLogo to="/home" />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded text-[#475569] hover:bg-[#F1F5F9]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EEF0FF] text-[#002A78]'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#101D32]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-6 border-t border-[#E2E8F0] flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-full bg-[#EEF0FF] text-[#002A78] inline-flex items-center justify-center text-sm font-semibold shrink-0">
            {initials}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#101D32] truncate">{displayName}</p>
            <p className="text-xs font-semibold text-[#475569] truncate">{accountLabel}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#101D32] cursor-pointer text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 sticky top-0 h-screen">
        {SidebarInner}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#101D32]/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-full h-full">
            {SidebarInner}
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b border-[#E2E8F0] px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleGoBack}
              aria-label={backLink?.label ?? 'Go back one step'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9] text-sm font-semibold text-[#475569] hover:text-[#101D32] transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{backLink?.label ?? 'Back'}</span>
            </button>

            <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-[#E2E8F0] shrink-0" />

            <span className="text-base font-semibold text-[#101D32] whitespace-nowrap truncate">
              {title}
            </span>

            {showDemoBadge && (
              <span
                role="status"
                className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#002A78] text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Demo Data
              </span>
            )}
          </div>

          {headerAction ?? (
            <Link
              to="/checker"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 text-sm font-semibold"
            >
              <ScanSearch className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Check an Opportunity</span>
              <span className="sm:hidden">New Scan</span>
            </Link>
          )}
        </header>

        <main className="flex-1 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
