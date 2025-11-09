export interface User {
  id: string;
  username: string;
  avatarUrl?: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  createdAt: number;
}

export interface Rating {
  userId: string;
  stars: number;
}

export interface GeneratedApp {
  id: string;
  userId: string;
  authorName: string;
  idea: string;
  title: string;
  description: string;
  code: string; // The full HTML content
  createdAt: number;
  isPublished: boolean;
  likes: string[]; // array of userIds
  ratings: Rating[];
  comments: Comment[];
}

export type AppStatus = 'idle' | 'generating' | 'success' | 'error';
