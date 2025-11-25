import React, { useState } from 'react';
import { MAX_TRIAL_USERS } from '../../constants';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string) => void;
  currentUsersCount: number;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, currentUsersCount }) => {
  const [email, setEmail] = useState('');
  const isTrialFull = currentUsersCount >= MAX_TRIAL_USERS;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-paper border border-gray-200 shadow-2xl p-8 max-w-md w-full">
        <h2 className="font-serif text-3xl mb-2 text-ink">Identify Yourself</h2>
        <p className="font-sans text-xs text-gray-500 uppercase tracking-widest mb-6">
          Access your archives
        </p>

        {isTrialFull && (
          <div className="bg-red-50 text-red-800 text-xs p-3 mb-4 border border-red-100">
            Trial limit reached ({MAX_TRIAL_USERS}/100). New registrations closed. Existing users may enter.
          </div>
        )}

        <div className="space-y-4">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full bg-transparent border-b border-gray-300 py-2 font-serif text-user-green focus:outline-none focus:border-user-green"
          />
          <button 
            onClick={() => onLogin(email)}
            className="w-full bg-ink text-white py-3 font-sans text-xs uppercase tracking-widest hover:bg-user-green transition-colors"
          >
            Enter
          </button>
          <button onClick={onClose} className="w-full text-center text-xs text-gray-400 hover:text-black mt-4">
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};