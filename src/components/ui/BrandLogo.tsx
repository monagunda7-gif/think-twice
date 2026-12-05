import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ to = '/', size = 'md' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 rounded-md"
      aria-label="THINKTWICE Home"
    >
      <span
        className={`inline-flex items-center justify-center rounded-md bg-[#2563EB] text-white shrink-0 ${
          size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
        }`}
      >
        <ShieldCheck className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={1.9} />
      </span>
      <span className="font-sans text-[16px] leading-[24px] font-semibold text-[#101D32]">
        THINKTWICE
      </span>
    </Link>
  );
}
