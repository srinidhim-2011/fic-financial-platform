import { supabase, type ClubPost } from '@/lib/supabase';

export async function fetchClubPosts() {
  return supabase.from('club_posts').select('*').order('created_at', { ascending: false });
}

export interface CreateClubPostInput {
  title: string;
  body: string;
  post_type: ClubPost['post_type'];
  author_name: string;
}

/**
 * `user_id` is deliberately omitted — the column defaults to `auth.uid()`
 * in the database, and RLS (`insert_own_club_posts`) requires it to match
 * the authenticated caller anyway.
 */
export async function createClubPost(input: CreateClubPostInput) {
  return supabase.from('club_posts').insert(input);
}
