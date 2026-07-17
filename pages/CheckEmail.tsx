import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const CheckEmail: React.FC = () => {
  const [email, setEmail] = useState('your email');

  useEffect(() => {
    const tempUser = localStorage.getItem('temp_wavs_register');
    if (tempUser) {
        setEmail(JSON.parse(tempUser).email);
    }
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-800/50 border border-zinc-700 rounded-2xl p-10 shadow-2xl text-center">
        <div className="w-20 h-20 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-500">
            <Mail size={40} />
        </div>
        
        <h1 className="text-3xl font-heading font-bold text-white mb-4">Check your email</h1>
        
        <p className="text-zinc-300 mb-8 leading-relaxed">
            We sent a verification link to <span className="font-bold text-white">{email}</span>. <br/>
            Please click the link to confirm your account.
        </p>

        <div className="bg-zinc-900/50 p-4 rounded-lg border border-dashed border-zinc-700 mb-6">
            <p className="text-xs text-zinc-500 uppercase font-bold mb-2">Developer Tools</p>
            <Link to="/verify-email" className="text-brand-500 hover:text-brand-400 font-bold underline text-sm">
                DEV: EMAIL CONFIRMED (CLICK ME)
            </Link>
        </div>

        <p className="text-sm text-zinc-500">
            Didn't receive the email? <button className="text-white hover:underline">Resend</button>
        </p>
      </div>
    </div>
  );
};

export default CheckEmail;