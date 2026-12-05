import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  children,
  padding = 'md',
  interactive = false,
  className = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={`card-elevated rounded-xl ${paddingMap[padding]} ${
        interactive
          ? 'transition-[border-color,box-shadow,transform] duration-150 ease-out hover:border-[#CBD5E1] hover:shadow-md'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
