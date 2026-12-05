import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md';
}

const riskConfig: Record<
  RiskLevel,
  {
    label: string;
    containerClass: string;
    Icon: typeof ShieldCheck;
  }
> = {
  low: {
    label: 'Safe',
    containerClass: 'bg-[#ECFDF5] text-[#005236]',
    Icon: ShieldCheck,
  },
  caution: {
    label: 'Suspicious',
    containerClass: 'bg-[#FFFBEB] text-[#855300]',
    Icon: AlertTriangle,
  },
  high: {
    label: 'High Risk',
    containerClass: 'bg-[#FEF2F2] text-[#B91A24]',
    Icon: ShieldAlert,
  },
};

export function RiskBadge({ level, size = 'sm' }: RiskBadgeProps) {
  const { label, containerClass, Icon } = riskConfig[level];

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold whitespace-nowrap shrink-0 ${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs'
      } ${containerClass}`}
    >
      <Icon className={size === 'sm' ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'} strokeWidth={1.9} />
      <span>{label}</span>
    </span>
  );
}
