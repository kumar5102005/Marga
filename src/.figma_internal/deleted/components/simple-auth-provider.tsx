import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../utils/supabase/client';
import { User } from '@supabase/supabase-js';
import { toast } from 'sonner@2.0.3';

interface UserProfile {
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

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: any) => Promise<{ error?: any }>;
  signIn: (email: string, password: string) => Promise<{ error?: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error?: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function SimpleAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Load profile from localStorage
  const loadProfileFromStorage = (userId: string) => {
    const stored = localStorage.getItem(`marga_profile_${userId}`);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing stored profile:', error);
        return null;
      }
    }
    return null;
  };

  // Save profile to localStorage
  const saveProfileToStorage = (userId: string, profileData: UserProfile) => {
    localStorage.setItem(`marga_profile_${userId}`, JSON.stringify(profileData));
  };

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        const storedProfile = loadProfileFromStorage(session.user.id);
        if (storedProfile) {
          setProfile(storedProfile);
        } else {
          // Create default profile if none exists
          const defaultProfile: UserProfile = {
            id: session.user.id,
            email: session.user.email!,
            name: session.user.user_metadata?.name || 'Student',
            class: session.user.user_metadata?.class || '12',
            saved_courses: [],
            saved_colleges: [],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          setProfile(defaultProfile);
          saveProfileToStorage(session.user.id, defaultProfile);
        }
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          const storedProfile = loadProfileFromStorage(session.user.id);
          if (storedProfile) {
            setProfile(storedProfile);
          } else {
            // Create default profile for new user
            const defaultProfile: UserProfile = {
              id: session.user.id,
              email: session.user.email!,
              name: session.user.user_metadata?.name || 'Student',
              class: session.user.user_metadata?.class || '12',
              saved_courses: [],
              saved_colleges: [],
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            setProfile(defaultProfile);
            saveProfileToStorage(session.user.id, defaultProfile);
          }
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      setLoading(true);
      
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: userData.name,
            class: userData.class
          }
        }
      });

      if (authError) {
        return { error: authError };
      }

      if (authData.user) {
        // Create and save profile locally
        const profileData: UserProfile = {
          id: authData.user.id,
          email: authData.user.email!,
          name: userData.name,
          class: userData.class,
          saved_courses: [],
          saved_colleges: [],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        setProfile(profileData);
        saveProfileToStorage(authData.user.id, profileData);
      }

      return { error: null };
    } catch (error) {
      console.error('Signup error:', error);
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      return { error };
    } catch (error) {
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setLoading(false);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user || !profile) return { error: 'No user logged in' };

    try {
      const updatedProfile = {
        ...profile,
        ...updates,
        updated_at: new Date().toISOString()
      };

      setProfile(updatedProfile);
      saveProfileToStorage(user.id, updatedProfile);
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a SimpleAuthProvider');
  }
  return context;
}