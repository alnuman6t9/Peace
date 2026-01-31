
import React, { useState, useEffect } from 'react';
import { Post, User, SuggestionType, Suggestion } from './types';
import { db, generateId } from './store';
import { HAPPY_QUOTES, ADMIN_PASSWORD } from './constants';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import AdminLoginModal from './components/AdminLoginModal';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('inner_peace_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [loginNickname, setLoginNickname] = useState('');

  // Initial Data Fetch
  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const data = await db.getPosts();
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % HAPPY_QUOTES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginNickname.trim()) return;
    const user: User = {
      id: generateId(),
      nickname: loginNickname.trim(),
      role: 'user'
    };
    setCurrentUser(user);
    localStorage.setItem('inner_peace_user', JSON.stringify(user));
  };

  const handleAdminLogin = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      const admin: User = {
        id: 'admin-1',
        nickname: 'Admin',
        role: 'admin'
      };
      setCurrentUser(admin);
      localStorage.setItem('inner_peace_user', JSON.stringify(admin));
      setIsAdminLoginOpen(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('inner_peace_user');
  };

  const createPost = async (content: string, type: SuggestionType) => {
    if (!currentUser) return;
    const newPost: Post = {
      id: generateId(),
      authorNickname: currentUser.nickname,
      authorId: currentUser.id,
      content,
      suggestionType: type,
      createdAt: Date.now(),
      suggestions: []
    };
    
    // Optimistic update
    setPosts([newPost, ...posts]);
    setIsPostModalOpen(false);
    
    // Real DB save
    await db.savePost(newPost);
  };

  const addSuggestion = async (postId: string, content: string) => {
    if (!currentUser) return;
    const newSuggestion: Suggestion = {
      id: generateId(),
      postId,
      authorNickname: currentUser.nickname,
      content,
      isAdmin: currentUser.role === 'admin',
      createdAt: Date.now()
    };

    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return { ...post, suggestions: [...post.suggestions, newSuggestion] };
      }
      return post;
    }));

    await db.addSuggestion(postId, newSuggestion);
  };

  const deletePost = async (postId: string) => {
    if (currentUser?.role !== 'admin') return;
    setPosts(prevPosts => prevPosts.filter(p => p.id !== postId));
    await db.deletePost(postId);
  };

  const deleteSuggestion = async (postId: string, suggestionId: string) => {
    if (currentUser?.role !== 'admin') return;
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          suggestions: post.suggestions.filter(s => s.id !== suggestionId)
        };
      }
      return post;
    }));
    await db.deleteSuggestion(postId, suggestionId);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen inner-peace-bg flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl p-10 soft-shadow border border-stone-100 animate-fadeIn">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-stone-800 mb-2">Inner Peace</h1>
            <p className="text-stone-500 italic text-sm">“We hear, We don’t judge, We suggest”</p>
          </div>
          
          <div className="h-20 flex items-center justify-center text-center mb-8 px-4">
            <p className="text-stone-600 font-serif italic text-lg transition-opacity duration-1000">
              {HAPPY_QUOTES[currentQuoteIndex]}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2 ml-1">Choose a nickname</label>
              <input
                type="text"
                value={loginNickname}
                onChange={(e) => setLoginNickname(e.target.value)}
                placeholder="How should we call you?"
                className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-200 transition-all text-stone-700"
                maxLength={20}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-stone-800 text-white rounded-2xl hover:bg-stone-700 transition-all font-medium soft-shadow"
            >
              Enter Safely
            </button>
          </form>

          <div className="mt-10 text-center">
            <button 
              onClick={() => setIsAdminLoginOpen(true)}
              className="text-stone-300 text-[10px] hover:text-stone-500 transition-colors uppercase tracking-widest font-bold"
            >
              Authorized Portal
            </button>
          </div>
        </div>
        
        <p className="mt-8 text-stone-400 text-xs max-w-xs text-center px-4 leading-relaxed">
          By entering, you join a space of kindness. Your stories are yours, shared safely.
        </p>

        <AdminLoginModal 
          isOpen={isAdminLoginOpen} 
          onClose={() => setIsAdminLoginOpen(false)} 
          onSubmit={handleAdminLogin}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen inner-peace-bg">
      <Navbar 
        currentUser={currentUser} 
        onLogout={handleLogout} 
        onOpenPostModal={() => setIsPostModalOpen(true)} 
      />
      
      <main className="max-w-3xl mx-auto px-6 py-12">
        <header className="mb-12 text-center animate-fadeIn">
          <h2 className="text-3xl font-bold text-stone-800 mb-2">Welcome, {currentUser.nickname}</h2>
          <p className="text-stone-500 max-w-lg mx-auto leading-relaxed text-sm">
            This is your safe harbor. Share what's on your mind or offer a gentle perspective to others.
          </p>
        </header>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-12 h-12 rounded-full border-4 border-stone-100 border-t-stone-300 animate-spin mb-4"></div>
            <p className="text-stone-400 font-serif italic">Preparing your space...</p>
          </div>
        ) : (
          <div className="space-y-8 pb-20">
            {posts.length > 0 ? (
              posts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  currentUser={currentUser} 
                  onAddSuggestion={addSuggestion}
                  onDeletePost={deletePost}
                  onDeleteSuggestion={deleteSuggestion}
                />
              ))
            ) : (
              <div className="text-center py-24 bg-white/40 rounded-3xl border border-dashed border-stone-200">
                <p className="text-stone-400 italic">The water is calm. No stories shared yet.</p>
                <button 
                  onClick={() => setIsPostModalOpen(true)}
                  className="mt-4 text-stone-600 font-medium hover:text-stone-800 underline underline-offset-4"
                >
                  Be the first to share safely
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-20 border-t border-stone-200 pt-12 text-center">
          <p className="text-stone-400 text-[11px] mb-4 uppercase tracking-widest font-bold">Safe Space Notice</p>
          <p className="text-stone-400 text-sm max-w-md mx-auto leading-relaxed">
            “This platform offers listening and peer suggestions, not professional therapy. If you feel unsafe, please reach out to someone you trust.”
          </p>
        </div>
      </main>

      <CreatePostModal 
        isOpen={isPostModalOpen} 
        onClose={() => setIsPostModalOpen(false)} 
        onSubmit={createPost} 
      />
    </div>
  );
};

export default App;
