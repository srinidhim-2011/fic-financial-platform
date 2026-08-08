import { supabase } from '@/lib/supabase';

export async function fetchCompanies() {
  return supabase.from('companies').select('*').order('name');
}

export async function fetchCompanyByTicker(ticker: string) {
  return supabase.from('companies').select('*').eq('ticker', ticker).maybeSingle();
}

/** The handful of companies surfaced on the Dashboard's "Trending" widget. */
export async function fetchTrendingCompanies(limit = 4) {
  return supabase.from('companies').select('*').order('change_pct', { ascending: false }).limit(limit);
}
