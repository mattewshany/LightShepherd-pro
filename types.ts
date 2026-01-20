
export type Language = 'en' | 'ar';
export type Denomination = 'Coptic' | 'Catholic' | 'Protestant';

export interface UserProfile {
  name: string;
  email?: string;
  avatar?: string;
  denomination: Denomination;
  language: Language;
  stats: {
    score: number;
    candlesLit: number;
    tasksCompleted: number;
  };
  history: string[]; 
  onboarding?: {
    user_category: string;
    primary_focus: string;
    recommended_tags: string[];
    welcome_message: string;
    completed: boolean;
  };
  settings: {
    darkMode: boolean;
    fontSize: number;
    soundEnabled: boolean;
    notificationFrequency: 'low' | 'medium' | 'high';
  };
  security: {
    linkedProviders: string[];
    isVerified: boolean;
  };
  isAuthenticated: boolean;
}

export interface BibleChapter {
  book: string;
  chapter: number;
  verses: { number: number; text: string }[];
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface MannaVerse {
  text: string;
  reference: string;
}
