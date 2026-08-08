import { supabase } from '@/lib/supabase';

export async function fetchNewsletterIssues() {
  return supabase.from('newsletter_history').select('*').order('issue_date', { ascending: false });
}

/** The single most recent issue, surfaced on the Dashboard's newsletter widget. */
export async function fetchLatestNewsletterIssue() {
  return supabase
    .from('newsletter_history')
    .select('*')
    .order('issue_date', { ascending: false })
    .limit(1)
    .maybeSingle();
}
