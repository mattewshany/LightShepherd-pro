
import { UserProfile } from '../types';

const STORAGE_KEY = 'light_shepherd_pro_user';
const SESSION_KEY = 'ls_current_user';

const defaultProfile: UserProfile = {
  name: 'Faithful Servant',
  denomination: 'Coptic',
  language: 'en',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=servant',
  stats: {
    score: 0,
    candlesLit: 0,
    tasksCompleted: 0
  },
  history: [],
  settings: {
    darkMode: true,
    fontSize: 18,
    soundEnabled: true,
    notificationFrequency: 'medium'
  },
  security: {
    linkedProviders: ['google'],
    isVerified: true
  },
  isAuthenticated: false
};

export const database = {
  getProfile: (): UserProfile => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : defaultProfile;
    if (!parsed.history) parsed.history = [];
    if (!parsed.settings) parsed.settings = defaultProfile.settings;
    if (!parsed.security) parsed.security = defaultProfile.security;
    return parsed;
  },
  saveProfile: (profile: UserProfile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  },
  login: (email: string) => {
    const profile = database.getProfile();
    profile.email = email;
    profile.isAuthenticated = true;
    database.saveProfile(profile);
    localStorage.setItem(SESSION_KEY, email);
    return profile;
  },
  logout: () => {
    const profile = database.getProfile();
    profile.isAuthenticated = false;
    database.saveProfile(profile);
    localStorage.removeItem(SESSION_KEY);
  },
  updateStats: (updates: Partial<UserProfile['stats']>) => {
    const profile = database.getProfile();
    profile.stats = { ...profile.stats, ...updates };
    database.saveProfile(profile);
    return profile;
  },
  addToHistory: (entry: string) => {
    const profile = database.getProfile();
    if (!profile.history) profile.history = [];
    profile.history = [entry, ...profile.history].slice(0, 10);
    database.saveProfile(profile);
    return profile;
  }
};
