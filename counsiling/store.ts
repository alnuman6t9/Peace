
import { Post, Suggestion, User } from './types';

const STORAGE_KEY = 'inner_peace_database';

// Simulated network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface StorageData {
  posts: Post[];
}

const INITIAL_DATA: StorageData = {
  posts: [
    {
      id: '1',
      authorNickname: 'KindSoul',
      authorId: 'user-1',
      content: "I've been feeling a bit overwhelmed with work lately. How do you all find moments of stillness during a busy day?",
      suggestionType: 'everyone',
      createdAt: Date.now() - 3600000,
      suggestions: [
        {
          id: 's1',
          postId: '1',
          authorNickname: 'PeaceMaker',
          content: "Maybe you could try setting a five-minute timer just for deep breathing between tasks. It helps me reset.",
          isAdmin: false,
          createdAt: Date.now() - 1800000
        }
      ]
    }
  ]
};

/**
 * DATABASE SERVICE
 * 
 * CURRENT: Uses LocalStorage (Private to each user).
 * FOR COMMUNITY (Multi-user): 
 * 1. Create a Vercel KV database in your Vercel Dashboard.
 * 2. Create a simple API route (e.g., /api/posts).
 * 3. Replace the localStorage logic here with: fetch('/api/posts')
 */
export const db = {
  async getPosts(): Promise<Post[]> {
    await delay(600);
    const stored = localStorage.getItem(STORAGE_KEY);
    const data: StorageData = stored ? JSON.parse(stored) : INITIAL_DATA;
    return data.posts.sort((a, b) => b.createdAt - a.createdAt);
  },

  async savePost(post: Post): Promise<void> {
    await delay(400);
    const stored = localStorage.getItem(STORAGE_KEY);
    const data: StorageData = stored ? JSON.parse(stored) : INITIAL_DATA;
    data.posts.unshift(post);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  async addSuggestion(postId: string, suggestion: Suggestion): Promise<void> {
    await delay(300);
    const stored = localStorage.getItem(STORAGE_KEY);
    const data: StorageData = stored ? JSON.parse(stored) : INITIAL_DATA;
    const postIndex = data.posts.findIndex(p => p.id === postId);
    if (postIndex !== -1) {
      data.posts[postIndex].suggestions.push(suggestion);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  },

  async deletePost(postId: string): Promise<void> {
    await delay(300);
    const stored = localStorage.getItem(STORAGE_KEY);
    const data: StorageData = stored ? JSON.parse(stored) : INITIAL_DATA;
    data.posts = data.posts.filter(p => p.id !== postId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  async deleteSuggestion(postId: string, suggestionId: string): Promise<void> {
    await delay(200);
    const stored = localStorage.getItem(STORAGE_KEY);
    const data: StorageData = stored ? JSON.parse(stored) : INITIAL_DATA;
    const postIndex = data.posts.findIndex(p => p.id === postId);
    if (postIndex !== -1) {
      data.posts[postIndex].suggestions = data.posts[postIndex].suggestions.filter(s => s.id !== suggestionId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }
};

export const generateId = () => Math.random().toString(36).substr(2, 9);
