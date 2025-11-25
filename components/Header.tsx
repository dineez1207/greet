import React from 'react';
import { User, UserType } from '../types';
import { APP_NAME } from '../constants';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, onLoginClick }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="border-b-2 border-black/10 pb-6 mb-12">
      <div className="flex justify-between items-center text-xs tracking-widest uppercase font-sans text-gray-500 mb-4 px-4">
        <span>Vol. 1</span>
        <span>{currentDate}</span>
        <span>No. 4291</span>
      </div>
      
      <div className="text-center relative">
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-ink tracking-tight mb-2">
          {APP_NAME}
        </h1>
        <p className="font-serif italic text-gray-600 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
          The daily provider of fine digital correspondences and automated affections.
        </p>
      </div>

      <div className="absolute top-4 right-4 md:right-8">
        {user ? (
          <div className="flex items-center gap-4">
             <span className="font-serif text-user-green hidden md:inline">Welcome, {user.email || 'Guest'}</span>
             {user.type !== UserType.GUEST && (
                <button 
                  onClick={onLogout}
                  className="text-xs font-bold uppercase tracking-wider border-b border-black hover:text-user-green hover:border-user-green transition-colors"
                >
                  Log Out
                </button>
             )}
          </div>
        ) : (
          <button 
            onClick={onLoginClick}
            className="text-xs font-bold uppercase tracking-wider border border-black px-4 py-2 hover:bg-black hover:text-white transition-all"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};