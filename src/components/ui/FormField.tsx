import { AlertCircle } from 'lucide-react';
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  requiredMark?: boolean;
}

interface TextFieldProps
  extends BaseFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
}

export function TextField({
  id,
  label,
  error,
  hint,
  requiredMark,
  leftIcon,
  rightSlot,
  className = '',
  ...rest
}: TextFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#101D32]">
        {label}
        {requiredMark && <span className="text-[#EF4444] ml-0.5">*</span>}
      </label>
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 text-[#64748B] flex items-center">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className={`w-full min-h-[42px] rounded-lg bg-white text-sm text-[#101D32] placeholder:text-[#94A3B8] border transition-colors duration-120 focus:outline-none focus-visible:ring-2 ${
            leftIcon ? 'pl-10' : 'pl-3.5'
          } ${rightSlot ? 'pr-10' : 'pr-3.5'} py-2 ${
            error
              ? 'border-[#EF4444] focus-visible:ring-[#EF4444]/25'
              : 'border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#2563EB] focus-visible:ring-[#2563EB]/25'
          } ${className}`}
          {...rest}
        />
        {rightSlot && <span className="absolute right-2.5 flex items-center">{rightSlot}</span>}
      </div>
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#B91A24]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[#475569]">{hint}</p>
      ) : null}
    </div>
  );
}

interface TextAreaFieldProps
  extends BaseFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  characterCount?: number;
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  requiredMark,
  characterCount,
  className = '',
  ...rest
}: TextAreaFieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-semibold text-[#101D32]">
          {label}
          {requiredMark && <span className="text-[#EF4444] ml-0.5">*</span>}
        </label>
        {typeof characterCount === 'number' && (
          <span className="font-mono text-xs text-[#64748B] tabular-nums">
            {characterCount} chars
          </span>
        )}
      </div>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg bg-white text-sm text-[#101D32] placeholder:text-[#94A3B8] border px-3.5 py-2.5 transition-colors duration-120 focus:outline-none focus-visible:ring-2 ${
          error
            ? 'border-[#EF4444] focus-visible:ring-[#EF4444]/25'
            : 'border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#2563EB] focus-visible:ring-[#2563EB]/25'
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#B91A24]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[#475569]">{hint}</p>
      ) : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps
  extends BaseFieldProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  options: SelectOption[];
}

export function SelectField({
  id,
  label,
  error,
  hint,
  requiredMark,
  options,
  className = '',
  ...rest
}: SelectFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#101D32]">
        {label}
        {requiredMark && <span className="text-[#EF4444] ml-0.5">*</span>}
      </label>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        className={`w-full min-h-[42px] rounded-lg bg-white text-sm text-[#101D32] border px-3.5 py-2 transition-colors duration-120 focus:outline-none focus-visible:ring-2 ${
          error
            ? 'border-[#EF4444] focus-visible:ring-[#EF4444]/25'
            : 'border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#2563EB] focus-visible:ring-[#2563EB]/25'
        } ${className}`}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#B91A24]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[#475569]">{hint}</p>
      ) : null}
    </div>
  );
}
