
import React, { useState } from 'react';
import { Post, User, Suggestion } from '../types';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onAddSuggestion: (postId: string, content: string) => void;
  onDeletePost: (postId: string) => void;
  onDeleteSuggestion: (postId: string, suggestionId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ 
  post, 
  currentUser, 
  onAddSuggestion, 
  onDeletePost,
  onDeleteSuggestion
}) => {
  const [suggestionText, setSuggestionText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const canSuggest = currentUser.role === 'admin' || post.suggestionType === 'everyone';
  const isAdmin = currentUser.role === 'admin';

  const handleSubmitSuggestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestionText.trim()) return;
    onAddSuggestion(post.id, suggestionText.trim());
    setSuggestionText('');
  };

  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-3xl p-8 soft-shadow border border-stone-100 transition-all hover:border-stone-200 animate-fadeIn">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 font-bold">
            {post.authorNickname.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-stone-800 text-lg">{post.authorNickname}</h3>
            <p className="text-xs text-stone-400 tracking-wide">{timeAgo(post.createdAt)}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider ${
            post.suggestionType === 'everyone' 
              ? 'bg-blue-50 text-blue-600' 
              : 'bg-stone-50 text-stone-500'
          }`}>
            {post.suggestionType === 'everyone' ? 'Community Suggestions' : 'Admin Guidance Only'}
          </span>
          {isAdmin && (
            <button 
              onClick={() => onDeletePost(post.id)}
              className="p-1.5 text-stone-300 hover:text-red-400 transition-colors"
              title="Delete Post"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
          )}
        </div>
      </div>

      <div className="mb-8">
        <p className="text-stone-700 leading-relaxed whitespace-pre-wrap text-lg">
          {post.content}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-t border-stone-50 pt-6">
          <h4 className="text-sm font-semibold text-stone-400 uppercase tracking-widest">
            Suggestions ({post.suggestions.length})
          </h4>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-stone-400 hover:text-stone-600 underline underline-offset-4 decoration-stone-200 transition-colors"
          >
            {isExpanded ? 'Hide' : 'Show all'}
          </button>
        </div>

        {isExpanded && (
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto pr-2 scrollbar-thin">
            {post.suggestions.map((suggestion) => (
              <div 
                key={suggestion.id} 
                className={`p-5 rounded-2xl border ${
                  suggestion.isAdmin 
                    ? 'bg-amber-50/50 border-amber-100' 
                    : 'bg-stone-50/50 border-stone-100'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-black">{suggestion.authorNickname}</span>
                    {suggestion.isAdmin && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold uppercase tracking-tighter">
                        Admin Guidance
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-stone-400">{timeAgo(suggestion.createdAt)}</span>
                    {isAdmin && (
                      <button 
                        onClick={() => onDeleteSuggestion(post.id, suggestion.id)}
                        className="p-1 text-stone-300 hover:text-red-400 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-black text-sm leading-relaxed">{suggestion.content}</p>
              </div>
            ))}
            {post.suggestions.length === 0 && (
              <p className="text-center py-4 text-stone-400 text-sm italic">No suggestions yet. Be the first to offer kindness.</p>
            )}
          </div>
        )}

        {canSuggest ? (
          <form onSubmit={handleSubmitSuggestion} className="mt-6 flex flex-col gap-3">
            <textarea
              value={suggestionText}
              onChange={(e) => setSuggestionText(e.target.value)}
              placeholder="Offer a gentle suggestion..."
              className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-100 transition-all text-sm min-h-[80px] text-black"
              maxLength={200}
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!suggestionText.trim()}
                className="px-6 py-2 bg-stone-800 text-white rounded-full text-sm font-medium hover:bg-stone-700 transition-all disabled:opacity-30"
              >
                Offer kindness
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 p-4 bg-stone-50/50 rounded-2xl border border-dashed border-stone-200 text-center">
            <p className="text-xs text-stone-400 italic">
              The author has requested suggestions from admins only.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
