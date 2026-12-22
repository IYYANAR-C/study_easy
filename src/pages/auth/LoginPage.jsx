import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { loginDemo } = useAppState();
  const { toast } = useToast();

  const [email, setEmail] = useState('maya.patel@university.edu');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      loginDemo(email);
      setLoading(false);
      toast({
        title: 'Welcome back!',
        description: 'Signed in to your Learn Easy workspace.',
        variant: 'success',
      });
      navigate('/dashboard');
    }, 550);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue studying your PDFs and quizzes."
      footer={
        <>
          Don’t have an account?{' '}
          <Link to="/signup" className="font-semibold text-brand-600 hover:text-brand-700">
            Create one free
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
          required
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-ink-muted hover:text-brand-600 p-1"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="inline-flex items-center gap-2 text-ink-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-surface-border text-brand-600 focus:ring-brand-400"
            />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Forgot password?
          </Link>
        </div>

        {error && (
          <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Sign in
          {!loading && <ArrowRight className="h-4 w-4" />}
        </Button>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-surface-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-ink-muted">Demo workspace access</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => {
            loginDemo('maya.patel@university.edu', 'Maya Patel');
            toast({
              title: 'Demo session started',
              description: 'Loaded sample PDFs, quizzes, and study analytics.',
              variant: 'info',
            });
            navigate('/dashboard');
          }}
        >
          Continue as Demo Student
        </Button>
      </form>
    </AuthLayout>
  );
}
