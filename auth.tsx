import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, type Profile } from '@/lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  /**
   * Loads a user's profile row, creating one if it doesn't exist yet.
   *
   * This replaces the old approach of inserting a profile immediately inside
   * `signUpWithEmail`. That insert ran before a session necessarily existed
   * (Supabase only issues a session right away if email confirmation is
   * disabled), so it could silently fail RLS and leave the user without a
   * profile. Creating the profile here instead means it happens exactly
   * once, at the moment we actually have an authenticated session — whether
   * that's immediately after signup, after confirming an email, or on first
   * Google sign-in.
   */
  async function loadOrCreateProfile(authUser: User) {
    const { data } = await supabase.from('profiles').select('*').eq('id', authUser.id).maybeSingle();
    if (data) {
      setProfile(data as Profile);
      return;
    }

    const displayName = (authUser.user_metadata?.display_name as string | undefined) ?? '';
    const { data: created, error } = await supabase
      .from('profiles')
      .insert({ id: authUser.id, display_name: displayName })
      .select()
      .maybeSingle();

    if (error) {
      console.error('Failed to create profile:', error.message);
      setProfile(null);
      return;
    }
    setProfile(created as Profile | null);
  }

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadOrCreateProfile(session.user).finally(() => mounted && setLoading(false));
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadOrCreateProfile(session.user);
      } else {
        setProfile(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function refreshProfile() {
    if (user) await loadOrCreateProfile(user);
  }

  async function signInWithEmail(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  }

  async function signUpWithEmail(email: string, password: string, displayName: string) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } },
    });
    if (error) return { error: error.message };
    // Profile creation happens in loadOrCreateProfile, triggered by the
    // resulting auth state change — see the comment there for why.
    return { error: null };
  }

  async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    return { error: error?.message ?? null };
  }

  async function signOut() {
    await supabase.auth.signOut();
    setProfile(null);
  }

  return (
    <AuthContext.Provider
      value={{ session, user, profile, loading, signInWithEmail, signUpWithEmail, signInWithGoogle, signOut, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
