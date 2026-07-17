import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const VerifyEmail: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleContinue = () => {
    // Retrieve temp data
    const tempUserStr = localStorage.getItem('temp_wavs_register');
    if (tempUserStr) {
        const { name, email } = JSON.parse(tempUserStr);
        // Clean up temp storage
        localStorage.removeItem('temp_wavs_register');
        // Log user in
        login(name, email);
    }
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-800/50 border border-zinc-700 rounded-2xl p-10 shadow-2xl text-center">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckCircle size={40} />
        </div>
        
        <h1 className="text-3xl font-heading font-bold text-white mb-4">Email Verified!</h1>
        
        <p className="text-zinc-300 mb-8 leading-relaxed">
            Your email has been successfully verified. Your account is now ready to use.
        </p>

        <Button fullWidth size="lg" onClick={handleContinue}>
            Continue to App
        </Button>
      </div>
    </div>
  );
};

export default VerifyEmail;