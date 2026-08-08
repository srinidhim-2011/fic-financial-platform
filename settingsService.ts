import { supabase, type Difficulty } from '@/lib/supabase';

export async function fetchUserInterests(userId: string) {
  return supabase.from('user_interests').select('interest').eq('user_id', userId);
}

/**
 * Reconciles a user's selected interests against what's currently saved in
 * `user_interests`, issuing only the inserts/deletes actually needed rather
 * than clearing and re-inserting everything on every save.
 */
export async function syncUserInterests(
  userId: string,
  nextInterests: string[],
  previousInterests: string[]
): Promise<{ error: { message: string } | null }> {
  const toAdd = nextInterests.filter((interest) => !previousInterests.includes(interest));
  const toRemove = previousInterests.filter((interest) => !nextInterests.includes(interest));

  const operations: Promise<{ error: { message: string } | null }>[] = [];

  if (toAdd.length > 0) {
    operations.push(
      supabase.from('user_interests').insert(toAdd.map((interest) => ({ user_id: userId, interest })))
    );
  }
  if (toRemove.length > 0) {
    operations.push(supabase.from('user_interests').delete().eq('user_id', userId).in('interest', toRemove));
  }

  const results = await Promise.all(operations);
  const failed = results.find((result) => result.error);
  return { error: failed?.error ?? null };
}

export interface UpdateProfileInput {
  id: string;
  display_name: string;
  bio: string;
  preferred_difficulty: Difficulty;
}

export async function updateProfile(input: UpdateProfileInput) {
  return supabase.from('profiles').upsert({ ...input, updated_at: new Date().toISOString() });
}
