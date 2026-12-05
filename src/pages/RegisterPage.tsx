import { Check, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Button } from '../components/ui/Button';
import { SelectField, TextField } from '../components/ui/FormField';
import { useAuth } from '../context/AuthContext';
import type { AccountRole } from '../types';

interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [accountRole, setAccountRole] = useState<AccountRole>('student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, startDemoSession } = useAuth();
  const navigate = useNavigate();

  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);

  const validate = (): boolean => {
    const nextErrors: RegisterErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!hasMinLength || !hasLetter || !hasNumber) {
      nextErrors.password = 'Use at least 8 characters with a letter and a number.';
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        accountRole,
        password,
      });
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to create account.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Save your scan history and protect yourself from fake job and investment offers."
      footerNote="Free for students and job seekers. No credit card required."
    >
      {submitError && (
        <AlertBanner tone="danger" title="Registration failed">
          {submitError}
        </AlertBanner>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <TextField
          id="reg-name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Guest"
          leftIcon={<User className="w-4 h-4" />}
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          error={errors.fullName}
        />

        <TextField
          id="reg-email"
          label="Email address"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="guest@example.com"
          leftIcon={<Mail className="w-4 h-4" />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          error={errors.email}
        />

        <SelectField
          id="reg-role"
          label="Account type"
          value={accountRole}
          onChange={(e) => setAccountRole(e.target.value as AccountRole)}
          options={[
            { value: 'student', label: 'Student' },
            { value: 'job_seeker', label: 'Job Seeker' },
            { value: 'investor', label: 'Investor' },
          ]}
        />

        <div className="space-y-1.5">
          <TextField
            id="reg-password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            leftIcon={<Lock className="w-4 h-4" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-[#475569] hover:text-[#101D32] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            error={errors.password}
          />
          <div className="flex items-center gap-4 text-xs pt-0.5">
            <span className={`inline-flex items-center gap-1 ${hasMinLength ? 'text-[#005236] font-semibold' : 'text-[#475569]'}`}>
              <Check className="w-3.5 h-3.5" />
              8+ chars
            </span>
            <span className={`inline-flex items-center gap-1 ${hasLetter ? 'text-[#005236] font-semibold' : 'text-[#475569]'}`}>
              <Check className="w-3.5 h-3.5" />
              Letter
            </span>
            <span className={`inline-flex items-center gap-1 ${hasNumber ? 'text-[#005236] font-semibold' : 'text-[#475569]'}`}>
              <Check className="w-3.5 h-3.5" />
              Number
            </span>
          </div>
        </div>

        <TextField
          id="reg-confirm"
          label="Confirm password"
          type={showConfirmPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          leftIcon={<ShieldCheck className="w-4 h-4" />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="text-[#475569] hover:text-[#101D32] cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) {
              setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }
          }}
          error={errors.confirmPassword}
        />

        <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
          Create Account
        </Button>

        <Button
          variant="outline"
          fullWidth
          onClick={() => {
            startDemoSession();
            navigate('/dashboard');
          }}
        >
          Continue with Demo Session
        </Button>
      </form>

      <footer className="pt-4 border-t border-[#E2E8F0] text-center">
        <p className="text-sm text-[#475569]">
          Already have an account?
          <Link
            to="/login"
            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] ml-1"
          >
            Sign in
          </Link>
        </p>
      </footer>
    </AuthLayout>
  );
}
