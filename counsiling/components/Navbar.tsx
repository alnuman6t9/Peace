
import React from 'react';
import { User } from '../types';
import { APP_NAME, TAGLINE } from '../constants';

interface NavbarProps {
  currentUser: User;
  onLogout: () => void;
  onOpenPostModal: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentUser, onLogout, onOpenPostModal }) => {
  return (
    <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-stone-100 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-stone-800 tracking-tight">{APP_NAME}</h1>
          <span className="text-[10px] text-stone-400 uppercase tracking-widest hidden sm:block">{TAGLINE}</span>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={onOpenPostModal}
            className="px-5 py-2.5 bg-stone-800 text-white rounded-full text-sm font-medium hover:bg-stone-700 transition-all soft-shadow"
          >
            Share safely
          </button>
          
          <div className="h-8 w-px bg-stone-200 hidden sm:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-stone-800">{currentUser.nickname}</p>
              <p className="text-[10px] text-stone-400 uppercase tracking-tighter">{currentUser.role === 'admin' ? 'Moderator' : 'Friend'}</p>
            </div>
            <button 
              onClick={onLogout}
              className="p-2 text-stone-400 hover:text-stone-600 transition-colors"
              title="Leave Safely"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
