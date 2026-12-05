import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import type { ReactNode } from 'react';

type AlertTone = 'info' | 'safe' | 'warning' | 'danger';

interface AlertBannerProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

const toneStyles: Record<
  AlertTone,
  { wrapper: string; iconClass: string; Icon: typeof Info }
> = {
  info: {
    wrapper: 'bg-[#EEF0FF] border-[#2563EB]/20 text-[#002A78]',
    iconClass: 'text-[#2563EB]',
    Icon: Info,
  },
  safe: {
    wrapper: 'bg-[#ECFDF5] border-[#10B981]/25 text-[#005236]',
    iconClass: 'text-[#10B981]',
    Icon: CheckCircle2,
  },
  warning: {
    wrapper: 'bg-[#FFFBEB] border-[#F59E0B]/30 text-[#855300]',
    iconClass: 'text-[#D97706]',
    Icon: AlertTriangle,
  },
  danger: {
    wrapper: 'bg-[#FEF2F2] border-[#EF4444]/25 text-[#B91A24]',
    iconClass: 'text-[#EF4444]',
    Icon: ShieldAlert,
  },
};

export function AlertBanner({
  tone = 'info',
  title,
  children,
  action,
  className = '',
}: AlertBannerProps) {
  const { wrapper, iconClass, Icon } = toneStyles[tone];

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${wrapper} ${className}`}
      role="status"
    >
      <div className="flex items-start gap-3">
        <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconClass}`} strokeWidth={1.85} />
        <div className="space-y-0.5 leading-relaxed">
          {title && <p className="font-semibold">{title}</p>}
          <div className="text-[13px] opacity-95">{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
