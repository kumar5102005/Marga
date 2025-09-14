import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database types
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  class: '10' | '12';
  location?: {
    state: string;
    city: string;
  };
  quiz_results?: {
    interests: string[];
    strengths: string[];
    scores: Record<string, number>;
  };
  goals?: {
    primary_goal: string;
    specific_careers: string[];
    study_preferences: string[];
  };
  saved_courses: string[];
  saved_colleges: string[];
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: any;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: any) => Promise<{ error?: any }>;
  signIn: (email: string, password: string) => Promise<{ error?: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error?: any }>;
}