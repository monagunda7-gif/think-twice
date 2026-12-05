import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/FormField';
import { useAuth } from '../context/AuthContext';

interface FormErrors {
  email?: string;
  password?: string;
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotNotice, setShowForgotNotice] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, startDemoSession } = useAuth();
  const navigate = useNavigate();

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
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
      await login({ email: email.trim(), password });
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to sign in. Please verify your credentials.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your saved scan history and scam protection tools."
    >
      {submitError && (
        <AlertBanner tone="danger" title="Sign in failed">
          {submitError}
        </AlertBanner>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <TextField
          id="login-email"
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

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-sm font-semibold text-[#101D32]">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowForgotNotice((prev) => !prev)}
              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3 text-[#64748B] flex items-center">
              <Lock className="w-4 h-4" />
            </span>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              className={`w-full min-h-[42px] rounded-lg bg-white text-sm text-[#101D32] placeholder:text-[#94A3B8] border pl-10 pr-10 py-2 transition-colors focus:outline-none focus-visible:ring-2 ${
                errors.password
                  ? 'border-[#EF4444] focus-visible:ring-[#EF4444]/25'
                  : 'border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#2563EB] focus-visible:ring-[#2563EB]/25'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 text-[#475569] hover:text-[#101D32] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-medium text-[#B91A24]" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        {showForgotNotice && (
          <div className="p-4 rounded-xl bg-[#EEF0FF] text-[#002A78] text-sm">
            Demo mode: Password reset emails are disabled in this preview. Use any valid email and 8+ character password, or open the Demo Session below.
          </div>
        )}

        <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
          Sign In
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

      <footer className="pt-4 border-t border-[#E2E8F0] text-center flex flex-col gap-2">
        <p className="text-sm text-[#475569]">
          Don’t have an account?
          <Link
            to="/register"
            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] ml-1"
          >
            Create an account
          </Link>
        </p>
        <p className="text-xs text-[#475569]">
          Want to see how it works first?
          <Link
            to="/home"
            className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] ml-1"
          >
            View Overview &amp; Emergency Helplines
          </Link>
        </p>
      </footer>
    </AuthLayout>
  );
}
