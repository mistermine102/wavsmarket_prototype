import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import { Lock, Mail, User } from 'lucide-react';
import Panel from '../components/Panel';
import { useAuth } from '../context/AuthContext';

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A10.97 10.97 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
  </svg>
);

const Signup: React.FC = () => {
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Temporarily store user data to simulate the verify flow
    localStorage.setItem('temp_wavs_register', JSON.stringify({ name: nickname, email }));
    navigate('/check-email');
  };

  const handleGoogle = () => {
    // Simulated one-click Google sign-up (email already verified by Google).
    // The account starts without a producer name — never defaulted from the
    // email — so the nickname gate takes over next (spec §1).
    login(null, 'you@gmail.com');
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex items-center justify-center px-4">
      <Panel className="w-full max-w-md p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-white mb-2">Create Account</h1>
          <p className="text-zinc-400">Join the community of producers</p>
        </div>

        <button
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-100 text-zinc-800 font-bold text-sm rounded-lg py-3 transition-colors mb-6"
        >
          <GoogleIcon /> Continue with Google
        </button>
        <p className="text-[11px] text-zinc-600 font-medium text-center -mt-3 mb-6">
          No confirmation email — Google already verified your address. If the email matches an
          existing account, you'll simply sign into it. You'll pick your producer name right after.
        </p>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-zinc-800"></div>
          <span className="text-xs text-zinc-600 font-bold uppercase">or</span>
          <div className="flex-1 h-px bg-zinc-800"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Producer Name / Nickname"
            icon={User}
            type="text"
            required
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="BeatsByDre"
          />

          <Input
            label="Email Address"
            icon={Mail}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />

          <Input
            label="Password"
            icon={Lock}
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />

          <Button fullWidth size="md" type="submit" className="mt-2">
            Sign Up
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-500">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-500 hover:text-brand-400 font-bold">
            Sign In
          </Link>
        </div>
      </Panel>
    </div>
  );
};

export default Signup;