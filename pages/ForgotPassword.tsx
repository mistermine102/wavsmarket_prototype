import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, KeyRound } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Panel from '../components/Panel';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex items-center justify-center px-4">
      <Panel className="w-full max-w-md p-8 shadow-2xl">
        {sent ? (
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-500">
              <Mail size={40} />
            </div>
            <h1 className="text-3xl font-heading font-bold text-white mb-4">Check your email</h1>
            <p className="text-zinc-300 mb-8 leading-relaxed">
              If an account exists for <span className="font-bold text-white">{email}</span>,
              we've sent a link to reset your password.
            </p>
            <Link to="/login">
              <Button fullWidth>Back to Sign In</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
                <KeyRound size={28} />
              </div>
              <h1 className="text-4xl font-heading font-bold text-white mb-2">Reset Password</h1>
              <p className="text-zinc-400">Enter your email and we'll send you a reset link.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email Address"
                icon={Mail}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <Button fullWidth size="md" type="submit">
                Send Reset Link
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-500">
              Remembered it?{' '}
              <Link to="/login" className="text-brand-500 hover:text-brand-400 font-bold">
                Sign In
              </Link>
            </div>
          </>
        )}
      </Panel>
    </div>
  );
};

export default ForgotPassword;
