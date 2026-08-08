import { supabase, type DailyBrief, type NewsArticle } from '@/lib/supabase';

interface ServiceResult<T> {
  data: T | null;
  error: { message: string } | null;
}

/**
 * Returns today's brief if one has been published, otherwise falls back to
 * the most recently published brief. This exact "today, else latest"
 * fallback used to be duplicated between the Dashboard and the Daily Brief
 * page — it now lives in exactly one place.
 */
async function fetchLatestBrief(): Promise<ServiceResult<DailyBrief>> {
  const today = new Date().toISOString().split('T')[0];

  const todays = await supabase.from('daily_briefs').select('*').eq('brief_date', today).maybeSingle();
  if (todays.error) return todays;
  if (todays.data) return todays as ServiceResult<DailyBrief>;

  return supabase
    .from('daily_briefs')
    .select('*')
    .order('brief_date', { ascending: false })
    .limit(1)
    .maybeSingle();
}

export interface BriefWithArticles {
  brief: DailyBrief | null;
  articles: NewsArticle[];
}

/**
 * Full Daily Brief page: the latest brief plus every article that belongs
 * specifically to it.
 */
export async function fetchBriefWithArticles(): Promise<ServiceResult<BriefWithArticles>> {
  const briefResult = await fetchLatestBrief();
  if (briefResult.error) return { data: null, error: briefResult.error };

  const brief = briefResult.data;
  if (!brief) return { data: { brief: null, articles: [] }, error: null };

  const articlesResult = await supabase
    .from('news_articles')
    .select('*')
    .eq('brief_id', brief.id)
    .order('published_at', { ascending: false });

  if (articlesResult.error) return { data: null, error: articlesResult.error };

  return { data: { brief, articles: (articlesResult.data as NewsArticle[]) ?? [] }, error: null };
}

/**
 * Dashboard summary: the latest brief plus a handful of the most recent
 * articles overall (not scoped to a single brief).
 */
export async function fetchDashboardBriefSummary(articleLimit = 5): Promise<ServiceResult<BriefWithArticles>> {
  const [briefResult, articlesResult] = await Promise.all([
    fetchLatestBrief(),
    supabase.from('news_articles').select('*').order('published_at', { ascending: false }).limit(articleLimit),
  ]);

  if (briefResult.error) return { data: null, error: briefResult.error };
  if (articlesResult.error) return { data: null, error: articlesResult.error };

  return {
    data: {
      brief: briefResult.data,
      articles: (articlesResult.data as NewsArticle[]) ?? [],
    },
    error: null,
  };
}
