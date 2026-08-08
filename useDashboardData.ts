import { useCallback, useEffect, useState } from 'react';
import { fetchDashboardBriefSummary } from '@/services/briefService';
import { fetchFeaturedLesson } from '@/services/lessonService';
import { fetchLatestNewsletterIssue } from '@/services/newsletterService';
import type { DailyBrief, NewsArticle, Lesson, NewsletterIssue } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

interface DashboardData {
  brief: DailyBrief | null;
  articles: NewsArticle[];
  lesson: Lesson | null;
  newsletter: NewsletterIssue | null;
}

const empty: DashboardData = { brief: null, articles: [], lesson: null, newsletter: null };

/** Loads everything the Dashboard's summary widgets need in one composite fetch. */
export function useDashboardData() {
  const [data, setData] = useState<DashboardData>(empty);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);

    const [briefResult, lessonResult, newsletterResult] = await Promise.all([
      fetchDashboardBriefSummary(5),
      fetchFeaturedLesson(),
      fetchLatestNewsletterIssue(),
    ]);

    const firstError = briefResult.error || lessonResult.error || newsletterResult.error;
    if (firstError) {
      setState('error');
      setErrorMessage(firstError.message);
      return;
    }

    setData({
      brief: briefResult.data?.brief ?? null,
      articles: briefResult.data?.articles ?? [],
      lesson: (lessonResult.data as Lesson | null) ?? null,
      newsletter: (newsletterResult.data as NewsletterIssue | null) ?? null,
    });
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...data, state, errorMessage, refetch };
}
