import React, { useState } from 'react';
import { User, LogOut } from 'lucide-react';
import Panel from './Panel';
import Button from './Button';
import Input from './Input';
import { useAuth } from '../context/AuthContext';

// Spec §1: a Google-created account starts without a producer name, and the
// name is never defaulted from the email address. Until the user picks one,
// this gate blocks the entire app — the only two available actions are
// choosing a nickname or logging out. Leaving mid-way changes nothing; the
// gate is simply there again next sign-in.
const NicknameGate: React.FC = () => {
  const { user, setNickname, logout } = useAuth();
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-zinc-950">
      <Panel className="w-full max-w-md p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500">
            <User size={32} />
          </div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Choose your producer name</h1>
          <p className="text-zinc-400 text-sm">
            Your account was created with Google (<span className="text-white font-medium">{user?.email}</span>),
            so it doesn't have a producer name yet. Pick the name the marketplace will know you by —
            we never default it from your email address.
          </p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); if (name.trim()) setNickname(name.trim()); }}
          className="space-y-5"
        >
          <Input
            label="Producer Name / Nickname"
            icon={User}
            type="text"
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="BeatsByDre"
          />
          <Button fullWidth size="md" type="submit" disabled={!name.trim()}>
            Continue
          </Button>
        </form>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 mt-6 text-sm text-zinc-500 hover:text-zinc-300 transition-colors font-medium"
        >
          <LogOut size={15} /> Log out instead
        </button>
      </Panel>
    </div>
  );
};

export default NicknameGate;
