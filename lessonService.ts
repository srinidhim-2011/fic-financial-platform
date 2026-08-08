import { supabase } from '@/lib/supabase';

export async function fetchLessons() {
  return supabase.from('lessons').select('*').order('order_index');
}

/** The single lesson surfaced on the Dashboard's "Daily Lesson" widget. */
export async function fetchFeaturedLesson() {
  return supabase.from('lessons').select('*').order('order_index').limit(1).maybeSingle();
}
