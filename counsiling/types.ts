
export type SuggestionType = 'everyone' | 'admins';

export interface User {
  id: string;
  nickname: string;
  role: 'user' | 'admin';
}

export interface Suggestion {
  id: string;
  postId: string;
  authorNickname: string;
  content: string;
  isAdmin: boolean;
  createdAt: number;
}

export interface Post {
  id: string;
  authorNickname: string;
  authorId: string;
  content: string;
  suggestionType: SuggestionType;
  createdAt: number;
  suggestions: Suggestion[];
}

export interface AppState {
  currentUser: User | null;
  posts: Post[];
}
