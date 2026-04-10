export type Screen = 'home' | 'path' | 'library' | 'reports' | 'arena' | 'profile' | 'lesson-detail';

export interface User {
  name: string;
  id: string;
  level: number;
  xp: number;
  streak: number;
  rank: string;
  avatar: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  rank?: string;
  locked?: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  icon?: string;
  completed?: boolean;
}
