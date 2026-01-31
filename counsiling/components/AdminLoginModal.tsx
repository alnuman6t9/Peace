
import React, { useState } from 'react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (password: string) => boolean;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onSubmit(password);
    if (!success) {
      setError(true);
      setTimeout(() => setError(false), 2000);
    } else {
      setPassword('');
      setError(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-stone-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm rounded-3xl p-8 soft-shadow relative animate-fadeIn">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-400 hover:text-stone-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#78716c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h2 className="text-xl font-bold text-stone-800">Admin Portal</h2>
          <p className="text-stone-500 text-xs mt-1">Authorized personnel only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter security key"
            className={`w-full px-5 py-3 bg-stone-50 border rounded-2xl focus:outline-none transition-all text-center text-stone-700 tracking-widest ${
              error ? 'border-red-200 bg-red-50' : 'border-stone-200 focus:ring-2 focus:ring-stone-100'
            }`}
            required
          />
          {error && <p className="text-center text-red-400 text-[10px] font-bold uppercase tracking-widest animate-bounce">Access Denied</p>}
          <button
            type="submit"
            className="w-full py-3 bg-stone-800 text-white rounded-2xl hover:bg-stone-700 transition-all font-medium text-sm"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginModal;
