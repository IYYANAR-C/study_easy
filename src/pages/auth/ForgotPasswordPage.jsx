import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../context/ToastContext';

export function ForgotPasswordPage() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast({
        title: 'Reset link sent (demo)',
        description: `Check ${email} for instructions.`,
        variant: 'success',
      });
    }, 550);
  };

  return (
    <AuthLayout
      title={submitted ? 'Check your inbox' : 'Reset your password'}
      subtitle={
        submitted
          ? `We sent a password recovery link to ${email}.`
          : 'Enter the email tied to your Learn Easy account and we will send a reset link.'
      }
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      }
    >
      {submitted ? (
        <div className="text-center space-y-5 py-2">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Didn’t receive the email? Check your spam folder or request another link below.
          </p>
          <div className="flex flex-col gap-2.5">
            <Button variant="secondary" onClick={() => setSubmitted(false)} className="w-full">
              Use a different email
            </Button>
            <Link to="/login" className="w-full">
              <Button className="w-full">Return to Sign In</Button>
            </Link>
          </div>
        </div>
      ) : (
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
          <Button type="submit" className="w-full" size="lg" loading={loading}>
            Send Reset Link
            {!loading && <Send className="h-4 w-4" />}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
