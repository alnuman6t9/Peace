
import React, { useState } from 'react';
import { SuggestionType } from '../types';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (content: string, type: SuggestionType) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [suggestionType, setSuggestionType] = useState<SuggestionType>('everyone');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content.trim(), suggestionType);
    setContent('');
    setSuggestionType('everyone');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-stone-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-xl rounded-3xl p-8 soft-shadow relative animate-slideUp">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-400 hover:text-stone-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <h2 className="text-2xl font-bold text-stone-800 mb-2">Share your story</h2>
        <p className="text-stone-500 text-sm mb-8 leading-relaxed">
          Take your time. You are in a safe space where your voice is heard without judgment.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full h-48 px-6 py-5 bg-stone-50 border border-stone-200 rounded-3xl focus:outline-none focus:ring-2 focus:ring-stone-100 transition-all text-stone-700 resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-600 mb-3 ml-1">Who would you like suggestions from?</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setSuggestionType('everyone')}
                className={`p-4 rounded-2xl border text-sm transition-all text-center ${
                  suggestionType === 'everyone' 
                    ? 'bg-stone-800 border-stone-800 text-white soft-shadow' 
                    : 'bg-white border-stone-200 text-stone-500 hover:border-stone-300'
                }`}
              >
                Everyone
              </button>
              <button
                type="button"
                onClick={() => setSuggestionType('admins')}
                className={`p-4 rounded-2xl border text-sm transition-all text-center ${
                  suggestionType === 'admins' 
                    ? 'bg-stone-800 border-stone-800 text-white soft-shadow' 
                    : 'bg-white border-stone-200 text-stone-500 hover:border-stone-300'
                }`}
              >
                Admins Only
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-stone-800 text-white rounded-2xl hover:bg-stone-700 transition-all font-medium soft-shadow mt-4"
          >
            Share safely
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
