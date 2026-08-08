import { useCallback, useEffect, useState } from 'react';
import { fetchBriefWithArticles, type BriefWithArticles } from '@/services/briefService';

type LoadState = 'loading' | 'error' | 'success';

/** Loads the latest daily brief together with its articles, for the full Daily Brief page. */
export function useBrief() {
  const [data, setData] = useState<BriefWithArticles | null>(null);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data: result, error } = await fetchBriefWithArticles();
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setData(result);
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { brief: data?.brief ?? null, articles: data?.articles ?? [], state, errorMessage, refetch };
}
